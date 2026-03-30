import { FormEvent, useState } from "react";
import { PaymentElement, useElements, useStripe } from "@stripe/react-stripe-js";
import type { PaymentIntentResult } from "@stripe/stripe-js";

import { Button } from "@/components/ui/button";

interface CheckoutFormProps {
  returnUrl: string;
  onSuccess: (paymentIntentId: string) => void;
}

export function CheckoutForm({ returnUrl, onSuccess }: CheckoutFormProps) {
  const stripe = useStripe();
  const elements = useElements();
  const [message, setMessage] = useState<string | null>(null);
  const [isConfirming, setIsConfirming] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!stripe || !elements) {
      setMessage("Stripe checkout is still loading.");
      return;
    }

    setIsConfirming(true);
    setMessage(null);

    const result: PaymentIntentResult = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: returnUrl,
      },
      redirect: "if_required",
    });

    if (result.error) {
      setMessage(result.error.message ?? "Payment confirmation failed.");
      setIsConfirming(false);
      return;
    }

    if (result.paymentIntent?.status === "succeeded") {
      onSuccess(result.paymentIntent.id);
      setMessage("Donation completed successfully.");
    } else {
      setMessage(
        result.paymentIntent?.status
          ? `Payment status: ${result.paymentIntent.status}`
          : "Payment confirmation finished without a final status.",
      );
    }

    setIsConfirming(false);
  }

  return (
    <form className="space-y-4" onSubmit={(event) => void handleSubmit(event)}>
      <PaymentElement />
      {message ? <p className="text-sm text-slate-600">{message}</p> : null}
      <Button type="submit" disabled={!stripe || !elements || isConfirming}>
        {isConfirming ? "Confirming donation..." : "Confirm donation"}
      </Button>
    </form>
  );
}