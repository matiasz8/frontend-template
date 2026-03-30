import { loadStripe } from "@stripe/stripe-js";

import { clientEnv } from "@/lib/env";

export function hasStripePublishableKey() {
  return Boolean(clientEnv.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY);
}

export const stripePromise = hasStripePublishableKey()
  ? loadStripe(clientEnv.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)
  : null;