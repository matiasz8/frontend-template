import type Stripe from "stripe";

import { adminDb } from "@/lib/firebase/admin";
import type { DonationRecord, DonorType } from "@/lib/donations/types";

const DONATIONS_COLLECTION = "donations";
const DONATION_EVENTS_COLLECTION = "donation_events";
const WEBHOOK_LOGS_COLLECTION = "webhook_logs";

function resolveDonorType(paymentIntent: Stripe.PaymentIntent): DonorType {
  return paymentIntent.metadata.donorType === "authenticated"
    ? "authenticated"
    : "anonymous";
}

function buildDonationRecord(
  paymentIntent: Stripe.PaymentIntent,
  stripeEventId: string,
): DonationRecord {
  const timestamp = new Date().toISOString();

  return {
    amount: paymentIntent.amount,
    currency: paymentIntent.currency,
    donorType: resolveDonorType(paymentIntent),
    stripePaymentIntentId: paymentIntent.id,
    stripeEventId,
    status: paymentIntent.status,
    userId: paymentIntent.metadata.userId || undefined,
    note: paymentIntent.metadata.note || undefined,
    createdAt: timestamp,
    updatedAt: timestamp,
  };
}

export async function hasProcessedStripeEvent(eventId: string) {
  const snapshot = await adminDb().collection(DONATION_EVENTS_COLLECTION).doc(eventId).get();
  return snapshot.exists;
}

export async function recordWebhookLog(input: {
  eventId: string;
  eventType: string;
  status: "received" | "processed" | "duplicate" | "failed";
  message?: string;
}) {
  await adminDb()
    .collection(WEBHOOK_LOGS_COLLECTION)
    .doc(input.eventId)
    .set(
      {
        eventId: input.eventId,
        eventType: input.eventType,
        status: input.status,
        message: input.message ?? "",
        updatedAt: new Date().toISOString(),
      },
      { merge: true },
    );
}

export async function markStripeEventProcessed(event: Stripe.Event) {
  await adminDb()
    .collection(DONATION_EVENTS_COLLECTION)
    .doc(event.id)
    .set({
      eventId: event.id,
      type: event.type,
      processedAt: new Date().toISOString(),
    });
}

export async function upsertDonationFromPaymentIntent(
  paymentIntent: Stripe.PaymentIntent,
  stripeEventId: string,
) {
  const donationRecord = buildDonationRecord(paymentIntent, stripeEventId);
  const donationRef = adminDb()
    .collection(DONATIONS_COLLECTION)
    .doc(paymentIntent.id);

  const existing = await donationRef.get();

  await donationRef.set(
    existing.exists
      ? {
          ...donationRecord,
          createdAt: existing.data()?.createdAt ?? donationRecord.createdAt,
          updatedAt: new Date().toISOString(),
        }
      : donationRecord,
    { merge: true },
  );
}

export async function listDonationsForUser(userId: string) {
  const snapshot = await adminDb()
    .collection(DONATIONS_COLLECTION)
    .where("userId", "==", userId)
    .get();

  return snapshot.docs
    .map((document) => document.data() as DonationRecord)
    .sort((left, right) => right.createdAt.localeCompare(left.createdAt));
}