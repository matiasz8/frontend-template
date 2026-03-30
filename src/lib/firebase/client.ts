import { getApp, getApps, initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

import { clientEnv } from "@/lib/env";

const firebaseConfig = {
  apiKey: clientEnv.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: clientEnv.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: clientEnv.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: clientEnv.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: clientEnv.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: clientEnv.NEXT_PUBLIC_FIREBASE_APP_ID,
};

export function hasFirebaseClientConfig() {
  return Object.values(firebaseConfig).every(Boolean);
}

export function getFirebaseClientApp() {
  if (!hasFirebaseClientConfig()) {
    throw new Error(
      "Firebase client configuration is incomplete. Populate NEXT_PUBLIC_FIREBASE_* values.",
    );
  }

  return getApps().length ? getApp() : initializeApp(firebaseConfig);
}

export const firebaseAuth = () => getAuth(getFirebaseClientApp());
export const firebaseDb = () => getFirestore(getFirebaseClientApp());
