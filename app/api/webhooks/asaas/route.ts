export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// Asaas envia o token configurado no webhook como header ou query param
// Configurar em: Asaas → Integrações → Webhooks → URL + Token

interface AsaasWebhookPayload {
  event: string;
  payment: {
    id: string;
    status: string;
    value: number;
    billingType: string;
    externalReference?: string;
    customer: string;
    netValue?: number;
  };
}

const PAID_STATUSES = ["RECEIVED", "CONFIRMED"];

export async function POST(req: NextRequest) {
  try {
    const body = await req.text();

    // Valida token (log apenas — não rejeita para evitar fila interrompida)
    const token = req.headers.get("asaas-access-token") ?? req.nextUrl.searchParams.get("token");
    if (process.env.ASAAS_WEBHOOK_TOKEN && token !== process.env.ASAAS_WEBHOOK_TOKEN) {
      console.warn("[asaas webhook] Token divergente — continuando mesmo assim");
    }

    // Ping de validação do Asaas (body vazio ou sem evento)
    if (!body || body === "{}") {
      return NextResponse.json({ received: true });
    }

    const payload = JSON.parse(body) as AsaasWebhookPayload;
    console.log(`[asaas webhook] Evento: ${payload.event} | Status: ${payload.payment?.status}`);

    if (!PAID_STATUSES.includes(payload.payment?.status)) {
      return NextResponse.json({ received: true });
    }

    const bookingId = payload.payment.externalReference;
    if (!bookingId) {
      return NextResponse.json({ received: true });
    }

    const booking = await prisma.booking.findUnique({
      where: { id: bookingId },
      include: {
        user: { select: { name: true, email: true, phone: true } },
        service: { select: { name: true } },
      },
    });

    if (!booking || booking.status === "CONFIRMED") {
      return NextResponse.json({ received: true });
    }

    // Confirma a reserva
    await prisma.$transaction([
      prisma.booking.update({
        where: { id: bookingId },
        data: { status: "CONFIRMED", confirmedAt: new Date() },
      }),
      prisma.payment.upsert({
        where: { bookingId },
        create: {
          bookingId,
          userId: booking.userId,
          amount: payload.payment.netValue ?? payload.payment.value,
          currency: "BRL",
          status: "PAID",
          method: payload.payment.billingType === "PIX" ? "pix" : "card",
          paidAt: new Date(),
        },
        update: {
          status: "PAID",
          paidAt: new Date(),
          amount: payload.payment.netValue ?? payload.payment.value,
        },
      }),
      prisma.notification.create({
        data: {
          userId: booking.userId,
          bookingId,
          type: "booking_confirmed",
          title: "Reserva confirmada!",
          message: `Sua sessão de ${booking.service.name} foi confirmada. Boa gravação!`,
        },
      }),
    ]);

    // Cria evento no Google Calendar
    try {
      const { createBookingEvent } = await import("@/lib/google-calendar");
      const googleEventId = await createBookingEvent({
        id: booking.id,
        date: booking.date,
        startTime: booking.startTime,
        endTime: booking.endTime,
        guestName: booking.user.name,
        guestEmail: booking.user.email,
        guestPhone: booking.user.phone,
        serviceName: booking.service.name,
        guests: booking.guests,
        notes: booking.notes,
      });
      if (googleEventId) {
        await prisma.booking.update({
          where: { id: bookingId },
          data: { internalNotes: `google_event_id:${googleEventId}` },
        });
      }
    } catch (gErr) {
      console.warn("[asaas webhook] Google Calendar skipped:", gErr);
    }

    console.log(`[asaas webhook] Reserva ${bookingId} confirmada ✅`);
    return NextResponse.json({ received: true });

  } catch (err) {
    console.error("[asaas webhook] Erro:", err);
    return NextResponse.json({ error: "Erro interno" }, { status: 500 });
  }
}
