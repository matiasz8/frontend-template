import {
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  UserCredential,
} from "firebase/auth";

import { firebaseAuth } from "@/lib/firebase/client";

const googleProvider = new GoogleAuthProvider();

export async function signInWithGoogle(): Promise<UserCredential> {
  return signInWithPopup(firebaseAuth(), googleProvider);
}

export async function signOutUser(): Promise<void> {
  await signOut(firebaseAuth());
}
