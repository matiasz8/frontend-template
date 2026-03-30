import Link from "next/link";

import { useAuth } from "@/components/auth/auth-context";
import { ProtectedRoute } from "@/components/auth/protected-route";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AuthPage() {
  const { user, status, isConfigured, errorMessage, signIn, signOut } = useAuth();

  return (
    <main className="container py-12">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-3xl font-semibold text-slate-900">Firebase Auth Sandbox</h1>
        <Link href="/boilerplate" className="text-sm text-blue-600 hover:text-blue-700">
          Back to boilerplate
        </Link>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Session state</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <p className="flex items-center gap-2">
              Status: <Badge variant="secondary">{status}</Badge>
            </p>
            <p>Configured: {isConfigured ? "yes" : "no"}</p>
            <p>User: {user?.email ?? "anonymous"}</p>
            {errorMessage ? <p className="text-rose-700">{errorMessage}</p> : null}
            <div className="flex gap-3">
              <Button onClick={() => void signIn()}>Sign in with Google</Button>
              <Button variant="outline" onClick={() => void signOut()}>
                Sign out
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Protected block</CardTitle>
          </CardHeader>
          <CardContent>
            <ProtectedRoute>
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
                You are authenticated and can access protected content.
              </div>
            </ProtectedRoute>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}