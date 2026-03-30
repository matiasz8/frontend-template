import { headers } from "next/headers";
import { NextResponse } from "next/server";

import { requireServerEnv } from "@/lib/env";
import {
  hasProcessedStripeEvent,
  markStripeEventProcessed,
  recordWebhookLog,
  upsertDonationFromPaymentIntent,
} from "@/lib/donations/repository";
import { hasFirebaseAdminConfig } from "@/lib/firebase/admin";
import { hasStripeConfig, getStripeServerClient } from "@/lib/stripe/config";

export async function POST(request: Request) {
  if (!hasStripeConfig()) {
    return NextResponse.json(
      { ok: false, message: "Stripe is not configured yet." },
      { status: 503 },
    );
  }

  if (!hasFirebaseAdminConfig()) {
    return NextResponse.json(
      { ok: false, message: "Firebase Admin is not configured yet." },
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

    await recordWebhookLog({
      eventId: event.id,
      eventType: event.type,
      status: "received",
    });

    if (await hasProcessedStripeEvent(event.id)) {
      await recordWebhookLog({
        eventId: event.id,
        eventType: event.type,
        status: "duplicate",
        message: "Stripe event was already processed.",
      });

      return NextResponse.json({
        ok: true,
        eventId: event.id,
        type: event.type,
        duplicate: true,
        message: "Webhook already handled.",
      });
    }

    switch (event.type) {
      case "payment_intent.succeeded":
      case "payment_intent.payment_failed":
      case "payment_intent.canceled": {
        const paymentIntent = event.data.object;
        await upsertDonationFromPaymentIntent(paymentIntent, event.id);
        break;
      }
      default:
        break;
    }

    await markStripeEventProcessed(event);
    await recordWebhookLog({
      eventId: event.id,
      eventType: event.type,
      status: "processed",
      message: "Stripe event persisted successfully.",
    });

    return NextResponse.json({
      ok: true,
      eventId: event.id,
      type: event.type,
      message: "Webhook verified and persisted.",
    });
  } catch (error) {
    await recordWebhookLog({
      eventId: "unknown",
      eventType: "unknown",
      status: "failed",
      message: error instanceof Error ? error.message : "Webhook verification failed.",
    }).catch(() => {
      return undefined;
    });

    return NextResponse.json(
      {
        ok: false,
        message: error instanceof Error ? error.message : "Webhook verification failed.",
      },
      { status: 400 },
    );
  }
}
