export const dynamic = "force-dynamic";
import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { prisma } from "@/lib/prisma";
import type Stripe from "stripe";

export async function POST(req: NextRequest) {
  const body = await req.text();
  const sig = req.headers.get("stripe-signature")!;

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (err) {
    console.error("[webhook] Invalid signature", err);
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  switch (event.type) {
    case "checkout.session.completed": {
      const session = event.data.object as Stripe.Checkout.Session;
      const { bookingId, customerId } = session.metadata!;

      if (!bookingId) break;

      await prisma.$transaction([
        prisma.booking.update({
          where: { id: bookingId },
          data: {
            status: "CONFIRMED",
            confirmedAt: new Date(),
            stripeSessionId: session.id,
          },
        }),
        prisma.payment.upsert({
          where: { bookingId },
          create: {
            bookingId,
            userId: customerId,
            stripePaymentId: session.payment_intent as string,
            stripeSessionId: session.id,
            amount: (session.amount_total ?? 0) / 100,
            currency: session.currency ?? "brl",
            status: "PAID",
            method: "card",
            paidAt: new Date(),
          },
          update: {
            status: "PAID",
            paidAt: new Date(),
            stripePaymentId: session.payment_intent as string,
          },
        }),
        prisma.notification.create({
          data: {
            userId: customerId,
            bookingId,
            type: "booking_confirmed",
            title: "Reserva confirmada!",
            message: "Sua sessão no Studio Nexus foi confirmada. Boa gravação!",
          },
        }),
      ]);

      // Update coupon usage if applicable
      const booking = await prisma.booking.findUnique({
        where: { id: bookingId },
        select: { couponCode: true },
      });
      if (booking?.couponCode) {
        await prisma.coupon.update({
          where: { code: booking.couponCode },
          data: { usedCount: { increment: 1 } },
        });
      }

      // Create Google Calendar event
      try {
        const fullBooking = await prisma.booking.findUnique({
          where: { id: bookingId },
          include: {
            service: { select: { name: true } },
            user: { select: { name: true, email: true, phone: true } },
          },
        });
        if (fullBooking) {
          const { createBookingEvent } = await import("@/lib/google-calendar");
          const googleEventId = await createBookingEvent({
            id: fullBooking.id,
            date: fullBooking.date,
            startTime: fullBooking.startTime,
            endTime: fullBooking.endTime,
            guestName: fullBooking.user.name,
            guestEmail: fullBooking.user.email,
            guestPhone: fullBooking.user.phone,
            serviceName: fullBooking.service.name,
            guests: fullBooking.guests,
            notes: fullBooking.notes,
          });
          if (googleEventId) {
            await prisma.booking.update({
              where: { id: bookingId },
              data: { internalNotes: `google_event_id:${googleEventId}` },
            });
          }
        }
      } catch (gErr) {
        console.warn("[webhook] Google Calendar event skipped:", gErr);
      }

      console.log(`[webhook] Booking ${bookingId} confirmed`);
      break;
    }

    case "checkout.session.expired": {
      const session = event.data.object as Stripe.Checkout.Session;
      const { bookingId } = session.metadata ?? {};
      if (bookingId) {
        await prisma.booking.update({
          where: { id: bookingId },
          data: { status: "CANCELLED", cancelReason: "Payment session expired" },
        });
      }
      break;
    }

    case "charge.refunded": {
      const charge = event.data.object as Stripe.Charge;
      await prisma.payment.updateMany({
        where: { stripePaymentId: charge.payment_intent as string },
        data: {
          status: "REFUNDED",
          refundedAt: new Date(),
          refundAmount: (charge.amount_refunded ?? 0) / 100,
        },
      });
      break;
    }

    default:
      console.log(`[webhook] Unhandled event: ${event.type}`);
  }

  return NextResponse.json({ received: true });
}
