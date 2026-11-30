import type { CSSProperties } from 'react';

/**
 * CSS variables that let a display title size itself to its container (see `.fit` in index.css):
 * the longest word always fits on one line, and the whole title fits in a few lines.
 */
export function fitVars(text: string): CSSProperties {
  const words = text.trim().split(/\s+/);
  const longest = Math.max(4, ...words.map((w) => w.length));
  return { '--word': longest, '--len': Math.max(8, text.length) } as CSSProperties;
}
