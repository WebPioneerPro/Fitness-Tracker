import React, { createContext, useContext, useState } from 'react';
import type {
  UserProfile,
  WeightLog,
  WorkoutPlan,
  WorkoutLog,
  DailyMealPlan,
  WaterLogMap,
  LoggedSet,
} from '../types/fitness';
import type { MealPlanRequest, RecipeItem } from '../types/nutrition';
import {
  loadProfile,
  saveProfile,
  loadWeightLogs,
  saveWeightLogs,
  loadWorkoutPlans,
  saveWorkoutPlans,
  loadActivePlanId,
  saveActivePlanId,
  loadWorkoutLogs,
  saveWorkoutLogs,
  loadDailyMealPlans,
  saveDailyMealPlans,
  loadWaterLogs,
  saveWaterLogs,
} from '../utils/storage';
import { generate3MealPlan } from '../services/nutritionApi';

export interface FitnessContextType {
  // Profile
  profile: UserProfile;
  updateProfile: (newProfile: Partial<UserProfile>) => void;

  // Weight Logs
  weightLogs: WeightLog[];
  addWeightLog: (weight: number, bodyFatPercentage?: number, date?: string) => void;
  deleteWeightLog: (logId: string) => void;

  // Workout Plans
  workoutPlans: WorkoutPlan[];
  activePlanId: string;
  activePlan: WorkoutPlan | null;
  saveWorkoutPlan: (plan: WorkoutPlan) => void;
  deleteWorkoutPlan: (planId: string) => void;
  createNewWorkoutPlan: (name?: string) => WorkoutPlan;
  setActivePlanId: (id: string) => void;

  // Workout Logs
  workoutLogs: WorkoutLog[];
  logWorkoutSet: (
    date: string,
    exerciseId: string,
    setIndex: number,
    actualReps: number,
    actualWeight: number
  ) => void;

  // Meal Plans
  dailyMealPlans: Record<string, DailyMealPlan>;
  generateMealPlanForDate: (
    date: string,
    params?: MealPlanRequest
  ) => Promise<DailyMealPlan>;
  updateMealPlanForDate: (date: string, meals: RecipeItem[]) => void;

  // Water Logs
  waterLogs: WaterLogMap;
  addWaterIntake: (amountMl: number, date?: string) => void;
  resetWaterIntake: (date?: string) => void;
  getTodayWaterIntake: () => number;
}

const FitnessContext = createContext<FitnessContextType | undefined>(undefined);

export const FitnessProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [profile, setProfile] = useState<UserProfile>(loadProfile);
  const [weightLogs, setWeightLogs] = useState<WeightLog[]>(loadWeightLogs);
  const [workoutPlans, setWorkoutPlans] = useState<WorkoutPlan[]>(loadWorkoutPlans);
  const [activePlanId, setActivePlanIdState] = useState<string>(loadActivePlanId);
  const [workoutLogs, setWorkoutLogs] = useState<WorkoutLog[]>(loadWorkoutLogs);
  const [dailyMealPlans, setDailyMealPlans] = useState<Record<string, DailyMealPlan>>(
    loadDailyMealPlans
  );
  const [waterLogs, setWaterLogs] = useState<WaterLogMap>(loadWaterLogs);

  // Active Plan getter
  const activePlan = workoutPlans.find((p) => p.id === activePlanId) || workoutPlans[0] || null;

  // Profile Handlers
  const updateProfile = (updatedFields: Partial<UserProfile>) => {
    setProfile((prev) => {
      const updated = { ...prev, ...updatedFields };
      saveProfile(updated);
      return updated;
    });
  };

  // Weight Log Handlers
  const addWeightLog = (weight: number, bodyFatPercentage?: number, date?: string) => {
    const targetDate = date || new Date().toISOString().split('T')[0];
    setWeightLogs((prev) => {
      const existingIndex = prev.findIndex((log) => log.date === targetDate);
      let updated: WeightLog[];
      if (existingIndex >= 0) {
        updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          weight,
          ...(bodyFatPercentage !== undefined ? { bodyFatPercentage } : {}),
        };
      } else {
        const newEntry: WeightLog = {
          id: `w_${Date.now()}`,
          date: targetDate,
          weight,
          bodyFatPercentage,
        };
        updated = [...prev, newEntry];
      }
      updated.sort((a, b) => a.date.localeCompare(b.date));
      saveWeightLogs(updated);
      return updated;
    });
  };

  const deleteWeightLog = (logId: string) => {
    setWeightLogs((prev) => {
      const updated = prev.filter((log) => log.id !== logId && log.date !== logId);
      saveWeightLogs(updated);
      return updated;
    });
  };

  // Workout Plan Handlers
  const saveWorkoutPlan = (planToSave: WorkoutPlan) => {
    setWorkoutPlans((prev) => {
      const existingIndex = prev.findIndex((p) => p.id === planToSave.id);
      let updated: WorkoutPlan[];
      if (existingIndex >= 0) {
        updated = [...prev];
        updated[existingIndex] = planToSave;
      } else {
        updated = [...prev, planToSave];
      }
      saveWorkoutPlans(updated);
      return updated;
    });
  };

  const deleteWorkoutPlan = (planId: string) => {
    setWorkoutPlans((prev) => {
      const updated = prev.filter((p) => p.id !== planId);
      saveWorkoutPlans(updated);
      if (activePlanId === planId) {
        const nextId = updated.length > 0 ? updated[0].id : '';
        setActivePlanIdState(nextId);
        saveActivePlanId(nextId);
      }
      return updated;
    });
  };

  const createNewWorkoutPlan = (name: string = 'My Custom Workout Plan'): WorkoutPlan => {
    const newPlan: WorkoutPlan = {
      id: `plan_${Date.now()}`,
      name,
      description: 'Custom plan created by user',
      repeatWeekly: true,
      days: [],
    };
    setWorkoutPlans((prev) => {
      const updated = [...prev, newPlan];
      saveWorkoutPlans(updated);
      return updated;
    });
    setActivePlanIdState(newPlan.id);
    saveActivePlanId(newPlan.id);
    return newPlan;
  };

  const setActivePlanId = (id: string) => {
    setActivePlanIdState(id);
    saveActivePlanId(id);
  };

  // Workout Log Handlers
  const logWorkoutSet = (
    date: string,
    exerciseId: string,
    setIndex: number,
    actualReps: number,
    actualWeight: number
  ) => {
    setWorkoutLogs((prev) => {
      const existingLogIndex = prev.findIndex(
        (log) => log.date === date && log.exerciseId === exerciseId
      );
      const newSet: LoggedSet = {
        setIndex,
        actualReps,
        actualWeight,
        completedAt: new Date().toISOString(),
      };

      let updated: WorkoutLog[];
      if (existingLogIndex >= 0) {
        updated = [...prev];
        const existingSets = [...updated[existingLogIndex].sets];
        const setIdx = existingSets.findIndex((s) => s.setIndex === setIndex);
        if (setIdx >= 0) {
          existingSets[setIdx] = newSet;
        } else {
          existingSets.push(newSet);
        }
        existingSets.sort((a, b) => a.setIndex - b.setIndex);

        updated[existingLogIndex] = {
          ...updated[existingLogIndex],
          sets: existingSets,
        };
      } else {
        const newLog: WorkoutLog = {
          id: `wl_${date}_${exerciseId}_${Date.now()}`,
          date,
          exerciseId,
          sets: [newSet],
        };
        updated = [...prev, newLog];
      }

      saveWorkoutLogs(updated);
      return updated;
    });
  };

  // Meal Plan Handlers
  const generateMealPlanForDate = async (
    date: string,
    customParams?: MealPlanRequest
  ): Promise<DailyMealPlan> => {
    const targetCalories = customParams?.targetCalories || profile.dailyCalorieGoal || 2000;
    const planResponse = await generate3MealPlan(targetCalories, customParams?.cuisine || profile.defaultCuisine || 'Indian');

    const dailyPlan: DailyMealPlan = {
      date,
      meals: planResponse.meals,
      nutrients: planResponse.nutrients,
    };

    setDailyMealPlans((prev) => {
      const updated = { ...prev, [date]: dailyPlan };
      saveDailyMealPlans(updated);
      return updated;
    });

    return dailyPlan;
  };

  const updateMealPlanForDate = (date: string, updatedMeals: RecipeItem[]) => {
    const nutrients = updatedMeals.reduce(
      (acc, meal) => ({
        calories: acc.calories + (meal.calories || 0),
        protein: acc.protein + (meal.protein || 0),
        carbs: acc.carbs + (meal.carbs || 0),
        fat: acc.fat + (meal.fat || 0),
      }),
      { calories: 0, protein: 0, carbs: 0, fat: 0 }
    );

    const updatedPlan: DailyMealPlan = {
      date,
      meals: updatedMeals,
      nutrients,
    };

    setDailyMealPlans((prev) => {
      const updated = { ...prev, [date]: updatedPlan };
      saveDailyMealPlans(updated);
      return updated;
    });
  };

  // Water Log Handlers
  const addWaterIntake = (amountMl: number, date?: string) => {
    const targetDate = date || new Date().toISOString().split('T')[0];
    setWaterLogs((prev) => {
      const current = prev[targetDate] || 0;
      const updated = { ...prev, [targetDate]: current + amountMl };
      saveWaterLogs(updated);
      return updated;
    });
  };

  const resetWaterIntake = (date?: string) => {
    const targetDate = date || new Date().toISOString().split('T')[0];
    setWaterLogs((prev) => {
      const updated = { ...prev, [targetDate]: 0 };
      saveWaterLogs(updated);
      return updated;
    });
  };

  const getTodayWaterIntake = (): number => {
    const today = new Date().toISOString().split('T')[0];
    return waterLogs[today] || 0;
  };

  return (
    <FitnessContext.Provider
      value={{
        profile,
        updateProfile,
        weightLogs,
        addWeightLog,
        deleteWeightLog,
        workoutPlans,
        activePlanId,
        activePlan,
        saveWorkoutPlan,
        deleteWorkoutPlan,
        createNewWorkoutPlan,
        setActivePlanId,
        workoutLogs,
        logWorkoutSet,
        dailyMealPlans,
        generateMealPlanForDate,
        updateMealPlanForDate,
        waterLogs,
        addWaterIntake,
        resetWaterIntake,
        getTodayWaterIntake,
      }}
    >
      {children}
    </FitnessContext.Provider>
  );
};

export const useFitness = () => {
  const context = useContext(FitnessContext);
  if (!context) {
    throw new Error('useFitness must be used within a FitnessProvider');
  }
  return context;
};
