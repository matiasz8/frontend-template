import { App, cert, getApps, initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { getFirestore } from "firebase-admin/firestore";

import { serverEnv } from "@/lib/env";

function normalizePrivateKey(privateKey?: string) {
  return privateKey?.replace(/\\n/g, "\n");
}

export function hasFirebaseAdminConfig() {
  return Boolean(
    serverEnv.FIREBASE_ADMIN_PROJECT_ID &&
      serverEnv.FIREBASE_ADMIN_CLIENT_EMAIL &&
      serverEnv.FIREBASE_ADMIN_PRIVATE_KEY,
  );
}

export function getFirebaseAdminApp(): App {
  if (!hasFirebaseAdminConfig()) {
    throw new Error(
      "Firebase Admin configuration is incomplete. Populate FIREBASE_ADMIN_* values.",
    );
  }

  if (getApps().length) {
    return getApps()[0]!;
  }

  return initializeApp({
    credential: cert({
      projectId: serverEnv.FIREBASE_ADMIN_PROJECT_ID,
      clientEmail: serverEnv.FIREBASE_ADMIN_CLIENT_EMAIL,
      privateKey: normalizePrivateKey(serverEnv.FIREBASE_ADMIN_PRIVATE_KEY),
    }),
  });
}

export const adminAuth = () => getAuth(getFirebaseAdminApp());
export const adminDb = () => getFirestore(getFirebaseAdminApp());
