import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { addMinutesToTime } from "@/lib/utils";
import { z } from "zod";

const bodySchema = z.object({
  serviceId: z.string(),
  date: z.string(),
  startTime: z.string(),
  guests: z.number().min(1),
  notes: z.string().optional(),
  addonIds: z.array(z.string()),
  couponCode: z.string().optional(),
  durationHours: z.number().min(1).max(12).optional(),
  generatedScript: z.string().optional(),
  customer: z.object({
    name: z.string(),
    email: z.string().email(),
    phone: z.string(),
  }),
});

const USE_STRIPE = process.env.STRIPE_SECRET_KEY?.startsWith("sk_live") ||
  (process.env.STRIPE_SECRET_KEY?.startsWith("sk_test") &&
   !process.env.STRIPE_SECRET_KEY?.includes("demo_local"));

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const data = bodySchema.parse(body);

    const service = await prisma.service.findUnique({
      where: { id: data.serviceId },
      include: { addons: true },
    });
    if (!service || !service.isActive) {
      return NextResponse.json({ error: "Serviço não encontrado." }, { status: 404 });
    }

    const durationHours = data.durationHours ?? 1;
    const durationMinutes = durationHours * 60;
    const basePrice = service.price * durationHours;

    const addonsPrice = service.addons
      .filter((a) => data.addonIds.includes(a.id))
      .reduce((sum, a) => sum + a.price, 0);

    let finalPrice = basePrice + addonsPrice;
    let discount = 0;

    if (data.couponCode) {
      const coupon = await prisma.coupon.findFirst({
        where: { code: data.couponCode, isActive: true },
      });
      if (coupon) {
        discount = coupon.discountType === "percent"
          ? (finalPrice * coupon.discountValue) / 100
          : coupon.discountValue;
        finalPrice = Math.max(0, finalPrice - discount);
        await prisma.coupon.update({
          where: { code: data.couponCode },
          data: { usedCount: { increment: 1 } },
        });
      }
    }

    // Upsert cliente
    let user = await prisma.user.findUnique({ where: { email: data.customer.email } });
    if (!user) {
      user = await prisma.user.create({
        data: {
          email: data.customer.email,
          name: data.customer.name,
          phone: data.customer.phone,
          supabaseId: `guest_${Date.now()}`,
        },
      });
    }

    const endTime = addMinutesToTime(data.startTime, durationMinutes);

    const notesWithScript = [
      data.notes,
      data.generatedScript ? `\n---ROTEIRO IA---\n${data.generatedScript}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    const booking = await prisma.booking.create({
      data: {
        userId: user.id,
        serviceId: service.id,
        date: new Date(data.date),
        startTime: data.startTime,
        endTime,
        duration: durationMinutes,
        guests: data.guests,
        notes: notesWithScript || undefined,
        totalPrice: basePrice + addonsPrice,
        discount,
        finalPrice,
        couponCode: data.couponCode,
        addons: {
          create: service.addons
            .filter((a) => data.addonIds.includes(a.id))
            .map((a) => ({ addonId: a.id, price: a.price })),
        },
      },
    });

    const appUrl = process.env.NEXT_PUBLIC_APP_URL!;

    // --- MODO REAL: Stripe ---
    if (USE_STRIPE) {
      const { createCheckoutSession } = await import("@/lib/stripe");
      const session = await createCheckoutSession({
        bookingId: booking.id,
        serviceId: service.id,
        serviceName: service.name,
        amount: finalPrice,
        customerEmail: data.customer.email,
        customerId: user.id,
        successUrl: `${appUrl}/booking/success?booking_id=${booking.id}`,
        cancelUrl: `${appUrl}/book?cancelled=true`,
      });
      await prisma.booking.update({
        where: { id: booking.id },
        data: { stripeSessionId: session.id, status: "PENDING" },
      });
      return NextResponse.json({ url: session.url, bookingId: booking.id });
    }

    // --- MODO DEMO: confirma direto sem pagamento ---
    await prisma.$transaction([
      prisma.booking.update({
        where: { id: booking.id },
        data: { status: "CONFIRMED", confirmedAt: new Date() },
      }),
      prisma.payment.create({
        data: {
          bookingId: booking.id,
          userId: user.id,
          amount: finalPrice,
          currency: "BRL",
          status: "PAID",
          method: "demo",
          paidAt: new Date(),
        },
      }),
      prisma.notification.create({
        data: {
          userId: user.id,
          bookingId: booking.id,
          type: "booking_confirmed",
          title: "Reserva confirmada!",
          message: `Sua sessão de ${service.name} foi confirmada com sucesso.`,
        },
      }),
    ]);

    // Create Google Calendar event (non-blocking — won't fail the booking if Google is not connected)
    try {
      const { createBookingEvent } = await import("@/lib/google-calendar");
      const googleEventId = await createBookingEvent({
        id: booking.id,
        date: new Date(data.date),
        startTime: data.startTime,
        endTime,
        guestName: data.customer.name,
        guestEmail: data.customer.email,
        guestPhone: data.customer.phone,
        serviceName: service.name,
        guests: data.guests,
        notes: data.notes,
      });
      if (googleEventId) {
        await prisma.booking.update({
          where: { id: booking.id },
          data: { internalNotes: `google_event_id:${googleEventId}` },
        });
      }
    } catch (gErr) {
      console.warn("[checkout] Google Calendar event skipped:", gErr);
    }

    return NextResponse.json({
      url: `${appUrl}/booking/success?booking_id=${booking.id}`,
      bookingId: booking.id,
      demo: true,
    });
  } catch (err) {
    console.error("[checkout]", err);
    return NextResponse.json({ error: "Erro interno." }, { status: 500 });
  }
}
