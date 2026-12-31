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
  /** It has announced itself as a host of this Space ("Announce as host"): it means to stay online and serve. */
  host?: boolean;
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

/** One line of the device list (`SpreadList`). */
export interface SpreadRow {
  key8: string;
  name: string;
  me: boolean;
  online: boolean;
  host: boolean;
  /** null: it holds all of it (hosting); 0 to 100: how far it has got. */
  pct: number | null;
}

/**
 * The devices in the order to show them: the most reliable place to get the file first (the owner, 2026-12-07: "shown
 * in order of who is the most reliable host ... my phone's almost never going to be online ... it should be at the
 * bottom of the list"). Devices holding all of it before those still receiving it; among the holders, announced
 * hosts before the rest, then online before offline, then by name. An announced host that is offline stays with the
 * hosts (its grey crown says something is wrong with the connection, theirs or this device's).
 */
export function orderSpread(spread: Spread | null | undefined): SpreadRow[] {
  if (!spread) return [];
  const rank = (d: SpreadDevice) => (d.host ? 0 : 2) + (d.online || d.me ? 0 : 1);
  const holders = [...spread.holders]
    .sort((a, b) => rank(a) - rank(b) || a.name.localeCompare(b.name))
    .map((d) => ({ key8: d.key8, name: d.name, me: !!d.me, online: !!(d.online || d.me), host: !!d.host, pct: null }));
  const held = new Set(holders.map((h) => h.key8));
  const going = (spread.sending ?? [])
    .filter((s) => !held.has(s.key8))
    .sort((a, b) => b.fraction - a.fraction)
    .map((s) => ({
      key8: s.key8,
      name: s.name,
      me: false,
      online: s.online ?? true,
      host: !!s.host,
      pct: Math.min(99, Math.floor(s.fraction * 100)),
    }));
  return [...holders, ...going];
}

/** The list's first line: "On 4 other devices", or "Not on another device yet". */
export function spreadHeading(spread: Spread | null | undefined): string {
  const n = (spread?.holders ?? []).filter((h) => !h.me).length;
  return n ? `On ${n} other device${n === 1 ? '' : 's'}` : 'Not on another device yet';
}
