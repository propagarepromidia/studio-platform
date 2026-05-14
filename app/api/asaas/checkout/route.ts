export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { addMinutesToTime } from "@/lib/utils";
import { findOrCreateCustomer, createPayment, getPixQrCode } from "@/lib/asaas";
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
    name: z.string().min(3),
    email: z.string().email(),
    phone: z.string().min(10),
    cpfCnpj: z.string().optional(),
  }),
});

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
    ].filter(Boolean).join("\n");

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
        status: "PENDING",
        addons: {
          create: service.addons
            .filter((a) => data.addonIds.includes(a.id))
            .map((a) => ({ addonId: a.id, price: a.price })),
        },
      },
    });

    // Cria cliente no Asaas
    const asaasCustomer = await findOrCreateCustomer({
      name: data.customer.name,
      email: data.customer.email,
      phone: data.customer.phone,
      cpfCnpj: data.customer.cpfCnpj,
    });

    // Cria cobrança no Asaas (PIX + Cartão)
    const description = `${service.name} — ${durationHours}h — ${data.startTime} (${new Date(data.date).toLocaleDateString("pt-BR")})`;
    const payment = await createPayment({
      customerId: asaasCustomer.id,
      value: finalPrice,
      description,
      bookingId: booking.id,
    });

    // Salva ID do pagamento Asaas na reserva
    await prisma.booking.update({
      where: { id: booking.id },
      data: { stripeSessionId: payment.id }, // reutilizando campo para ID Asaas
    });

    // Busca QR Code PIX para exibir na tela
    let pixQrCode = null;
    try {
      pixQrCode = await getPixQrCode(payment.id);
    } catch {
      // PIX pode não estar disponível imediatamente
    }

    const appUrl = process.env.NEXT_PUBLIC_APP_URL!;

    return NextResponse.json({
      bookingId: booking.id,
      paymentId: payment.id,
      invoiceUrl: payment.invoiceUrl,
      pixQrCode: pixQrCode ? {
        image: pixQrCode.encodedImage,
        payload: pixQrCode.payload,
        expiration: pixQrCode.expirationDate,
      } : null,
      successUrl: `${appUrl}/booking/success?booking_id=${booking.id}`,
      total: finalPrice,
    });

  } catch (err) {
    console.error("[asaas/checkout]", err);
    const message = err instanceof Error ? err.message : "Erro interno.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
