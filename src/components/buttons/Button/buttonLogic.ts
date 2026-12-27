/** Width of a Button's progress fill: `progress` (0–1) as a CSS percentage, clamped. Not a number counts as 0. */
export function progressWidth(progress: number): `${number}%` {
  const p = Number.isFinite(progress) ? Math.min(1, Math.max(0, progress)) : 0;
  return `${p * 100}%`;
}
