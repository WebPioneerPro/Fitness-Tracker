import { ArrowRight, Flame, Play, Plus } from 'lucide-react';
import type { Workout } from '../types';
import { estimateSec, fmtAgo, pickNext, startOfWeek, weekNumber, withWarmup, workoutKind } from '../lib/workouts';
import { unlockAudio } from '../lib/cues';
import { fitVars } from '../lib/fit';

interface Props {
  workouts: Workout[];
  history: string[];
  warmup: Workout;
  onEditWarmup: () => void;
  onNew: () => void;
  onEdit: (id: string) => void;
  onStart: (id: string) => void;
}

const pad = (n: number) => String(n).padStart(2, '0');
const minutes = (w: Workout) => Math.max(1, Math.round(estimateSec(w) / 60));

export function WorkoutList({ workouts, history, warmup, onEditWarmup, onNew, onEdit, onStart }: Props) {
  const full = (w: Workout) => withWarmup(w, warmup);
  const wuCount = warmup.exercises.length;
  const weekStart = startOfWeek().getTime();
  const doneThisWeek = history.filter((t) => new Date(t).getTime() >= weekStart).length;
  const next = pickNext(workouts);
  const start = (id: string) => {
    unlockAudio();
    onStart(id);
  };

  return (
    <div className="screen screen-home">
      <header className="masthead">
        <span className="wordmark">FITTRACK</span>
        <span className="masthead-meta">
          WK {weekNumber()} · {doneThisWeek} DONE
        </span>
      </header>

      <div className="home-grid">
      <div className="home-main">
      {next ? (
        <section className="hero">
          <span className="eyebrow accent">
            UP NEXT{next.lastDoneAt ? ` — LAST DONE ${fmtAgo(next.lastDoneAt)?.toUpperCase()}` : ' — NOT DONE YET'}
          </span>
          <h1 className="hero-title fit" style={fitVars(next.name)}>
            {next.name}
          </h1>
          <div className="hero-stats">
            <span>{pad(next.exercises.length)} exercises</span>
            <span>{next.exercises.reduce((n, e) => n + e.sets, 0)} sets</span>
            <span>~{minutes(full(next))} min</span>
            {full(next) !== next && <span className="accent">+ warm-up</span>}
          </div>
          <button className="start-bar" onClick={() => start(next.id)}>
            <span>Start workout</span>
            <ArrowRight size={30} strokeWidth={2.6} strokeLinecap="square" />
          </button>
        </section>
      ) : (
        <section className="hero">
          <span className="eyebrow accent">NOTHING PLANNED YET</span>
          <h1 className="hero-title fit" style={fitVars('Build a plan')}>
            Build
            <br />a plan
          </h1>
          <p className="hero-copy">Mix rep sets and timed sets, then hit start.</p>
          <button className="start-bar" onClick={onNew}>
            <span>New workout</span>
            <Plus size={30} strokeWidth={2.6} strokeLinecap="square" />
          </button>
        </section>
      )}

      <button className={`warmup-row ${wuCount ? '' : 'empty'}`} onClick={onEditWarmup}>
        <Flame size={20} strokeWidth={2.4} />
        <span className="row-text">
          <span className="row-name">{wuCount ? 'Warm-up' : 'Set up a warm-up'}</span>
          <span className="row-meta">
            {wuCount
              ? `${wuCount} EXERCISE${wuCount === 1 ? '' : 'S'} · ADDED TO EVERY WORKOUT`
              : 'BUILD IT ONCE — IT RUNS BEFORE EVERY WORKOUT'}
          </span>
        </span>
        <span className="row-figure">{wuCount ? `${minutes(warmup)}′` : <Plus size={20} strokeWidth={2.8} />}</span>
      </button>
      </div>

      {workouts.length > 0 && (
        <div className="home-side">
          <div className="rule-head">
            <h2>LIBRARY</h2>
            <button className="text-btn" onClick={onNew}>
              <Plus size={16} strokeWidth={2.8} strokeLinecap="square" /> NEW
            </button>
          </div>
          <ul className="ruled-list">
            {workouts.map((w, i) => {
              const playable = w.exercises.some((e) => e.sets > 0);
              return (
                <li key={w.id} className="ruled-row">
                  <button className="ruled-main" onClick={() => onEdit(w.id)} aria-label={`Edit ${w.name}`}>
                    <span className="row-index">{pad(i + 1)}</span>
                    <span className="row-text">
                      <span className="row-name">{w.name || 'Untitled'}</span>
                      <span className="row-meta">
                        {workoutKind(w)} · {w.exercises.length} EXERCISE{w.exercises.length === 1 ? '' : 'S'}
                      </span>
                    </span>
                    <span className="row-figure">{minutes(full(w))}′</span>
                  </button>
                  <button
                    className="row-play"
                    disabled={!playable}
                    onClick={() => start(w.id)}
                    aria-label={`Start ${w.name}`}
                  >
                    <Play size={18} fill="currentColor" />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
      </div>
    </div>
  );
}
