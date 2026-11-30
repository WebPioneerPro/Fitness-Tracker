import type { Exercise, Step, Workout } from '../types';

const KEY = 'fittrack_v2_workouts';

export const uid = () =>
  typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : Math.random().toString(36).slice(2) + Date.now().toString(36);

export function loadWorkouts(): Workout[] {
  try {
    const raw = localStorage.getItem(KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveWorkouts(workouts: Workout[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(workouts));
  } catch {
    // Storage full or blocked — nothing sensible to do offline.
  }
}

const HISTORY_KEY = 'fittrack_v2_history';
const WARMUP_KEY = 'fittrack_v2_warmup';
export const WARMUP_ID = 'warmup';

/** The one shared warm-up routine, stored as a Workout with a fixed id. */
export function loadWarmup(): Workout {
  try {
    const parsed = JSON.parse(localStorage.getItem(WARMUP_KEY) ?? 'null');
    if (parsed && Array.isArray(parsed.exercises)) return { ...parsed, id: WARMUP_ID, name: 'Warm-up', prepSec: 0 };
  } catch {
    /* fall through */
  }
  return { id: WARMUP_ID, name: 'Warm-up', prepSec: 0, exercises: [] };
}

export function saveWarmup(w: Workout) {
  try {
    localStorage.setItem(WARMUP_KEY, JSON.stringify(w));
  } catch {
    /* ignore */
  }
}

/** A workout in progress, saved so a reload or app switch can pick up where it left off. */
export interface Session {
  /** Snapshot of the workout as it runs (warm-up included). */
  workout: Workout;
  idx: number;
  endsAt: number | null;
  pausedLeft: number | null;
  startedAt: number;
  savedAt: number;
}

const SESSION_KEY = 'fittrack_v2_session';
/** Older sessions than this are treated as abandoned. */
const SESSION_MAX_AGE = 6 * 60 * 60 * 1000;

export function loadSession(): Session | null {
  try {
    const s = JSON.parse(localStorage.getItem(SESSION_KEY) ?? 'null') as Session | null;
    if (!s || !s.workout || !Array.isArray(s.workout.exercises) || typeof s.idx !== 'number') return null;
    if (Date.now() - s.savedAt > SESSION_MAX_AGE) {
      clearSession();
      return null;
    }
    return s;
  } catch {
    return null;
  }
}

export function saveSession(s: Session) {
  try {
    localStorage.setItem(SESSION_KEY, JSON.stringify(s));
  } catch {
    /* ignore */
  }
}

export function clearSession() {
  try {
    localStorage.removeItem(SESSION_KEY);
  } catch {
    /* ignore */
  }
}

/** The workout as it will actually run: shared warm-up first, unless switched off. */
export function withWarmup(w: Workout, warmup: Workout): Workout {
  const wu = warmup.exercises.filter((e) => e.sets > 0);
  if (w.useWarmup === false || !wu.length) return w;
  return { ...w, exercises: [...wu.map((e) => ({ ...e, warmup: true })), ...w.exercises] };
}

/** ISO timestamps of completed sessions. */
export function loadHistory(): string[] {
  try {
    const parsed = JSON.parse(localStorage.getItem(HISTORY_KEY) ?? '[]');
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveHistory(history: string[]) {
  try {
    // Keep it bounded; we only ever look at recent weeks.
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(-500)));
  } catch {
    /* ignore */
  }
}

/** Monday 00:00 of the current week, local time. */
export function startOfWeek(d = new Date()): Date {
  const s = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  s.setDate(s.getDate() - ((s.getDay() + 6) % 7));
  return s;
}

/** ISO-8601 week number. */
export function weekNumber(d = new Date()): number {
  const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  t.setUTCDate(t.getUTCDate() + 4 - (t.getUTCDay() || 7));
  const yearStart = new Date(Date.UTC(t.getUTCFullYear(), 0, 1));
  return Math.ceil(((t.getTime() - yearStart.getTime()) / 86_400_000 + 1) / 7);
}

/** Workout to suggest next: never-done first, then the one done longest ago. */
export function pickNext(workouts: Workout[]): Workout | undefined {
  const playable = workouts.filter((w) => w.exercises.some((e) => e.sets > 0));
  return [...playable].sort((a, b) => (a.lastDoneAt ?? '').localeCompare(b.lastDoneAt ?? ''))[0];
}

export function workoutKind(w: Workout): 'REPS' | 'TIMER' | 'MIXED' {
  const modes = new Set(w.exercises.map((e) => e.mode));
  return modes.size > 1 ? 'MIXED' : modes.has('time') ? 'TIMER' : 'REPS';
}

export function fmtSec(sec: number): string {
  return sec >= 60 ? fmtClock(sec) : `0:${String(sec).padStart(2, '0')}`;
}

export const newExercise = (): Exercise => ({
  id: uid(),
  name: '',
  mode: 'reps',
  sets: 3,
  reps: 10,
  workSec: 30,
  restSec: 60,
  note: '',
});

export const newWorkout = (): Workout => ({
  id: uid(),
  name: '',
  prepSec: 5,
  exercises: [newExercise()],
});

/** Flatten a workout into the ordered list of screens the player walks through. */
export function buildSteps(w: Workout): Step[] {
  const list = w.exercises.filter((e) => e.sets > 0);
  const steps: Step[] = [];
  if (list.length && w.prepSec > 0) steps.push({ kind: 'prep', seconds: w.prepSec, next: list[0] });

  list.forEach((ex, i) => {
    for (let s = 1; s <= ex.sets; s++) {
      steps.push({ kind: 'work', exercise: ex, set: s });
      const isLastSet = s === ex.sets;
      const nextEx = isLastSet ? list[i + 1] : ex;
      if (nextEx && ex.restSec > 0) {
        steps.push({ kind: 'rest', seconds: ex.restSec, next: nextEx, nextSet: isLastSet ? 1 : s + 1 });
      }
    }
  });
  return steps;
}

/** Rough duration estimate. Reps are counted at ~3 s each. */
export function estimateSec(w: Workout): number {
  return buildSteps(w).reduce((t, s) => {
    if (s.kind === 'work') return t + (s.exercise.mode === 'time' ? s.exercise.workSec : s.exercise.reps * 3);
    return t + s.seconds;
  }, 0);
}

export function fmtClock(sec: number): string {
  const s = Math.max(0, Math.ceil(sec));
  const m = Math.floor(s / 60);
  return `${m}:${String(s % 60).padStart(2, '0')}`;
}

export function fmtDuration(sec: number): string {
  const m = Math.round(sec / 60);
  if (m < 1) return '<1 min';
  if (m < 60) return `${m} min`;
  return `${Math.floor(m / 60)} h ${m % 60} min`;
}

export function fmtAgo(iso?: string): string | null {
  if (!iso) return null;
  const days = Math.floor((Date.now() - new Date(iso).getTime()) / 86_400_000);
  if (days <= 0) return 'Today';
  if (days === 1) return 'Yesterday';
  if (days < 7) return `${days} days ago`;
  return new Date(iso).toLocaleDateString(undefined, { day: 'numeric', month: 'short' });
}
