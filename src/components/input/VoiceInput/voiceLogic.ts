/**
 * The rules of voice input, with no screen and no microphone: what state it is in, how spoken words join what is
 * already written, and how a failure is said in words a person can act on.
 *
 * Press once to record, press again to have it written down. The words go into the field; nothing is sent and no
 * audio is attached (the owner, 2026-12-09: "it should not deliver the voice memo").
 */

/**
 * - `idle`: nothing happening; the mic is ready.
 * - `starting`: asking for the microphone.
 * - `recording`: listening; the red dot, the clock and the level show.
 * - `writing`: the recording is being turned into text by the app's `transcribe`.
 * - `error`: something failed; `error` says what. If the words could not be written down, the recording is kept, so
 *   pressing again tries the writing again instead of losing what was said.
 */
export type VoiceState = 'idle' | 'starting' | 'recording' | 'writing' | 'error';

/** Join spoken words onto what is already in the field: one space between, none doubled, the field's text kept. */
export function appendSpoken(current: string, spoken: string): string {
  const said = (spoken ?? '').trim();
  if (!said) return current ?? '';
  const before = current ?? '';
  if (!before.trim()) return said;
  return /\s$/.test(before) ? before + said : `${before} ${said}`;
}

/**
 * A failure in words. The microphone's own errors arrive as `NotAllowedError: Permission denied` and the like; the
 * app's `transcribe` may throw anything. A message it does not know is passed through, never swallowed.
 */
export function voiceErrorWords(raw: unknown): string {
  const text =
    typeof raw === 'string'
      ? raw
      : raw && typeof raw === 'object'
        ? `${(raw as { name?: string }).name ?? ''}: ${(raw as { message?: string }).message ?? ''}`
        : String(raw ?? '');
  if (/NotAllowedError|Permission denied|denied|SecurityError/i.test(text))
    return 'The microphone was refused. Allow it for this app in the system settings, then try again.';
  if (/NotFoundError|no microphone|Requested device not found|OverconstrainedError/i.test(text))
    return 'No microphone was found. Plug one in or choose another, then try again.';
  if (/NotReadableError|could not start|in use/i.test(text))
    return 'The microphone is busy in another app. Close it there, then try again.';
  if (/MediaRecorder|not a browser|secure context/i.test(text)) return 'This app cannot record sound here.';
  if (/track ended/i.test(text)) return 'The microphone stopped while recording.';
  if (/no audio|empty|nothing recorded/i.test(text)) return 'Nothing was heard. Try again a little closer.';
  const trimmed = text
    .replace(/^Error:\s*/, '')
    .replace(/^:\s*/, '')
    .trim();
  return trimmed ? `Could not write it down: ${trimmed}` : 'Could not write it down. Try again.';
}

/** The words a screen reader hears for the button in each state. */
export function voiceButtonLabel(state: VoiceState, canRetry: boolean): string {
  switch (state) {
    case 'starting':
      return 'Starting the microphone';
    case 'recording':
      return 'Stop and write it down';
    case 'writing':
      return 'Writing it down';
    case 'error':
      return canRetry ? 'Try writing it down again' : 'Talk instead of typing';
    default:
      return 'Talk instead of typing';
  }
}

/**
 * A level from the microphone's samples (bytes around 128, as an AnalyserNode gives them), as 0..1 on a curve a
 * speaking voice fills: quiet room near 0, a normal voice around the middle, shouting near the top.
 */
export function levelFromSamples(samples: ArrayLike<number>): number {
  const n = samples?.length ?? 0;
  if (!n) return 0;
  let sum = 0;
  for (let i = 0; i < n; i++) {
    const v = ((samples[i] ?? 128) - 128) / 128;
    sum += v * v;
  }
  const rms = Math.sqrt(sum / n);
  if (!Number.isFinite(rms) || rms <= 0) return 0;
  const db = 20 * Math.log10(rms); // -inf..0
  return Math.max(0, Math.min(1, (db + 50) / 44)); // -50 dB → 0, -6 dB → 1
}
