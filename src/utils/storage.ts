import type {
  UserProfile,
  WeightLog,
  WorkoutPlan,
  WorkoutLog,
  DailyMealPlan,
  WaterLogMap,
} from '../types/fitness';

export const STORAGE_KEYS = {
  PROFILE: 'fittrack_v1_profile',
  WEIGHT_LOGS: 'fittrack_v1_weight_logs',
  WORKOUT_PLANS: 'fittrack_v1_workout_plans',
  ACTIVE_PLAN_ID: 'fittrack_v1_active_plan_id',
  WORKOUT_LOGS: 'fittrack_v1_workout_logs',
  MEAL_PLANS: 'fittrack_v1_meal_plans',
  WATER_LOGS: 'fittrack_v1_water_logs',
} as const;

export const DEFAULT_PROFILE: UserProfile = {
  name: 'Alex Johnson',
  age: 28,
  gender: 'male',
  heightCm: 178,
  weightKg: 75,
  targetWeightKg: 72,
  workoutsPerWeekGoal: 4,
  defaultCuisine: 'Indian',
  activityLevel: 'moderate',
  goal: 'gain_muscle',
  dailyCalorieGoal: 2400,
  dailyWaterGoalMl: 3000,
  dailyStepGoal: 10000,
};

export const DEFAULT_WEIGHT_LOGS: WeightLog[] = [
  { id: 'w1', date: '2026-09-20', weight: 75.8, bodyFatPercentage: 16.5 },
  { id: 'w2', date: '2026-09-22', weight: 75.4, bodyFatPercentage: 16.3 },
  { id: 'w3', date: '2026-09-24', weight: 75.2, bodyFatPercentage: 16.2 },
  { id: 'w4', date: '2026-09-26', weight: 75.0, bodyFatPercentage: 16.0 },
];

export const DEFAULT_WORKOUT_PLANS: WorkoutPlan[] = [
  {
    id: 'ppl-split-3-day',
    name: '3-Day Push / Pull / Legs Split',
    description: 'A classic 3-day muscle-building split targeting major muscle groups with balanced volume.',
    days: [
      {
        dayName: 'Push Day',
        exercises: [
          {
            exerciseId: 'barbell-bench-press',
            name: 'Barbell Bench Press',
            targetMuscles: 'Chest, Triceps, Shoulders',
            sets: [
              { reps: 10, targetWeight: 60 },
              { reps: 8, targetWeight: 65 },
              { reps: 6, targetWeight: 70 },
            ],
          },
          {
            exerciseId: 'overhead-press',
            name: 'Overhead Dumbbell Press',
            targetMuscles: 'Shoulders, Triceps',
            sets: [
              { reps: 12, targetWeight: 18 },
              { reps: 10, targetWeight: 20 },
              { reps: 8, targetWeight: 22 },
            ],
          },
          {
            exerciseId: 'tricep-dips',
            name: 'Tricep Dips',
            targetMuscles: 'Triceps',
            sets: [
              { reps: 12, targetWeight: 0 },
              { reps: 10, targetWeight: 0 },
              { reps: 8, targetWeight: 0 },
            ],
          },
        ],
      },
      {
        dayName: 'Pull Day',
        exercises: [
          {
            exerciseId: 'deadlift',
            name: 'Barbell Deadlift',
            targetMuscles: 'Back, Hamstrings, Core',
            sets: [
              { reps: 8, targetWeight: 80 },
              { reps: 6, targetWeight: 90 },
              { reps: 5, targetWeight: 100 },
            ],
          },
          {
            exerciseId: 'lat-pulldown',
            name: 'Lat Pulldown',
            targetMuscles: 'Lats, Biceps',
            sets: [
              { reps: 12, targetWeight: 45 },
              { reps: 10, targetWeight: 50 },
              { reps: 8, targetWeight: 55 },
            ],
          },
          {
            exerciseId: 'bicep-curl',
            name: 'Dumbbell Bicep Curl',
            targetMuscles: 'Biceps',
            sets: [
              { reps: 12, targetWeight: 12 },
              { reps: 10, targetWeight: 14 },
              { reps: 8, targetWeight: 16 },
            ],
          },
        ],
      },
      {
        dayName: 'Leg Day',
        exercises: [
          {
            exerciseId: 'barbell-squat',
            name: 'Barbell Back Squat',
            targetMuscles: 'Quadriceps, Glutes, Hamstrings',
            sets: [
              { reps: 10, targetWeight: 70 },
              { reps: 8, targetWeight: 80 },
              { reps: 6, targetWeight: 90 },
            ],
          },
          {
            exerciseId: 'romanian-deadlift',
            name: 'Romanian Deadlift',
            targetMuscles: 'Hamstrings, Glutes',
            sets: [
              { reps: 12, targetWeight: 50 },
              { reps: 10, targetWeight: 60 },
              { reps: 8, targetWeight: 65 },
            ],
          },
          {
            exerciseId: 'standing-calf-raise',
            name: 'Standing Calf Raise',
            targetMuscles: 'Calves',
            sets: [
              { reps: 15, targetWeight: 40 },
              { reps: 15, targetWeight: 45 },
              { reps: 12, targetWeight: 50 },
            ],
          },
        ],
      },
    ],
  },
];

export function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch (error) {
    console.warn(`Error loading ${key} from localStorage:`, error);
    return fallback;
  }
}

export function saveToStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.warn(`Error saving ${key} to localStorage:`, error);
  }
}

export const loadProfile = (): UserProfile => loadFromStorage(STORAGE_KEYS.PROFILE, DEFAULT_PROFILE);
export const saveProfile = (profile: UserProfile): void => saveToStorage(STORAGE_KEYS.PROFILE, profile);

export const loadWeightLogs = (): WeightLog[] => loadFromStorage(STORAGE_KEYS.WEIGHT_LOGS, DEFAULT_WEIGHT_LOGS);
export const saveWeightLogs = (logs: WeightLog[]): void => saveToStorage(STORAGE_KEYS.WEIGHT_LOGS, logs);

export const loadWorkoutPlans = (): WorkoutPlan[] => loadFromStorage(STORAGE_KEYS.WORKOUT_PLANS, DEFAULT_WORKOUT_PLANS);
export const saveWorkoutPlans = (plans: WorkoutPlan[]): void => saveToStorage(STORAGE_KEYS.WORKOUT_PLANS, plans);

export const loadActivePlanId = (): string => loadFromStorage(STORAGE_KEYS.ACTIVE_PLAN_ID, DEFAULT_WORKOUT_PLANS[0].id);
export const saveActivePlanId = (id: string): void => saveToStorage(STORAGE_KEYS.ACTIVE_PLAN_ID, id);

export const loadWorkoutLogs = (): WorkoutLog[] => loadFromStorage(STORAGE_KEYS.WORKOUT_LOGS, []);
export const saveWorkoutLogs = (logs: WorkoutLog[]): void => saveToStorage(STORAGE_KEYS.WORKOUT_LOGS, logs);

export const loadDailyMealPlans = (): Record<string, DailyMealPlan> => loadFromStorage(STORAGE_KEYS.MEAL_PLANS, {});
export const saveDailyMealPlans = (plans: Record<string, DailyMealPlan>): void => saveToStorage(STORAGE_KEYS.MEAL_PLANS, plans);

export const loadWaterLogs = (): WaterLogMap => loadFromStorage(STORAGE_KEYS.WATER_LOGS, {});
export const saveWaterLogs = (logs: WaterLogMap): void => saveToStorage(STORAGE_KEYS.WATER_LOGS, logs);
