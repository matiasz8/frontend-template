import { NextResponse } from "next/server";

import { getAIProvider } from "@/lib/ai/provider";
import { hasFirebaseAdminConfig } from "@/lib/firebase/admin";
import { hasFirebaseClientConfig } from "@/lib/firebase/client";
import { hasStripeConfig } from "@/lib/stripe/config";

export async function GET() {
  const aiProvider = getAIProvider();

  return NextResponse.json({
    ok: true,
    services: {
      firebaseClient: hasFirebaseClientConfig(),
      firebaseAdmin: hasFirebaseAdminConfig(),
      stripe: hasStripeConfig(),
      aiProvider: aiProvider.name,
    },
  });
}
