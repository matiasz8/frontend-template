import { useMemo, useState } from "react";
import Link from "next/link";
import { Elements } from "@stripe/react-stripe-js";

import { useAuth } from "@/components/auth/auth-context";
import { CheckoutForm } from "@/components/donations/checkout-form";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { clientEnv } from "@/lib/env";
import { hasStripePublishableKey, stripePromise } from "@/lib/stripe/client";

const PRESET_AMOUNTS_USD = [5, 10, 25, 50];

interface PaymentIntentResponse {
  ok: boolean;
  message?: string;
  paymentIntentId?: string;
  clientSecret?: string;
}

export default function DonatePage() {
  const { status, user } = useAuth();
  const [selectedAmountUsd, setSelectedAmountUsd] = useState<number>(10);
  const [customAmountUsd, setCustomAmountUsd] = useState<string>("");
  const [note, setNote] = useState<string>("");
  const [response, setResponse] = useState<PaymentIntentResponse | null>(null);
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [confirmedPaymentIntentId, setConfirmedPaymentIntentId] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const donorType = status === "authenticated" ? "authenticated" : "anonymous";

  const amountCents = useMemo(() => {
    const custom = Number(customAmountUsd);
    if (Number.isFinite(custom) && custom > 0) {
      return Math.round(custom * 100);
    }

    return selectedAmountUsd * 100;
  }, [customAmountUsd, selectedAmountUsd]);

  async function createPaymentIntent() {
    setIsSubmitting(true);
    setResponse(null);
    setClientSecret(null);
    setConfirmedPaymentIntentId(null);

    try {
      const apiResponse = await fetch("/api/donations/create-payment-intent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: amountCents,
          currency: "usd",
          donorType,
          userId: user?.uid,
          note: note || undefined,
        }),
      });

      const json = (await apiResponse.json()) as PaymentIntentResponse;
      setResponse(json);
      setClientSecret(json.ok ? json.clientSecret ?? null : null);
    } catch (error) {
      setResponse({
        ok: false,
        message: error instanceof Error ? error.message : "Unknown error",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="container py-12">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-3xl font-semibold text-slate-900">Donation Sandbox</h1>
        <Link href="/boilerplate" className="text-sm text-blue-600 hover:text-blue-700">
          Back to boilerplate
        </Link>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Donation input</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-slate-600">
              Session type: <Badge variant="secondary">{donorType}</Badge>
            </p>
            <p className="text-sm text-slate-600">
              Stripe client configured: <Badge variant="secondary">{hasStripePublishableKey() ? "yes" : "no"}</Badge>
            </p>

            <div className="flex flex-wrap gap-2">
              {PRESET_AMOUNTS_USD.map((amount) => (
                <Button
                  key={amount}
                  variant={selectedAmountUsd === amount ? "default" : "outline"}
                  onClick={() => {
                    setSelectedAmountUsd(amount);
                    setCustomAmountUsd("");
                  }}
                >
                  ${amount}
                </Button>
              ))}
            </div>

            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-700" htmlFor="custom-amount">
                Custom amount (USD)
              </label>
              <input
                id="custom-amount"
                type="number"
                min="1"
                step="0.01"
                value={customAmountUsd}
                onChange={(event) => setCustomAmountUsd(event.target.value)}
                className="w-full rounded-md border border-slate-300 px-3 py-2"
                placeholder="20.00"
              />
            </div>

            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-700" htmlFor="donation-note">
                Note (optional)
              </label>
              <textarea
                id="donation-note"
                value={note}
                onChange={(event) => setNote(event.target.value)}
                className="w-full rounded-md border border-slate-300 px-3 py-2"
                rows={3}
                maxLength={250}
                placeholder="Support note"
              />
            </div>

            <div className="rounded-md border border-slate-200 bg-slate-50 p-3 text-sm text-slate-700">
              Amount to send: <strong>{amountCents}</strong> cents
            </div>

            <Button onClick={() => void createPaymentIntent()} disabled={isSubmitting}>
              {isSubmitting ? "Preparing checkout..." : "Continue to payment"}
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Checkout</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {!response ? <p className="text-sm text-slate-600">Create a payment intent to initialize checkout.</p> : null}

            {response && !response.ok ? (
              <div className="rounded-md border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
                {response.message ?? "Unable to start checkout."}
              </div>
            ) : null}

            {response?.ok && !hasStripePublishableKey() ? (
              <div className="rounded-md border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
                Payment intent was created, but client checkout is disabled until
                `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` is configured.
              </div>
            ) : null}

            {clientSecret && stripePromise ? (
              <Elements
                stripe={stripePromise}
                options={{
                  clientSecret,
                  appearance: { theme: "stripe" },
                }}
              >
                <CheckoutForm
                  returnUrl={`${clientEnv.NEXT_PUBLIC_APP_URL}/donate`}
                  onSuccess={(paymentIntentId) => setConfirmedPaymentIntentId(paymentIntentId)}
                />
              </Elements>
            ) : null}

            {confirmedPaymentIntentId ? (
              <div className="rounded-md border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
                Donation confirmed. Payment intent: <strong>{confirmedPaymentIntentId}</strong>
              </div>
            ) : null}

            {response ? (
              <details className="rounded-md border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
                <summary className="cursor-pointer font-medium">Debug response</summary>
                <pre className="mt-3 overflow-x-auto rounded-md bg-slate-900 p-4 text-xs text-slate-100">
                  {JSON.stringify(response, null, 2)}
                </pre>
              </details>
            ) : null}
          </CardContent>
        </Card>
      </div>
    </main>
  );
}