import Link from "next/link";
import { useRouter } from "next/router";

import { ProtectedRoute } from "@/components/auth/protected-route";
import { useAuth } from "@/components/auth/auth-context";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function DashboardPage() {
  const router = useRouter();
  const { user, isBusy, signOut } = useAuth();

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
      </main>
    </ProtectedRoute>
  );
}