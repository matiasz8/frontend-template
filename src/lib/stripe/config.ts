import Stripe from "stripe";

import { requireServerEnv, serverEnv } from "@/lib/env";

export function hasStripeConfig() {
  return Boolean(serverEnv.STRIPE_SECRET_KEY);
}

export function getStripeServerClient() {
  return new Stripe(requireServerEnv("STRIPE_SECRET_KEY"), {
    apiVersion: "2025-08-27.basil",
    typescript: true,
  });
}
