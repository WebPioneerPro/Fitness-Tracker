import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Check, Pause, Play, SkipBack, SkipForward, X } from 'lucide-react';
import type { Step, Workout } from '../types';
import type { Session } from '../lib/workouts';
import { buildSteps, clearSession, fmtClock, fmtDuration, fmtSec, saveSession } from '../lib/workouts';
import { done as doneCue, keepAwake, tick, vibrate } from '../lib/cues';
import { fitVars } from '../lib/fit';

interface Props {
  workout: Workout;
  /** Saved progress to pick up from (after a reload). */
  resume?: Session | null;
  onFinish: () => void;
  onExit: () => void;
}

const TICKS = 30;

const stepSeconds = (s: Step): number | null =>
  s.kind === 'work' ? (s.exercise.mode === 'time' ? s.exercise.workSec : null) : s.seconds;

const FLIP_MS = 300;

/** One half of a tile: shows the top or bottom half of a full-size glyph. */
function Half({ ch, pos, className = '' }: { ch: string; pos: 'top' | 'bottom'; className?: string }) {
  return (
    <span className={`flip-half flip-${pos} ${className}`}>
      <span>{ch}</span>
    </span>
  );
}

/**
 * A split-flap tile. On change, the old digit's top half hinges down at the seam,
 * then the new digit's bottom half falls into place — like a departures board.
 */
function FlipTile({ ch }: { ch: string }) {
  const [cur, setCur] = useState(ch);
  const [prev, setPrev] = useState(ch);
  // Derive from props during render (React's recommended pattern for "previous value").
  if (ch !== cur) {
    setPrev(cur);
    setCur(ch);
  }
  const flipping = prev !== cur;

  // Settle after the animation. A timer, not animationend, so reduced-motion still settles.
  useEffect(() => {
    if (!flipping) return;
    const t = setTimeout(() => setPrev(cur), FLIP_MS);
    return () => clearTimeout(t);
  }, [flipping, cur]);

  return (
    <span className="flip-tile" aria-hidden="true">
      <Half ch={cur} pos="top" />
      <Half ch={flipping ? prev : cur} pos="bottom" />
      {flipping && (
        <>
          <Half key={`t${prev}${cur}`} ch={prev} pos="top" className="flap-top" />
          <Half key={`b${prev}${cur}`} ch={cur} pos="bottom" className="flap-bottom" />
        </>
      )}
    </span>
  );
}

function FlipBoard({ text, label }: { text: string; label: string }) {
  // Right-aligned keys so "10:00" → "9:59" keeps the seconds tiles stable.
  const chars = text.split('');
  return (
    <div className="flipboard" role="timer" aria-label={label}>
      {chars.map((ch, i) => {
        const key = chars.length - i;
        return ch === ':' ? (
          <span key={`c${key}`} className="flip-colon" aria-hidden="true">
            :
          </span>
        ) : (
          <FlipTile key={key} ch={ch} />
        );
      })}
    </div>
  );
}

export function Player({ workout: live, resume, onFinish, onExit }: Props) {
  // Snapshot so saving "last done" mid-session can't restart the run.
  const [workout] = useState(() => resume?.workout ?? live);
  const steps = useMemo(() => buildSteps(workout), [workout]);
  const [idx, setIdx] = useState(() => (resume ? Math.min(resume.idx, steps.length) : 0));
  const [endsAt, setEndsAt] = useState<number | null>(() => {
    if (resume) return resume.endsAt;
    const sec = steps[0] ? stepSeconds(steps[0]) : null;
    return sec != null ? Date.now() + sec * 1000 : null;
  });
  const [pausedLeft, setPausedLeft] = useState<number | null>(() => resume?.pausedLeft ?? null);
  const [now, setNow] = useState(() => Date.now());
  const [startedAt] = useState(() => resume?.startedAt ?? Date.now());
  const lastTick = useRef<number | null>(null);
  const finished = idx >= steps.length;
  const step = steps[idx] as Step | undefined;
  const total = step ? stepSeconds(step) : null;

  const goTo = useCallback(
    (i: number) => {
      const s = steps[i];
      const sec = s ? stepSeconds(s) : null;
      // Refresh `now` together with `endsAt`; a stale `now` made the first second read one too high
      // (e.g. 0:46 on a 45 s rest) and then flip straight down.
      const t = Date.now();
      setNow(t);
      setIdx(i);
      setPausedLeft(null);
      setEndsAt(sec != null ? t + sec * 1000 : null);
      lastTick.current = null;
    },
    [steps],
  );

  // Save progress so a reload resumes here. Cleared when the workout ends or is abandoned.
  useEffect(() => {
    if (finished) clearSession();
    else saveSession({ workout, idx, endsAt, pausedLeft, startedAt, savedAt: Date.now() });
  }, [workout, idx, endsAt, pausedLeft, startedAt, finished]);

  // Keep the screen on while the player is open.
  useEffect(() => {
    void keepAwake(true);
    const relock = () => document.visibilityState === 'visible' && void keepAwake(true);
    document.addEventListener('visibilitychange', relock);
    return () => {
      document.removeEventListener('visibilitychange', relock);
      void keepAwake(false);
    };
  }, []);

  // Clock: wake exactly when the next displayed second changes (countdown or elapsed time),
  // so every second is shown for a full second instead of jittering with a fixed poll.
  useEffect(() => {
    if (finished) return;
    const untilElapsedTick = 1000 - ((now - startedAt) % 1000);
    let delay = untilElapsedTick;
    if (endsAt != null && pausedLeft == null) {
      const untilCountdownTick = (endsAt - now) % 1000 || 1000;
      delay = Math.min(delay, untilCountdownTick);
    }
    const t = setTimeout(() => setNow(Date.now()), Math.max(16, delay + 5));
    return () => clearTimeout(t);
  }, [now, endsAt, pausedLeft, startedAt, finished]);

  const left = pausedLeft ?? (endsAt != null ? Math.max(0, endsAt - now) : null);
  const leftSec = left != null ? Math.ceil(left / 1000) : null;

  // Countdown cues + auto-advance.
  useEffect(() => {
    if (endsAt == null || pausedLeft != null || leftSec == null) return;
    if (leftSec <= 3 && leftSec > 0 && lastTick.current !== leftSec) {
      lastTick.current = leftSec;
      tick();
    }
    if (left === 0) {
      doneCue();
      goTo(idx + 1);
    }
  }, [left, leftSec, endsAt, pausedLeft, idx, goTo]);

  const reported = useRef(false);
  useEffect(() => {
    if (finished && !reported.current) {
      reported.current = true;
      vibrate([100, 60, 100, 60, 300]);
      void keepAwake(false);
      onFinish();
    }
  }, [finished, onFinish]);

  const paused = pausedLeft != null;
  const togglePause = () => {
    if (paused) {
      const t = Date.now();
      setNow(t);
      setEndsAt(t + pausedLeft);
      setPausedLeft(null);
    } else if (endsAt != null) {
      setPausedLeft(Math.max(0, endsAt - Date.now()));
    }
  };
  const addTime = (sec: number) => {
    if (paused) setPausedLeft((p) => (p ?? 0) + sec * 1000);
    else setEndsAt((e) => (e ?? Date.now()) + sec * 1000);
  };
  const exit = () => {
    if (finished || confirm('End this workout?')) {
      clearSession();
      onExit();
    }
  };

  // Keyboard: space = pause/done, arrows = skip.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (finished) return;
      if (e.key === ' ') {
        e.preventDefault();
        if (endsAt == null && pausedLeft == null) goTo(idx + 1);
        else togglePause();
      } else if (e.key === 'ArrowRight') goTo(idx + 1);
      else if (e.key === 'ArrowLeft') goTo(Math.max(0, idx - 1));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const elapsed = Math.floor((now - startedAt) / 1000);
  const workSteps = steps.filter((s) => s.kind === 'work').length;
  const workDone = steps.slice(0, idx).filter((s) => s.kind === 'work').length;
  const pad = (n: number) => String(n).padStart(2, '0');

  if (finished || !step) {
    const mainExercises = workout.exercises.filter((e) => !e.warmup).length;
    return (
      <div className="player phase-done">
        <header className="masthead">
          <span className="wordmark">FITTRACK</span>
          <span className="masthead-meta">SESSION LOGGED</span>
        </header>
        <div className="done-body">
          <span className="eyebrow">COMPLETE</span>
          <h1 className="done-title fit" style={fitVars(workout.name)}>
            {workout.name}
          </h1>
          <dl className="done-stats">
            <div>
              <dt>TIME</dt>
              <dd>{fmtDuration(elapsed)}</dd>
            </div>
            <div>
              <dt>SETS</dt>
              <dd>{workSteps}</dd>
            </div>
            <div>
              <dt>EXERCISES</dt>
              <dd>{mainExercises}</dd>
            </div>
          </dl>
        </div>
        <button
          className="start-bar"
          onClick={() => {
            clearSession();
            onExit();
          }}
        >
          <span>Back to library</span>
          <Check size={30} strokeWidth={2.8} />
        </button>
      </div>
    );
  }

  const ex = step.kind === 'work' ? step.exercise : step.next;
  const isWarm = !!ex.warmup;
  const phase = step.kind === 'work' ? (isWarm ? 'warm' : 'work') : step.kind;
  const kicker =
    step.kind === 'prep' ? 'GET READY' : step.kind === 'rest' ? 'REST' : isWarm ? 'WARM-UP' : 'WORK';
  const setLabel =
    step.kind === 'work'
      ? `SET ${step.set} OF ${step.exercise.sets}`
      : step.kind === 'rest'
        ? `NEXT: SET ${step.nextSet} OF ${step.next.sets}`
        : 'FIRST UP';
  const pct = total && left != null ? 1 - left / (total * 1000) : 0;
  const filled = Math.round(pct * TICKS);

  // What comes after this screen.
  const after = steps[idx + 1];
  const nextText = !after
    ? 'Finish'
    : after.kind === 'rest'
      ? `Rest ${fmtSec(after.seconds)} — then ${after.next === ex ? `set ${after.nextSet}` : after.next.name}`
      : after.kind === 'work'
        ? `${after.exercise.name} — set ${after.set}`
        : '';

  return (
    <div className={`player phase-${phase}`}>
      <header className="masthead">
        <button className="text-btn" onClick={exit}>
          <X size={18} strokeWidth={2.8} strokeLinecap="square" /> END
        </button>
        <span className="masthead-meta">
          SET {pad(Math.min(workDone + 1, workSteps))} / {pad(workSteps)} · {fmtClock(elapsed)}
        </span>
      </header>

      <div className="player-labels">
        <span>{kicker}</span>
        <span>{setLabel}</span>
      </div>
      <h1 className="player-name fit" style={fitVars(ex.name)}>
        {ex.name}
      </h1>
      {ex.note && <p className="player-note">{ex.note}</p>}

      <div className="player-center">
        {total != null ? (
          <button className="board-btn" onClick={togglePause} aria-label={paused ? 'Resume' : 'Pause'}>
            {/* Never show 0:00: the step advances at zero, and a one-frame 0:00 restarted the flip mid-way. */}
            <FlipBoard text={fmtClock(Math.max(1, leftSec ?? 0))} label={`${Math.max(1, leftSec ?? 0)} seconds left`} />
            {paused && <span className="paused-flag">PAUSED</span>}
          </button>
        ) : (
          step.kind === 'work' && (
            <div className="reps-block">
              <FlipBoard text={String(step.exercise.reps)} label={`${step.exercise.reps} reps`} />
              <span className="reps-label">REPS</span>
            </div>
          )
        )}
        {total != null && (
          <div className="ticks" aria-hidden="true">
            {Array.from({ length: TICKS }, (_, i) => (
              <span key={i} className={`${i < filled ? 'on' : ''} ${i % 5 === 0 ? 'major' : ''}`} />
            ))}
          </div>
        )}
      </div>

      <div className="next-row">
        <span className="eyebrow">NEXT</span>
        <span className="next-text">{nextText}</span>
        {total != null && step.kind !== 'work' && (
          <button className="box-btn" onClick={() => addTime(15)}>
            +15S
          </button>
        )}
      </div>

      <div className="controls">
        <button className="box-btn" onClick={() => goTo(Math.max(0, idx - 1))} disabled={idx === 0} aria-label="Previous">
          <SkipBack size={24} fill="currentColor" />
        </button>
        {total == null ? (
          <button className="main-btn" onClick={() => goTo(idx + 1)}>
            <Check size={26} strokeWidth={3} /> DONE
          </button>
        ) : (
          <button className="main-btn" onClick={togglePause}>
            {paused ? <Play size={22} fill="currentColor" /> : <Pause size={22} fill="currentColor" />}
            {paused ? 'RESUME' : 'PAUSE'}
          </button>
        )}
        <button className="box-btn" onClick={() => goTo(idx + 1)} aria-label="Skip">
          <SkipForward size={24} fill="currentColor" />
        </button>
      </div>
    </div>
  );
}
