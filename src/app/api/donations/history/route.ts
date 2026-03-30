import { NextResponse } from "next/server";

import { hasFirebaseAdminConfig } from "@/lib/firebase/admin";
import { listDonationsForUser } from "@/lib/donations/repository";

export async function GET(request: Request) {
  if (!hasFirebaseAdminConfig()) {
    return NextResponse.json(
      { ok: false, message: "Firebase Admin is not configured yet." },
      { status: 503 },
    );
  }

  const { searchParams } = new URL(request.url);
  const userId = searchParams.get("userId");

  if (!userId) {
    return NextResponse.json(
      { ok: false, message: "Missing userId query parameter." },
      { status: 400 },
    );
  }

  const donations = await listDonationsForUser(userId);

  return NextResponse.json({
    ok: true,
    donations,
  });
}