import Stripe from "stripe";

let _stripe: Stripe | null = null;

function getStripe(): Stripe {
  if (!_stripe) {
    const key = process.env.STRIPE_SECRET_KEY;
    if (!key) throw new Error("STRIPE_SECRET_KEY not set");
    _stripe = new Stripe(key, { apiVersion: "2025-02-24.acacia" });
  }
  return _stripe;
}

export const stripe = new Proxy({} as Stripe, {
  get(_target, prop) {
    return (getStripe() as unknown as Record<string | symbol, unknown>)[prop];
  },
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
  const session = await getStripe().checkout.sessions.create({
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
          },
          unit_amount: Math.round(amount * 100),
        },
        quantity: 1,
      },
    ],
    metadata: { bookingId, serviceId, customerId },
    success_url: successUrl,
    cancel_url: cancelUrl,
    expires_at: Math.floor(Date.now() / 1000) + 30 * 60,
    payment_intent_data: { metadata: { bookingId, serviceId, customerId } },
  });

  return session;
}
