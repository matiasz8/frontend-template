import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/router";

import { useAuth } from "@/components/auth/auth-context";

interface ProtectedRouteProps {
  children: ReactNode;
  redirectTo?: string;
}

export function ProtectedRoute({
  children,
  redirectTo = "/auth",
}: ProtectedRouteProps) {
  const router = useRouter();
  const { status } = useAuth();

  useEffect(() => {
    if (status === "anonymous") {
      const nextPath = encodeURIComponent(router.asPath);
      void router.replace(`${redirectTo}?next=${nextPath}`);
    }
  }, [redirectTo, router, status]);

  if (status === "loading") {
    return <p className="p-6 text-sm text-slate-600">Checking session...</p>;
  }

  if (status === "disabled") {
    return (
      <p className="p-6 text-sm text-amber-700">
        Authentication is disabled. Configure NEXT_PUBLIC_FIREBASE_* values to
        enable protected routes.
      </p>
    );
  }

  if (status === "anonymous") {
    return <p className="p-6 text-sm text-slate-600">Redirecting to sign-in...</p>;
  }

  return <>{children}</>;
}