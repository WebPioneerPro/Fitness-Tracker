import { useEffect, useState } from 'react';
import type { Workout } from './types';
import {
  WARMUP_ID,
  loadHistory,
  loadSession,
  loadWarmup,
  loadWorkouts,
  saveHistory,
  saveWarmup,
  saveWorkouts,
  withWarmup,
} from './lib/workouts';
import { WorkoutList } from './components/WorkoutList';
import { WorkoutEditor } from './components/WorkoutEditor';
import { Player } from './components/Player';

type View = { name: 'list' } | { name: 'edit'; id: string | null } | { name: 'play'; id: string };

export default function App() {
  const [workouts, setWorkouts] = useState<Workout[]>(loadWorkouts);
  const [history, setHistory] = useState<string[]>(loadHistory);
  const [warmup, setWarmup] = useState<Workout>(loadWarmup);
  // A workout interrupted by a reload or app kill picks up where it left off.
  const [resume, setResume] = useState(loadSession);
  const [view, setView] = useState<View>(() =>
    resume ? { name: 'play', id: resume.workout.id } : { name: 'list' },
  );

  useEffect(() => saveWorkouts(workouts), [workouts]);
  useEffect(() => saveHistory(history), [history]);
  useEffect(() => saveWarmup(warmup), [warmup]);

  const upsert = (w: Workout) =>
    setWorkouts((all) => (all.some((x) => x.id === w.id) ? all.map((x) => (x.id === w.id ? w : x)) : [...all, w]));

  const remove = (id: string) => setWorkouts((all) => all.filter((x) => x.id !== id));

  const markDone = (id: string) => {
    const now = new Date().toISOString();
    setWorkouts((all) => all.map((x) => (x.id === id ? { ...x, lastDoneAt: now } : x)));
    setHistory((h) => [...h, now]);
  };

  if (view.name === 'edit' && view.id === WARMUP_ID) {
    return (
      <WorkoutEditor
        key={WARMUP_ID}
        initial={warmup}
        isWarmup
        onSave={(w) => {
          setWarmup({ ...w, name: 'Warm-up', prepSec: 0 });
          setView({ name: 'list' });
        }}
        onDelete={
          warmup.exercises.length
            ? () => {
                setWarmup({ ...warmup, exercises: [] });
                setView({ name: 'list' });
              }
            : undefined
        }
        onCancel={() => setView({ name: 'list' })}
      />
    );
  }

  if (view.name === 'edit') {
    const existing = view.id ? workouts.find((w) => w.id === view.id) : undefined;
    return (
      <WorkoutEditor
        initial={existing}
        hasWarmup={warmup.exercises.length > 0}
        onSave={(w, start) => {
          upsert(w);
          if (start) setResume(null);
          setView(start ? { name: 'play', id: w.id } : { name: 'list' });
        }}
        onDelete={
          existing
            ? () => {
                remove(existing.id);
                setView({ name: 'list' });
              }
            : undefined
        }
        onCancel={() => setView({ name: 'list' })}
      />
    );
  }

  if (view.name === 'play') {
    const saved = resume?.workout.id === view.id ? resume : null;
    const w = workouts.find((x) => x.id === view.id);
    // A resumed session runs from its own snapshot, even if the workout was edited or deleted since.
    const run = saved?.workout ?? (w ? withWarmup(w, warmup) : null);
    if (run)
      return (
        <Player
          workout={run}
          resume={saved}
          onFinish={() => markDone(run.id)}
          onExit={() => {
            setResume(null);
            setView({ name: 'list' });
          }}
        />
      );
  }

  return (
    <WorkoutList
      workouts={workouts}
      history={history}
      warmup={warmup}
      onEditWarmup={() => setView({ name: 'edit', id: WARMUP_ID })}
      onNew={() => setView({ name: 'edit', id: null })}
      onEdit={(id) => setView({ name: 'edit', id })}
      onStart={(id) => {
        setResume(null);
        setView({ name: 'play', id });
      }}
    />
  );
}
