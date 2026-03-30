import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/router";

import { ProtectedRoute } from "@/components/auth/protected-route";
import { useAuth } from "@/components/auth/auth-context";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface DonationHistoryRecord {
  amount: number;
  currency: string;
  status: string;
  stripePaymentIntentId: string;
  createdAt: string;
}

export default function DashboardPage() {
  const router = useRouter();
  const { user, isBusy, signOut } = useAuth();
  const [donations, setDonations] = useState<DonationHistoryRecord[]>([]);
  const [historyMessage, setHistoryMessage] = useState<string>("Loading donation history...");

  useEffect(() => {
    async function loadHistory() {
      if (!user?.uid) {
        setHistoryMessage("No authenticated user available.");
        return;
      }

      try {
        const response = await fetch(`/api/donations/history?userId=${encodeURIComponent(user.uid)}`);
        const json = (await response.json()) as {
          ok: boolean;
          message?: string;
          donations?: DonationHistoryRecord[];
        };

        if (!response.ok || !json.ok) {
          setHistoryMessage(json.message ?? "Unable to load donation history.");
          return;
        }

        setDonations(json.donations ?? []);
        setHistoryMessage(json.donations?.length ? "" : "No donations recorded yet.");
      } catch (error) {
        setHistoryMessage(error instanceof Error ? error.message : "Unknown error");
      }
    }

    void loadHistory();
  }, [user?.uid]);

  async function handleSignOut() {
    await signOut();
    void router.replace("/auth");
  }

  return (
    <ProtectedRoute>
      <main className="container py-12">
        <div className="mb-8 flex items-center justify-between">
          <h1 className="text-3xl font-semibold text-slate-900">Private Dashboard</h1>
          <Link href="/auth" className="text-sm text-blue-600 hover:text-blue-700">
            Back to auth
          </Link>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Authenticated area</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm text-slate-700">
            <p>
              Signed in as: <strong>{user?.email ?? "unknown"}</strong>
            </p>
            <p>
              This page is guarded by the shared protected route component and is
              available only in authenticated session state.
            </p>
            <Button variant="outline" onClick={() => void handleSignOut()} disabled={isBusy}>
              {isBusy ? "Signing out..." : "Sign out"}
            </Button>
          </CardContent>
        </Card>

        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Donation history</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-slate-700">
            {historyMessage ? <p>{historyMessage}</p> : null}
            {donations.map((donation) => (
              <div
                key={donation.stripePaymentIntentId}
                className="rounded-lg border border-slate-200 p-3"
              >
                <p>
                  Amount: <strong>{(donation.amount / 100).toFixed(2)} {donation.currency.toUpperCase()}</strong>
                </p>
                <p>Status: {donation.status}</p>
                <p>Created: {donation.createdAt}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </main>
    </ProtectedRoute>
  );
}