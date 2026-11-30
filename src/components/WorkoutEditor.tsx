import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowUp, Play, Plus, Trash2 } from 'lucide-react';
import type { Exercise, Workout } from '../types';
import { estimateSec, fmtSec, newExercise, newWorkout } from '../lib/workouts';
import { unlockAudio } from '../lib/cues';
import { Stepper } from './Stepper';
import { AutoText } from './AutoText';
import { fitVars } from '../lib/fit';

interface Props {
  initial?: Workout;
  /** Editing the shared warm-up rather than a workout. */
  isWarmup?: boolean;
  /** A warm-up exists, so offer the include switch. */
  hasWarmup?: boolean;
  onSave: (w: Workout, start: boolean) => void;
  onDelete?: () => void;
  onCancel: () => void;
}

const pad = (n: number) => String(n).padStart(2, '0');
const summary = (e: Exercise) => `${e.sets} × ${e.mode === 'time' ? fmtSec(e.workSec) : e.reps}`;

export function WorkoutEditor({ initial, isWarmup, hasWarmup, onSave, onDelete, onCancel }: Props) {
  const [w, setW] = useState<Workout>(() => {
    const base = initial ?? newWorkout();
    return base.exercises.length ? base : { ...base, exercises: [newExercise()] };
  });
  // Fresh workouts open their first exercise; existing ones start collapsed.
  const [openId, setOpenId] = useState<string | null>(() => (initial?.exercises.length ? null : w.exercises[0]?.id ?? null));
  const [tried, setTried] = useState(false);
  const focusId = useRef<string | null>(null);

  // Scroll to and focus a freshly added exercise once it has rendered.
  useEffect(() => {
    if (!focusId.current) return;
    const el = document.getElementById(`ex-${focusId.current}`);
    focusId.current = null;
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    el?.querySelector<HTMLInputElement>('.ex-name')?.focus({ preventScroll: true });
  }, [w.exercises.length]);

  const setEx = (id: string, patch: Partial<Exercise>) =>
    setW((cur) => ({ ...cur, exercises: cur.exercises.map((e) => (e.id === id ? { ...e, ...patch } : e)) }));

  const move = (i: number, dir: -1 | 1) =>
    setW((cur) => {
      const list = [...cur.exercises];
      const j = i + dir;
      if (j < 0 || j >= list.length) return cur;
      [list[i], list[j]] = [list[j], list[i]];
      return { ...cur, exercises: list };
    });

  const removeEx = (id: string) => setW((cur) => ({ ...cur, exercises: cur.exercises.filter((e) => e.id !== id) }));

  const addEx = () => {
    // New exercise copies the previous one's setup — usually what you want.
    const last = w.exercises[w.exercises.length - 1];
    const ex = last ? { ...last, id: newExercise().id, name: '', note: '' } : newExercise();
    focusId.current = ex.id;
    setOpenId(ex.id);
    setW((cur) => ({ ...cur, exercises: [...cur.exercises, ex] }));
  };

  const invalidEx = w.exercises.find((e) => !e.name.trim());
  const valid = (isWarmup || w.name.trim() !== '') && w.exercises.length > 0 && !invalidEx;

  const save = (start: boolean) => {
    setTried(true);
    if (!valid) {
      if (invalidEx) setOpenId(invalidEx.id);
      return;
    }
    if (start) unlockAudio();
    onSave(
      {
        ...w,
        name: w.name.trim(),
        exercises: w.exercises.map((e) => ({ ...e, name: e.name.trim(), note: e.note.trim() })),
      },
      start,
    );
  };

  return (
    <div className="screen screen-editor">
      <header className="masthead">
        <button className="text-btn" onClick={onCancel}>
          <ArrowLeft size={18} strokeWidth={2.8} strokeLinecap="square" /> LIBRARY
        </button>
        <span className="masthead-meta">~{Math.max(1, Math.round(estimateSec(w) / 60))} MIN</span>
      </header>

      {isWarmup ? (
        <div className="name-field">
          <span className="eyebrow accent">RUNS BEFORE EVERY WORKOUT</span>
          <h1 className="name-input">WARM-UP</h1>
        </div>
      ) : (
      <label className="name-field">
        <span className="eyebrow">WORKOUT NAME</span>
        <AutoText
          className={`name-input fit ${tried && !w.name.trim() ? 'invalid' : ''}`}
          style={fitVars(w.name || 'PUSH DAY')}
          placeholder="PUSH DAY"
          aria-label="Workout name"
          value={w.name}
          autoFocus={!initial}
          onChange={(name) => setW({ ...w, name })}
        />
      </label>
      )}

      {!isWarmup && hasWarmup && (
        <label className="prep-row switch-row">
          <span className="eyebrow">INCLUDE WARM-UP</span>
          <input
            type="checkbox"
            className="switch"
            checked={w.useWarmup !== false}
            onChange={(e) => setW({ ...w, useWarmup: e.target.checked })}
          />
        </label>
      )}

      {!isWarmup && (
      <div className="prep-row">
        <span className="eyebrow">GET READY COUNTDOWN</span>
        <div className="prep-ctrl">
          <button aria-label="Shorter countdown" onClick={() => setW({ ...w, prepSec: Math.max(0, w.prepSec - 5) })}>
            −
          </button>
          <span>{w.prepSec ? `${w.prepSec}S` : 'OFF'}</span>
          <button aria-label="Longer countdown" onClick={() => setW({ ...w, prepSec: Math.min(60, w.prepSec + 5) })}>
            +
          </button>
        </div>
      </div>
      )}

      <ol className="ex-list">
        {w.exercises.map((ex, i) => {
          const open = openId === ex.id;
          const bad = tried && !ex.name.trim();
          if (!open)
            return (
              <li key={ex.id} id={`ex-${ex.id}`}>
                <button className={`ex-row ${bad ? 'invalid' : ''}`} onClick={() => setOpenId(ex.id)}>
                  <span className="row-index">{pad(i + 1)}</span>
                  <span className="row-name">
                    {ex.name || <em>Unnamed exercise</em>}
                    {ex.mode === 'time' && <span className="tag">TIMER</span>}
                  </span>
                  <span className="row-figure">{summary(ex)}</span>
                </button>
              </li>
            );

          return (
            <li key={ex.id} id={`ex-${ex.id}`} className="ex-open">
              <div className="ex-head">
                <span className="row-index accent">{pad(i + 1)}</span>
                <AutoText
                  className={`ex-name ${bad ? 'invalid' : ''}`}
                  placeholder="Exercise name"
                  aria-label="Exercise name"
                  value={ex.name}
                  onChange={(name) => setEx(ex.id, { name })}
                />
              </div>

              <div className="toggle" role="radiogroup" aria-label="Exercise type">
                <button role="radio" aria-checked={ex.mode === 'reps'} onClick={() => setEx(ex.id, { mode: 'reps' })}>
                  REPS
                </button>
                <button role="radio" aria-checked={ex.mode === 'time'} onClick={() => setEx(ex.id, { mode: 'time' })}>
                  TIMER
                </button>
              </div>

              <div className="cells">
                <Stepper label="SETS" value={ex.sets} min={1} max={50} onChange={(sets) => setEx(ex.id, { sets })} />
                {ex.mode === 'reps' ? (
                  <Stepper label="REPS" value={ex.reps} min={1} max={500} onChange={(reps) => setEx(ex.id, { reps })} />
                ) : (
                  <Stepper
                    label="WORK"
                    value={ex.workSec}
                    step={5}
                    min={5}
                    max={3600}
                    seconds
                    onChange={(workSec) => setEx(ex.id, { workSec })}
                  />
                )}
                <Stepper
                  label="REST"
                  value={ex.restSec}
                  step={15}
                  max={600}
                  seconds
                  highlight
                  onChange={(restSec) => setEx(ex.id, { restSec })}
                />
              </div>

              <AutoText
                className="ex-note"
                placeholder="Note — weight, tempo, cue…"
                aria-label="Note"
                value={ex.note}
                onChange={(note) => setEx(ex.id, { note })}
              />

              <div className="ex-tools">
                <button className="text-btn" disabled={i === 0} onClick={() => move(i, -1)}>
                  <ArrowUp size={15} strokeWidth={2.6} /> UP
                </button>
                <button className="text-btn" disabled={i === w.exercises.length - 1} onClick={() => move(i, 1)}>
                  <ArrowDown size={15} strokeWidth={2.6} /> DOWN
                </button>
                <button className="text-btn danger" onClick={() => removeEx(ex.id)}>
                  <Trash2 size={15} strokeWidth={2.4} /> REMOVE
                </button>
                <button className="text-btn done-btn" onClick={() => setOpenId(null)}>
                  DONE
                </button>
              </div>
            </li>
          );
        })}
      </ol>

      <button className="add-row" onClick={addEx}>
        <Plus size={16} strokeWidth={2.8} strokeLinecap="square" /> ADD EXERCISE
      </button>

      {onDelete && (
        <button
          className="text-btn danger delete-workout"
          onClick={() => {
            if (confirm(isWarmup ? 'Clear the warm-up?' : `Delete "${w.name || 'this workout'}"?`)) onDelete();
          }}
        >
          <Trash2 size={15} strokeWidth={2.4} /> {isWarmup ? 'CLEAR WARM-UP' : 'DELETE WORKOUT'}
        </button>
      )}

      <footer className="savebar">
        {tried && !valid && (
          <p className="save-error">{isWarmup ? 'Name every exercise.' : 'Name the workout and every exercise.'}</p>
        )}
        <div className="savebar-btns">
          {isWarmup ? (
            <button className="save-btn save-start" onClick={() => save(false)}>
              SAVE WARM-UP
            </button>
          ) : (
            <>
              <button className="save-btn" onClick={() => save(false)}>
                SAVE
              </button>
              <button className="save-btn save-start" onClick={() => save(true)}>
                <Play size={18} fill="currentColor" /> SAVE &amp; START
              </button>
            </>
          )}
        </div>
      </footer>
    </div>
  );
}
