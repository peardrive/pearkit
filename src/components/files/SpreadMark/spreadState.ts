/**
 * Where a file has got to on the network, as one mark: is it still going out, has another device got all of it, how
 * many have. The owner, 2026-12-05: "When I'm posting I want to know that my Linux machine received the file and is sharing
 * it back out ... a little circle pie ... it should show the upload and then switch to the check when it's been sent to
 * someone in full and there's another provider ... a little number to the right of it showing how many if it's more
 * than one".
 */
export interface SpreadDevice {
  /** A short, stable id (the first 8 of its key). */
  key8: string;
  name: string;
  /** This device. */
  me?: boolean;
  online?: boolean;
}
export interface SpreadSending extends SpreadDevice {
  bytes?: number;
  /** 0 to 1. */
  fraction: number;
}
export interface Spread {
  size?: number | null;
  /** Devices that hold all of it, this one included (with `me`). */
  holders: SpreadDevice[];
  /** Devices this one is sending it to that do not hold all of it yet. */
  sending?: SpreadSending[];
}

export type SpreadView =
  | { kind: 'none' }
  /** Going out and nobody else holds it yet: the pie, filled as far as the furthest device has got. */
  | { kind: 'sending'; fraction: number; count: 0 }
  /** At least one other device holds all of it: the tick, with how many when more than one. */
  | { kind: 'held'; count: number; sending: boolean };

export function describeSpread(spread: Spread | null | undefined): SpreadView {
  if (!spread) return { kind: 'none' };
  const others = spread.holders.filter((h) => !h.me).length;
  const going = (spread.sending ?? []).filter((s) => s.fraction < 1);
  if (others > 0) return { kind: 'held', count: others, sending: going.length > 0 };
  if (going.length) return { kind: 'sending', fraction: Math.max(...going.map((s) => s.fraction)), count: 0 };
  return { kind: 'none' };
}
