import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { onAuthStateChanged, type User } from "firebase/auth";

import { signInWithGoogle, signOutUser } from "@/lib/firebase/auth";
import { firebaseAuth, hasFirebaseClientConfig } from "@/lib/firebase/client";

type AuthStatus = "loading" | "authenticated" | "anonymous" | "disabled";

interface AuthContextValue {
  user: User | null;
  status: AuthStatus;
  isConfigured: boolean;
  isBusy: boolean;
  errorMessage: string | null;
  signIn: () => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [status, setStatus] = useState<AuthStatus>("loading");
  const [isBusy, setIsBusy] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const isConfigured = hasFirebaseClientConfig();

  useEffect(() => {
    if (!isConfigured) {
      setStatus("disabled");
      return;
    }

    const auth = firebaseAuth();
    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setStatus(nextUser ? "authenticated" : "anonymous");
    });

    return unsubscribe;
  }, [isConfigured]);

  const signIn = useCallback(async () => {
    if (!isConfigured) {
      setErrorMessage(
        "Firebase auth is disabled because NEXT_PUBLIC_FIREBASE_* environment values are missing.",
      );
      return;
    }

    setIsBusy(true);
    setErrorMessage(null);
    await signInWithGoogle()
      .catch((error: unknown) => {
        setErrorMessage(
          error instanceof Error ? error.message : "Unable to sign in with Google.",
        );
      })
      .finally(() => {
        setIsBusy(false);
      });
  }, [isConfigured]);

  const signOut = useCallback(async () => {
    if (!isConfigured) {
      return;
    }

    setIsBusy(true);
    setErrorMessage(null);
    await signOutUser()
      .catch((error: unknown) => {
        setErrorMessage(
          error instanceof Error ? error.message : "Unable to sign out.",
        );
      })
      .finally(() => {
        setIsBusy(false);
      });
  }, [isConfigured]);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      status,
      isConfigured,
      isBusy,
      errorMessage,
      signIn,
      signOut,
    }),
    [errorMessage, isBusy, isConfigured, signIn, signOut, status, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
}