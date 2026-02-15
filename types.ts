export type Category = 'Slaap' | 'Voeding' | 'Beweging' | 'Mindset';
export type ProgramType = '4weeks' | '8weeks' | null;

export interface GoalData {
  goal: string;
  progress: number; // 0-100
}

/** App user (uid komt uit Firebase Auth) */
export interface User {
  uid: string;
  email: string;
  displayName: string;
  program: ProgramType;
  onboardingComplete: boolean;
  startDate?: string; // ISO
  createdAt?: string; // ISO
  completedCards: string[];
  completedExercises: string[];
  favoriteTips: string[];
  goals: {
    Slaap: GoalData;
    Voeding: GoalData;
    Beweging: GoalData;
    Mindset: GoalData;
  };
}

/** Firestore document: users/{uid} — sluit aan op jouw schema */
export interface UserDoc {
  email: string;
  displayName: string;
  program: ProgramType;
  onboardingComplete: boolean;
  startDate: string; // ISO of Timestamp
  createdAt: string;
  goals: {
    Slaap: GoalData;
    Voeding: GoalData;
    Beweging: GoalData;
    Mindset: GoalData;
  };
  completedCards: string[];
  completedExercises: string[];
  favorites: string[]; // in de app: favoriteTips
}

export interface KnowledgeCard {
  id: string;
  day: number;
  category: Category;
  title: string;
  content: string;
}

export interface ExerciseTip {
  id: string;
  title: string;
  level: 'Beginner' | 'Gemiddeld' | 'Gevorderd';
  duration: string;
  description: string;
}

export interface NutritionTip {
  id: string;
  category: 'Ontbijt' | 'Lunch' | 'Diner' | 'Snacks';
  title: string;
  description: string;
}

export const CATEGORY_COLORS: Record<Category, string> = {
  Slaap: 'bg-indigo-100 text-indigo-800 border-indigo-200',
  Voeding: 'bg-green-100 text-green-800 border-green-200',
  Beweging: 'bg-orange-100 text-orange-800 border-orange-200',
  Mindset: 'bg-blue-100 text-blue-800 border-blue-200',
};

export const CATEGORY_BG: Record<Category, string> = {
  Slaap: 'bg-indigo-500',
  Voeding: 'bg-green-500',
  Beweging: 'bg-orange-500',
  Mindset: 'bg-blue-500',
};