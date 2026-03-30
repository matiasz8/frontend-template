import { headers } from "next/headers";
import { NextResponse } from "next/server";

import { requireServerEnv } from "@/lib/env";
import { hasStripeConfig, getStripeServerClient } from "@/lib/stripe/config";

export async function POST(request: Request) {
  if (!hasStripeConfig()) {
    return NextResponse.json(
      { ok: false, message: "Stripe is not configured yet." },
      { status: 503 },
    );
  }

  const rawBody = await request.text();
  const signature = headers().get("stripe-signature");

  if (!signature) {
    return NextResponse.json(
      { ok: false, message: "Missing stripe-signature header." },
      { status: 400 },
    );
  }

  try {
    const stripe = getStripeServerClient();
    const event = stripe.webhooks.constructEvent(
      rawBody,
      signature,
      requireServerEnv("STRIPE_WEBHOOK_SECRET"),
    );

    return NextResponse.json({
      ok: true,
      eventId: event.id,
      type: event.type,
      message:
        "Webhook verified. Persist the event and donation state transitions in the next implementation slice.",
    });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        message: error instanceof Error ? error.message : "Webhook verification failed.",
      },
      { status: 400 },
    );
  }
}
