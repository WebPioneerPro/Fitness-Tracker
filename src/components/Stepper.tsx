import { useState } from 'react';
import { fmtSec } from '../lib/workouts';

interface Props {
  label: string;
  value: number;
  onChange: (v: number) => void;
  step?: number;
  min?: number;
  max?: number;
  /** Value is seconds: shown as m:ss, typed as plain seconds. */
  seconds?: boolean;
  highlight?: boolean;
}

/** One cell of the ruled number grid: label, giant numeral (tap to type), − / + below. */
export function Stepper({ label, value, onChange, step = 1, min = 0, max = 9999, seconds, highlight }: Props) {
  const clamp = (v: number) => Math.min(max, Math.max(min, Math.round(v)));
  // Text being typed; clamped only on blur so "10" isn't forced up to the minimum after "1".
  const [draft, setDraft] = useState<string | null>(null);
  const commit = () => {
    if (draft !== null) onChange(draft === '' || !Number.isFinite(Number(draft)) ? min : clamp(Number(draft)));
    setDraft(null);
  };
  const shown = draft ?? (seconds ? fmtSec(value) : String(value));

  return (
    <div className={`cell ${highlight ? 'cell-hi' : ''}`}>
      <span className="cell-label">
        {label}
        {seconds && draft !== null && <small> (SEC)</small>}
      </span>
      <input
        className="cell-value"
        type="text"
        inputMode="numeric"
        pattern="[0-9]*"
        value={shown}
        aria-label={seconds ? `${label} in seconds` : label}
        onFocus={(e) => {
          setDraft(String(value));
          requestAnimationFrame(() => e.target.select());
        }}
        onChange={(e) => setDraft(e.target.value.replace(/\D/g, ''))}
        onBlur={commit}
        onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()}
      />
      <div className="cell-btns">
        <button type="button" aria-label={`Less ${label}`} onClick={() => onChange(clamp(value - step))}>
          −
        </button>
        <button type="button" aria-label={`More ${label}`} onClick={() => onChange(clamp(value + step))}>
          +
        </button>
      </div>
    </div>
  );
}
