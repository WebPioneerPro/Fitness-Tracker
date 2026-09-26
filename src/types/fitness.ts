import type { RecipeItem } from './nutrition';

export interface UserProfile {
  name: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  heightCm: number;
  weightKg: number;
  targetWeightKg?: number;
  workoutsPerWeekGoal?: number;
  defaultCuisine?: string;
  activityLevel: 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active';
  goal: 'lose_weight' | 'maintain' | 'gain_muscle';
  dailyCalorieGoal: number;
  dailyWaterGoalMl: number;
  dailyStepGoal: number;
}

export interface WeightLog {
  id: string;
  date: string; // YYYY-MM-DD
  weight: number;
  bodyFatPercentage?: number;
}

export interface WorkoutSet {
  reps: number;
  targetWeight: number;
  restSeconds?: number;
}

export interface PlanExercise {
  exerciseId: string;
  name: string;
  targetMuscles?: string;
  sets: WorkoutSet[];
  restSeconds?: number;
  gifUrl?: string;
  bodyPart?: string;
  equipment?: string;
  instructions?: string[];
}

export interface WorkoutDay {
  dayName: string;
  exercises: PlanExercise[];
}

export interface WorkoutPlan {
  id: string;
  name: string;
  description: string;
  days: WorkoutDay[];
  repeatWeekly?: boolean;
}

export interface LoggedSet {
  setIndex: number;
  actualReps: number;
  actualWeight: number;
  completedAt: string;
}

export interface WorkoutLog {
  id: string;
  date: string; // YYYY-MM-DD
  exerciseId: string;
  sets: LoggedSet[];
}

export interface DailyMealPlan {
  date: string; // YYYY-MM-DD
  meals: RecipeItem[];
  nutrients: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
  };
}

export interface WaterLogMap {
  [date: string]: number; // date string YYYY-MM-DD -> total ml consumed
}
