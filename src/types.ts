export type ExerciseMode = 'reps' | 'time';

export interface Exercise {
  id: string;
  name: string;
  mode: ExerciseMode;
  sets: number;
  /** Reps per set (mode === 'reps') */
  reps: number;
  /** Seconds of work per set (mode === 'time') */
  workSec: number;
  /** Rest after each set, in seconds. 0 = no rest. */
  restSec: number;
  /** Free text, e.g. "20 kg" or "bodyweight" */
  note: string;
  /** Set at run time on exercises that come from the shared warm-up. */
  warmup?: boolean;
}

export interface Workout {
  id: string;
  name: string;
  /** Countdown before the first exercise, in seconds. 0 = start immediately. */
  prepSec: number;
  exercises: Exercise[];
  lastDoneAt?: string;
  /** Prepend the shared warm-up when this workout starts. Default true. */
  useWarmup?: boolean;
}

/** One screen in a running workout. */
export type Step =
  | { kind: 'prep'; seconds: number; next: Exercise }
  | { kind: 'work'; exercise: Exercise; set: number }
  | { kind: 'rest'; seconds: number; next: Exercise; nextSet: number };
