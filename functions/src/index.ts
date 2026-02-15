/**
 * Firebase Cloud Functions
 * - createUserDoc: Auth user onCreate → create users/{uid} in Firestore
 */

import { initializeApp } from "firebase-admin/app";
import { getFirestore, FieldValue } from "firebase-admin/firestore";
import { auth } from "firebase-functions/v1";
import * as logger from "firebase-functions/logger";
import type { UserRecord } from "firebase-admin/auth";

initializeApp();
const db = getFirestore();

const INITIAL_GOALS = {
  Slaap: { goal: "", progress: 0 },
  Voeding: { goal: "", progress: 0 },
  Beweging: { goal: "", progress: 0 },
  Mindset: { goal: "", progress: 0 },
};

/**
 * When a new Auth user is created (email/password sign-up, etc.), create their
 * Firestore document in users/{uid} matching the UserDoc schema.
 */
export const createUserDoc = auth.user().onCreate(async (user: UserRecord) => {
  const now = FieldValue.serverTimestamp();
  const doc = {
    email: user.email ?? "",
    displayName: user.displayName ?? "",
    program: null as "4weeks" | "8weeks" | null,
    onboardingComplete: true,
    startDate: now,
    createdAt: now,
    goals: INITIAL_GOALS,
    completedCards: [] as string[],
    completedExercises: [] as string[],
    favorites: [] as string[],
  };
  await db.collection("users").doc(user.uid).set(doc);
  logger.info("Created user doc", { uid: user.uid, email: user.email });
});
