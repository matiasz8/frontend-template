import { NextResponse } from "next/server";

import { getAIProviderStatus } from "@/lib/ai/provider";
import { hasFirebaseAdminConfig } from "@/lib/firebase/admin";
import { hasFirebaseClientConfig } from "@/lib/firebase/client";
import { hasStripeConfig } from "@/lib/stripe/config";

export async function GET() {
  const aiProvider = getAIProviderStatus();

  return NextResponse.json({
    ok: true,
    services: {
      firebaseClient: hasFirebaseClientConfig(),
      firebaseAdmin: hasFirebaseAdminConfig(),
      stripe: hasStripeConfig(),
      aiProvider: aiProvider.selectedProvider,
      aiReady: aiProvider.hasCredentials,
    },
  });
}
