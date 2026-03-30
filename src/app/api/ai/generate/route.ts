import { NextResponse } from "next/server";

import { getAIProvider, getAIProviderStatus } from "@/lib/ai/provider";
import { isAIRateLimited } from "@/lib/ai/rate-limit";
import { aiGenerateRequestSchema } from "@/lib/ai/validation";

function getRequestIdentifier(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const realIp = request.headers.get("x-real-ip");
  return forwardedFor?.split(",")[0]?.trim() || realIp || "unknown";
}

export async function POST(request: Request) {
  try {
    const providerStatus = getAIProviderStatus();
    if (!providerStatus.hasCredentials) {
      return NextResponse.json(
        {
          ok: false,
          message: `AI provider ${providerStatus.selectedProvider} is selected but credentials are missing.`,
        },
        { status: 503 },
      );
    }

    const identifier = getRequestIdentifier(request);
    if (isAIRateLimited(identifier)) {
      return NextResponse.json(
        {
          ok: false,
          message: "Rate limit exceeded for AI generation. Retry in about one minute.",
        },
        { status: 429 },
      );
    }

    const json = await request.json();
    const payload = aiGenerateRequestSchema.parse(json);
    const provider = getAIProvider();

    const result = await provider.generateText(payload.messages);

    return NextResponse.json({
      ok: true,
      result,
    });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        message: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 400 },
    );
  }
}