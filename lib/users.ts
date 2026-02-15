import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  type DocumentData,
  type Timestamp,
} from 'firebase/firestore';
import { db } from './firebase';
import type { User, UserDoc } from '../types';

const COLLECTION = 'users';

function isTimestamp(v: unknown): v is Timestamp {
  return typeof v === 'object' && v !== null && 'toDate' in v;
}

/** Firestore-document naar app User */
function docToUser(uid: string, data: DocumentData): User {
  const d = data as UserDoc & {
    startDate?: string | Timestamp;
    createdAt?: string | Timestamp;
  };
  const toDateString = (v: string | Timestamp | undefined): string | undefined => {
    if (v == null) return undefined;
    if (typeof v === 'string') return v;
    if (isTimestamp(v)) return v.toDate().toISOString();
    return undefined;
  };
  return {
    uid,
    email: d.email ?? '',
    displayName: d.displayName ?? '',
    program: d.program ?? null,
    onboardingComplete: d.onboardingComplete ?? false,
    startDate: toDateString(d.startDate),
    createdAt: toDateString(d.createdAt),
    goals: d.goals ?? {
      Slaap: { goal: '', progress: 0 },
      Voeding: { goal: '', progress: 0 },
      Beweging: { goal: '', progress: 0 },
      Mindset: { goal: '', progress: 0 },
    },
    completedCards: Array.isArray(d.completedCards) ? d.completedCards : [],
    completedExercises: Array.isArray(d.completedExercises) ? d.completedExercises : [],
    favoriteTips: Array.isArray(d.favorites) ? d.favorites : [],
  };
}

/** App User naar Firestore-document (voor setDoc) */
function userToDoc(user: User): UserDoc {
  return {
    email: user.email,
    displayName: user.displayName,
    program: user.program,
    onboardingComplete: user.onboardingComplete,
    startDate: user.startDate ?? new Date().toISOString(),
    createdAt: user.createdAt ?? new Date().toISOString(),
    goals: user.goals,
    completedCards: user.completedCards,
    completedExercises: user.completedExercises,
    favorites: user.favoriteTips,
  };
}

/** Bepaal of gebruiker als onboarded telt (mag naar dashboard). */
export function isUserOnboarded(user: User): boolean {
  if (user.onboardingComplete || user.program) return true;
  if (user.completedCards?.length) return true;
  if (user.goals && typeof user.goals === 'object') {
    const hasGoal = Object.values(user.goals).some((g) => g && (g as { goal?: string }).goal);
    if (hasGoal) return true;
  }
  return false;
}

/** User ophalen: users/{uid} */
export async function getUser(uid: string): Promise<User | null> {
  const ref = doc(db, COLLECTION, uid);
  const snap = await getDoc(ref);
  if (!snap.exists()) return null;
  return docToUser(uid, snap.data());
}

/** User aanmaken of volledig overschrijven: users/{uid} */
export async function setUser(user: User): Promise<void> {
  const ref = doc(db, COLLECTION, user.uid);
  const payload = userToDoc(user);
  await setDoc(ref, payload);
}

/** User deels bijwerken (alleen meegegeven velden). */
export async function updateUser(
  uid: string,
  data: Partial<Omit<User, 'uid'>>
): Promise<void> {
  const ref = doc(db, COLLECTION, uid);
  const payload: Record<string, unknown> = {};
  if (data.email !== undefined) payload.email = data.email;
  if (data.displayName !== undefined) payload.displayName = data.displayName;
  if (data.program !== undefined) payload.program = data.program;
  if (data.onboardingComplete !== undefined)
    payload.onboardingComplete = data.onboardingComplete;
  if (data.startDate !== undefined) payload.startDate = data.startDate;
  if (data.createdAt !== undefined) payload.createdAt = data.createdAt;
  if (data.goals !== undefined) payload.goals = data.goals;
  if (data.completedCards !== undefined) payload.completedCards = data.completedCards;
  if (data.completedExercises !== undefined)
    payload.completedExercises = data.completedExercises;
  if (data.favoriteTips !== undefined) payload.favorites = data.favoriteTips;
  if (Object.keys(payload).length === 0) return;
  await updateDoc(ref, payload);
}
