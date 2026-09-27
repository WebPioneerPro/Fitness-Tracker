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
  name: 'User',
  age: 25,
  gender: 'male',
  heightCm: 175,
  weightKg: 70,
  targetWeightKg: 70,
  workoutsPerWeekGoal: 4,
  defaultCuisine: 'Indian',
  activityLevel: 'moderate',
  goal: 'maintain',
  dailyCalorieGoal: 2000,
  dailyWaterGoalMl: 3000,
  dailyStepGoal: 10000,
};

export const DEFAULT_WEIGHT_LOGS: WeightLog[] = [];

export const DEFAULT_WORKOUT_PLANS: WorkoutPlan[] = [];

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

export const loadActivePlanId = (): string => loadFromStorage(STORAGE_KEYS.ACTIVE_PLAN_ID, '');
export const saveActivePlanId = (id: string): void => saveToStorage(STORAGE_KEYS.ACTIVE_PLAN_ID, id);

export const loadWorkoutLogs = (): WorkoutLog[] => loadFromStorage(STORAGE_KEYS.WORKOUT_LOGS, []);
export const saveWorkoutLogs = (logs: WorkoutLog[]): void => saveToStorage(STORAGE_KEYS.WORKOUT_LOGS, logs);

export const loadDailyMealPlans = (): Record<string, DailyMealPlan> => loadFromStorage(STORAGE_KEYS.MEAL_PLANS, {});
export const saveDailyMealPlans = (plans: Record<string, DailyMealPlan>): void => saveToStorage(STORAGE_KEYS.MEAL_PLANS, plans);

export const loadWaterLogs = (): WaterLogMap => loadFromStorage(STORAGE_KEYS.WATER_LOGS, {});
export const saveWaterLogs = (logs: WaterLogMap): void => saveToStorage(STORAGE_KEYS.WATER_LOGS, logs);
