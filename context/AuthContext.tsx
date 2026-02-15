import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, ProgramType, GoalData } from '../types';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  register: (email: string, name: string) => Promise<void>;
  login: (email: string) => Promise<void>;
  logout: () => void;
  updateUserProgram: (program: ProgramType) => void;
  updateUserGoals: (goals: User['goals']) => void;
  updateGoalProgress: (category: keyof User['goals'], progress: number) => void;
  toggleCardCompletion: (cardId: string) => void;
  toggleExerciseCompletion: (exerciseId: string) => void;
  toggleFavoriteTip: (tipId: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Initial empty user structure
const INITIAL_GOALS = {
  Slaap: { goal: '', progress: 0 },
  Voeding: { goal: '', progress: 0 },
  Beweging: { goal: '', progress: 0 },
  Mindset: { goal: '', progress: 0 },
};

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate checking local storage for a session
    const storedUser = localStorage.getItem('flo2_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    if (user) {
      localStorage.setItem('flo2_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('flo2_user');
    }
  }, [user]);

  const register = async (email: string, name: string) => {
    setLoading(true);
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));
    const newUser: User = {
      uid: 'user_' + Date.now(),
      email,
      displayName: name,
      program: null,
      onboardingComplete: false,
      completedCards: [],
      completedExercises: [],
      favoriteTips: [],
      goals: INITIAL_GOALS
    };
    setUser(newUser);
    setLoading(false);
  };

  const login = async (email: string) => {
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 800));
    // In a real app, verify password. Here, just look for matching stored user or create a session
    // For demo purposes, if storage is empty, we create a mock user
    if (!user) {
         const mockUser: User = {
            uid: 'demo_user',
            email,
            displayName: email.split('@')[0],
            program: '4weeks',
            onboardingComplete: true,
            completedCards: ['c1'], // Mock some progress
            completedExercises: [],
            favoriteTips: [],
            goals: {
                Slaap: { goal: '7 uur slapen', progress: 50 },
                Voeding: { goal: '2 liter water', progress: 30 },
                Beweging: { goal: '3x sporten', progress: 80 },
                Mindset: { goal: 'Meditatie', progress: 20 },
            }
        };
        setUser(mockUser);
    }
    setLoading(false);
  };

  const logout = () => {
    setUser(null);
  };

  const updateUserProgram = (program: ProgramType) => {
    if (user) {
      setUser({ ...user, program, onboardingComplete: true });
    }
  };

  const updateUserGoals = (goals: User['goals']) => {
    if (user) {
      setUser({ ...user, goals });
    }
  };

  const updateGoalProgress = (category: keyof User['goals'], progress: number) => {
    if (user) {
      setUser({
        ...user,
        goals: {
          ...user.goals,
          [category]: { ...user.goals[category], progress }
        }
      });
    }
  };

  const toggleCardCompletion = (cardId: string) => {
    if (!user) return;
    const exists = user.completedCards.includes(cardId);
    const newCompleted = exists
      ? user.completedCards.filter(id => id !== cardId)
      : [...user.completedCards, cardId];
    setUser({ ...user, completedCards: newCompleted });
  };

  const toggleExerciseCompletion = (exerciseId: string) => {
    if (!user) return;
    const exists = user.completedExercises.includes(exerciseId);
    const newCompleted = exists
        ? user.completedExercises.filter(id => id !== exerciseId)
        : [...user.completedExercises, exerciseId];
    setUser({ ...user, completedExercises: newCompleted });
  };

  const toggleFavoriteTip = (tipId: string) => {
      if (!user) return;
      const exists = user.favoriteTips.includes(tipId);
      const newFavs = exists
          ? user.favoriteTips.filter(id => id !== tipId)
          : [...user.favoriteTips, tipId];
      setUser({ ...user, favoriteTips: newFavs });
  };

  return (
    <AuthContext.Provider value={{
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
      toggleFavoriteTip
    }}>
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