import { useMemo, useState } from "react";
import Link from "next/link";

import { useAuth } from "@/components/auth/auth-context";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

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
              {isSubmitting ? "Creating payment intent..." : "Create payment intent"}
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>API response</CardTitle>
          </CardHeader>
          <CardContent>
            {!response ? (
              <p className="text-sm text-slate-600">No request sent yet.</p>
            ) : (
              <pre className="overflow-x-auto rounded-md bg-slate-900 p-4 text-xs text-slate-100">
                {JSON.stringify(response, null, 2)}
              </pre>
            )}
          </CardContent>
        </Card>
      </div>
    </main>
  );
}