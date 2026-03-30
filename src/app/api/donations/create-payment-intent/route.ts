import { NextResponse } from "next/server";

import { donationRequestSchema } from "@/lib/donations/validation";
import { hasStripeConfig, getStripeServerClient } from "@/lib/stripe/config";

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const payload = donationRequestSchema.parse(json);

    if (!hasStripeConfig()) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "Stripe is not configured yet. Add STRIPE_SECRET_KEY to enable payment intents.",
          debug: payload,
        },
        { status: 503 },
      );
    }

    const stripe = getStripeServerClient();
    const paymentIntent = await stripe.paymentIntents.create({
      amount: payload.amount,
      currency: payload.currency.toLowerCase(),
      automatic_payment_methods: { enabled: true },
      metadata: {
        donorType: payload.donorType,
        userId: payload.userId ?? "",
        note: payload.note ?? "",
      },
    });

    return NextResponse.json({
      ok: true,
      paymentIntentId: paymentIntent.id,
      clientSecret: paymentIntent.client_secret,
    });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        message: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 400 },
    );
  }
}
