/**
 * Made things: what an agent hands back (an icon, a try, a clip, a file), shown as a message with a picture
 * ("reply to anything", the owner, 2026-12-09: "The less text here, the better. Absolutely everything should be
 * visual."). No Use button on the tile: Use is on its right-click, and only where the app has a place for it.
 */
import type { Reaction } from '@/components/conversation/EmojiReactions/reactionsLogic';
import type { ChatRef } from './refsLogic';

/** A thing an agent made. */
export interface ChatMade {
  id: string;
  /** In the app's words: `icon`, `try`, `clip`, `file`. */
  kind: string;
  /** Its name, under its picture. */
  label: string;
  /** Its picture (a data: or file URL). */
  preview?: string;
  /** A quiet line (a clip's length, "a try, not committed"). */
  detail?: string;
  /** When it was made, ms since the epoch (the Files tab sorts by it). */
  at?: number;
  /** The reactions given to it, as to any message. */
  reactions?: Reaction[];
  /** Used: it went to its place (shown with a check). */
  used?: boolean;
  /** The thing itself, for the app (the SVG, the file's text, the clip's times). */
  payload?: unknown;
  /** The references it was made from. */
  from?: ChatRef[];
}

/** A made thing as a reference: Reply on it makes it what the next message is about (how iterating works). */
export function madeRef(made: ChatMade): ChatRef {
  return {
    subject: `made:${made.id}`,
    kind: made.kind,
    label: made.label,
    detail: made.detail,
    preview: made.preview,
    data: made.payload,
  };
}

/** The Files tab's order: newest first; those with no time keep theirs, after the rest. */
export function newestFirst<T extends { at?: number }>(made: readonly T[]): T[] {
  return made
    .map((m, i) => ({ m, i }))
    .sort((a, b) => (b.m.at ?? -Infinity) - (a.m.at ?? -Infinity) || a.i - b.i)
    .map((x) => x.m);
}

/** How long ago, as the Files tab says it: just now, 2 min, 3 h, 2 d. */
export function madeAgo(at: number | undefined, now: number): string {
  if (at == null || !Number.isFinite(at)) return '';
  const s = Math.max(0, (now - at) / 1000);
  if (s < 60) return 'just now';
  if (s < 3600) return `${Math.floor(s / 60)} min`;
  if (s < 86400) return `${Math.floor(s / 3600)} h`;
  return `${Math.floor(s / 86400)} d`;
}
