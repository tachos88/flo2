import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
  type User as FirebaseUser,
} from 'firebase/auth';
import { auth } from '../lib/firebase';
import { getUser, updateUser, setUser as setUserDoc } from '../lib/users';
import { User, ProgramType, GoalData } from '../types';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  register: (email: string, password: string, name: string) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  updateUserProgram: (program: ProgramType) => void;
  updateUserGoals: (goals: User['goals']) => void;
  updateGoalProgress: (category: keyof User['goals'], progress: number) => void;
  toggleCardCompletion: (cardId: string) => void;
  toggleExerciseCompletion: (exerciseId: string) => void;
  toggleFavoriteTip: (tipId: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const INITIAL_GOALS = {
  Slaap: { goal: '', progress: 0 },
  Voeding: { goal: '', progress: 0 },
  Beweging: { goal: '', progress: 0 },
  Mindset: { goal: '', progress: 0 },
};

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const createFallbackUser = useCallback((fbUser: FirebaseUser): User => {
    const now = new Date().toISOString();
    return {
      uid: fbUser.uid,
      email: fbUser.email ?? '',
      displayName: fbUser.displayName ?? fbUser.email ?? '',
      program: null,
      onboardingComplete: true,
      startDate: now,
      createdAt: now,
      completedCards: [],
      completedExercises: [],
      favoriteTips: [],
      goals: INITIAL_GOALS,
    };
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (fbUser: FirebaseUser | null) => {
      if (!fbUser) {
        setUser(null);
        setLoading(false);
        return;
      }
      try {
        let appUser = await getUser(fbUser.uid);
        if (!appUser) {
          const fallback = createFallbackUser(fbUser);
          await setUserDoc(fallback);
          appUser = fallback;
        }
        setUser(appUser);
      } catch {
        setUser(null);
      } finally {
        setLoading(false);
      }
    });
    return () => unsubscribe();
  }, [createFallbackUser]);

  const register = useCallback(async (email: string, password: string, name: string) => {
    setLoading(true);
    try {
      const { user: fbUser } = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(fbUser, { displayName: name });
      const fallbackUser: User = createFallbackUser({ ...fbUser, displayName: name });
      await setUserDoc(fallbackUser);
      setUser(fallbackUser);
    } finally {
      setLoading(false);
    }
  }, [createFallbackUser]);

  const login = useCallback(async (email: string, password: string) => {
    setLoading(true);
    try {
      const { user: fbUser } = await signInWithEmailAndPassword(auth, email, password);
      let appUser = await getUser(fbUser.uid);
      if (!appUser) {
        const fallback = createFallbackUser(fbUser);
        await setUserDoc(fallback);
        appUser = fallback;
      }
      setUser(appUser);
    } finally {
      setLoading(false);
    }
  }, [createFallbackUser]);

  const logout = useCallback(async () => {
    await signOut(auth);
    setUser(null);
  }, []);

  const persistUser = useCallback((next: User) => {
    setUser(next);
    updateUser(next.uid, {
      program: next.program,
      onboardingComplete: next.onboardingComplete,
      goals: next.goals,
      completedCards: next.completedCards,
      completedExercises: next.completedExercises,
      favoriteTips: next.favoriteTips,
    }).catch(() => {});
  }, []);

  const updateUserProgram = useCallback(
    (program: ProgramType) => {
      if (user) persistUser({ ...user, program, onboardingComplete: true });
    },
    [user, persistUser]
  );

  const updateUserGoals = useCallback(
    (goals: User['goals']) => {
      if (user) persistUser({ ...user, goals });
    },
    [user, persistUser]
  );

  const updateGoalProgress = useCallback(
    (category: keyof User['goals'], progress: number) => {
      if (user) {
        persistUser({
          ...user,
          goals: {
            ...user.goals,
            [category]: { ...user.goals[category], progress },
          },
        });
      }
    },
    [user, persistUser]
  );

  const toggleCardCompletion = useCallback(
    (cardId: string) => {
      if (!user) return;
      const exists = user.completedCards.includes(cardId);
      const newCompleted = exists
        ? user.completedCards.filter((id) => id !== cardId)
        : [...user.completedCards, cardId];
      persistUser({ ...user, completedCards: newCompleted });
    },
    [user, persistUser]
  );

  const toggleExerciseCompletion = useCallback(
    (exerciseId: string) => {
      if (!user) return;
      const exists = user.completedExercises.includes(exerciseId);
      const newCompleted = exists
        ? user.completedExercises.filter((id) => id !== exerciseId)
        : [...user.completedExercises, exerciseId];
      persistUser({ ...user, completedExercises: newCompleted });
    },
    [user, persistUser]
  );

  const toggleFavoriteTip = useCallback(
    (tipId: string) => {
      if (!user) return;
      const exists = user.favoriteTips.includes(tipId);
      const newFavs = exists
        ? user.favoriteTips.filter((id) => id !== tipId)
        : [...user.favoriteTips, tipId];
      persistUser({ ...user, favoriteTips: newFavs });
    },
    [user, persistUser]
  );

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        register,
        login,
        logout,
        updateUserProgram,
        updateUserGoals,
        updateGoalProgress,
        toggleCardCompletion,
        toggleExerciseCompletion,
        toggleFavoriteTip,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
