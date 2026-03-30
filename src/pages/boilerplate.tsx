import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Bot,
  CreditCard,
  FileText,
  Lock,
  RefreshCcw,
  Server,
  ShieldCheck,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface HealthResponse {
  ok: boolean;
  services: {
    firebaseClient: boolean;
    firebaseAdmin: boolean;
    stripe: boolean;
    aiProvider: string;
    aiReady: boolean;
  };
}

function StatusBadge({ enabled }: { enabled: boolean }) {
  return (
    <Badge variant={enabled ? "default" : "outline"}>
      {enabled ? "Ready" : "Pending"}
    </Badge>
  );
}

export default function BoilerplatePage() {
  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function loadHealth() {
      setIsLoading(true);
      setErrorMessage(null);

      try {
        const response = await fetch("/api/system/health");
        const json = (await response.json()) as HealthResponse;

        if (!response.ok) {
          throw new Error("Unable to load system health.");
        }

        if (isMounted) {
          setHealth(json);
        }
      } catch (error) {
        if (isMounted) {
          setErrorMessage(
            error instanceof Error ? error.message : "Unknown error",
          );
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    void loadHealth();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(37,99,235,0.12),_transparent_45%),linear-gradient(180deg,_#fff,_#f8fbff_45%,_#f4f8f7)] pb-20">
      <section className="container pt-16">
        <div className="max-w-4xl space-y-6">
          <Badge className="bg-slate-900 text-white hover:bg-slate-900">
            Boilerplate Sandbox
          </Badge>
          <h1 className="max-w-3xl font-sans text-4xl font-semibold tracking-tight text-slate-950 md:text-6xl">
            A reusable product foundation for auth, donations, AI, and governance.
          </h1>
          <p className="max-w-2xl text-lg leading-8 text-slate-600">
            This page is the working surface of the new boilerplate. It shows which
            services are wired, which ones still need credentials, and where the
            implementation contracts live.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button asChild>
              <Link href="/api/system/health">Open health endpoint</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/">Back to current landing</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/ai">Open AI playground</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="container mt-12 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <Card className="border-white/70 bg-white/80 shadow-hard backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-3 text-2xl">
              <Server className="h-6 w-6 text-blue-600" />
              Service readiness
            </CardTitle>
            <CardDescription>
              Health output from the app router integration layer.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div className="mb-2 flex items-center justify-between">
                  <span className="font-medium text-slate-900">Firebase client</span>
                  <StatusBadge enabled={Boolean(health?.services.firebaseClient)} />
                </div>
                <p className="text-sm text-slate-600">
                  Used for Google sign-in and client-side session state.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div className="mb-2 flex items-center justify-between">
                  <span className="font-medium text-slate-900">Firebase admin</span>
                  <StatusBadge enabled={Boolean(health?.services.firebaseAdmin)} />
                </div>
                <p className="text-sm text-slate-600">
                  Used for secure verification and server-side persistence.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div className="mb-2 flex items-center justify-between">
                  <span className="font-medium text-slate-900">Stripe</span>
                  <StatusBadge enabled={Boolean(health?.services.stripe)} />
                </div>
                <p className="text-sm text-slate-600">
                  Payment intent creation and webhook verification are scaffolded.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div className="mb-2 flex items-center justify-between">
                  <span className="font-medium text-slate-900">AI provider</span>
                  <Badge variant="secondary">{health?.services.aiProvider ?? "loading"}</Badge>
                </div>
                <p className="text-sm text-slate-600">
                  Provider abstraction is active with a safe mock fallback.
                </p>
                <p className="mt-2 text-xs text-slate-500">
                  Ready: {health?.services.aiReady ? "yes" : "no"}
                </p>
              </div>
            </div>
            <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 p-4 text-sm text-slate-600">
              {isLoading && "Loading service status..."}
              {!isLoading && errorMessage}
              {!isLoading && !errorMessage &&
                "Service wiring is readable from one endpoint so setup issues are visible early."}
            </div>
          </CardContent>
        </Card>

        <Card className="border-white/70 bg-white/80 shadow-hard backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-3 text-2xl">
              <RefreshCcw className="h-6 w-6 text-emerald-600" />
              Implementation next steps
            </CardTitle>
            <CardDescription>
              The architecture is in place. These are the next product slices.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-slate-700">
            <div className="flex gap-3 rounded-2xl border border-slate-200 p-4">
              <Lock className="mt-0.5 h-4 w-4 text-slate-500" />
              Add an auth context and protected route group around Firebase Google OAuth.
            </div>
            <div className="flex gap-3 rounded-2xl border border-slate-200 p-4">
              <CreditCard className="mt-0.5 h-4 w-4 text-slate-500" />
              Build the donation modal and connect it to the payment intent endpoint.
            </div>
            <div className="flex gap-3 rounded-2xl border border-slate-200 p-4">
              <ShieldCheck className="mt-0.5 h-4 w-4 text-slate-500" />
              Persist verified webhook events and donation records to Firestore.
            </div>
            <div className="flex gap-3 rounded-2xl border border-slate-200 p-4">
              <Bot className="mt-0.5 h-4 w-4 text-slate-500" />
              Replace the mock AI provider with a real provider when the first use case is defined.
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="container mt-6 grid gap-6 lg:grid-cols-3">
        <Card className="bg-slate-950 text-white shadow-hard">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl">
              <FileText className="h-5 w-5" />
              PRD
            </CardTitle>
            <CardDescription className="text-slate-300">
              Product outcomes and acceptance criteria.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-slate-300">
              docs/02-prd/PRD-001-donations-experience.md
            </p>
          </CardContent>
        </Card>
        <Card className="bg-white/80 shadow-hard">
          <CardHeader>
            <CardTitle className="text-xl">TRD</CardTitle>
            <CardDescription>
              Integration boundaries, data model, and failure modes.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-slate-600">
              docs/03-trd/TRD-001-billing-auth-foundation.md
            </p>
          </CardContent>
        </Card>
        <Card className="bg-white/80 shadow-hard">
          <CardHeader>
            <CardTitle className="text-xl">ARDs</CardTitle>
            <CardDescription>
              Design system, AI abstraction, and accessibility strategy records.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-slate-600">
              docs/04-ard/ARD-001 through docs/04-ard/ARD-003
            </p>
          </CardContent>
        </Card>
      </section>
    </main>
  );
}