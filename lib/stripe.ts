import Stripe from "stripe";

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2024-11-20.acacia",
  typescript: true,
});

export async function createCheckoutSession({
  bookingId,
  serviceId,
  serviceName,
  amount,
  customerEmail,
  customerId,
  successUrl,
  cancelUrl,
}: {
  bookingId: string;
  serviceId: string;
  serviceName: string;
  amount: number;
  customerEmail: string;
  customerId: string;
  successUrl: string;
  cancelUrl: string;
}) {
  const session = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    mode: "payment",
    customer_email: customerEmail,
    line_items: [
      {
        price_data: {
          currency: "brl",
          product_data: {
            name: serviceName,
            description: `Reserva de estúdio - ${serviceName}`,
            images: [`${process.env.NEXT_PUBLIC_APP_URL}/og-image.jpg`],
          },
          unit_amount: Math.round(amount * 100),
        },
        quantity: 1,
      },
    ],
    metadata: {
      bookingId,
      serviceId,
      customerId,
    },
    success_url: successUrl,
    cancel_url: cancelUrl,
    expires_at: Math.floor(Date.now() / 1000) + 30 * 60,
    payment_intent_data: {
      metadata: {
        bookingId,
        serviceId,
        customerId,
      },
    },
  });

  return session;
}
