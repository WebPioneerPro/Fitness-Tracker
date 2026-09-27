import type { Exercise, ApiQueryParams } from '../types/exercise';
import { CURATED_EXERCISES } from '../data/exercises';

export const MOCK_EXERCISES: Exercise[] = CURATED_EXERCISES;

export const MOCK_BODY_PARTS = [
  'Abs',
  'Arms',
  'Back',
  'Cardio',
  'Chest',
  'Legs',
  'Shoulders'
];

export const MOCK_EQUIPMENT_LIST = [
  'Dumbbell',
  'Bodyweight',
  'Machine'
];

export async function fetchExercises(params?: ApiQueryParams): Promise<Exercise[]> {
  let results = [...CURATED_EXERCISES];

  if (!params) {
    return results;
  }

  if (params.bodyPart) {
    const bp = params.bodyPart.toLowerCase();
    results = results.filter((ex) => ex.bodyPart.toLowerCase() === bp);
  }

  if (params.target) {
    const tgt = params.target.toLowerCase();
    results = results.filter((ex) => ex.target.toLowerCase().includes(tgt));
  }

  if (params.equipment) {
    const eq = params.equipment.toLowerCase();
    results = results.filter((ex) => ex.equipment.toLowerCase().includes(eq));
  }

  if (params.search) {
    const q = params.search.toLowerCase();
    results = results.filter(
      (ex) =>
        ex.name.toLowerCase().includes(q) ||
        ex.bodyPart.toLowerCase().includes(q) ||
        ex.target.toLowerCase().includes(q) ||
        ex.equipment.toLowerCase().includes(q) ||
        (ex.categoryType && ex.categoryType.toLowerCase().includes(q)) ||
        ex.secondaryMuscles.some((m) => m.toLowerCase().includes(q))
    );
  }

  const offset = params.offset || 0;
  const limit = params.limit !== undefined ? params.limit : results.length;

  return results.slice(offset, offset + limit);
}

export async function fetchExerciseById(id: string): Promise<Exercise | null> {
  const match = CURATED_EXERCISES.find((ex) => ex.id === id);
  return match || null;
}

export async function fetchBodyPartList(): Promise<string[]> {
  return MOCK_BODY_PARTS;
}

export async function fetchEquipmentList(): Promise<string[]> {
  return MOCK_EQUIPMENT_LIST;
}
