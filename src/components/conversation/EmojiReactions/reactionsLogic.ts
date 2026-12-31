/**
 * The rules of emoji reactions, with no screen (tested without React Native). The model is PearDrive's one reaction
 * tool (`react.js`, 0.6.240): one row of what people gave, one button to add one, one box of emoji, the same in every
 * place a person can react (the owner, 2026-12-04 and 2026-12-09: "When I say I want emoji reactions, bam, that's
 * what we got").
 *
 * The heart is the old "like": stored as '+' (NIP-25's like), so every copy of every app that counts likes still
 * counts it. A heart emoji that came another way is shown with it as one heart, and picking the heart sends '+'.
 *
 * Emoji appear only as reaction content (here, the row and the pill): never as an icon, a button or a label.
 */

import { EMOJI_CATEGORIES } from '@/components/input/EmojiPicker/emoji';

/** One emoji given to something: the emoji (`c`), how many gave it (`n`), and whether I am one of them (`me`). */
export interface Reaction {
  c: string;
  n: number;
  me?: boolean;
}

/** The "like": what the heart is stored and sent as. */
export const LIKE = '+';

/** The heart as it is shown. */
export const HEART = '❤️'; // emoji-ok: reaction content

/** The standard set, in order: heart, laughing, thinking, fire, thumbs up, thumbs down, surprised, sad. */
export const REACTION_SET: readonly string[] = [LIKE, '😂', '🤔', '🔥', '👍', '👎', '😮', '😢']; // emoji-ok: reaction content

/** How many emoji the pill holds, at most. */
export const PILL_MAX = 8;

const HEARTS = new Set([LIKE, HEART, '❤']); // emoji-ok: reaction content

/** Whether `c` is the heart, in any of its spellings. */
export function isHeart(c: string): boolean {
  return HEARTS.has(c);
}

/** What `c` looks like on screen: '+' is the heart. */
export function showReaction(c: string): string {
  return isHeart(c) ? HEART : c;
}

/** What to send for `c`: any heart is sent as '+'. */
export function sendReaction(c: string): string {
  return isHeart(c) ? LIKE : c;
}

/**
 * The row: '+' and the heart emoji folded into one heart (counts added, mine if either is), empty and nameless ones
 * left out, an emoji given twice in the list counted once, most given first (ties keep their order).
 */
export function mergeReactions(reactions: readonly (Reaction | null | undefined)[] | null | undefined): Reaction[] {
  const out: Reaction[] = [];
  const byKey = new Map<string, Reaction>();
  for (const r of reactions ?? []) {
    if (!r || !r.c) continue;
    const key = sendReaction(r.c);
    const n = Math.max(0, Number.isFinite(r.n) ? r.n : 0);
    const had = byKey.get(key);
    if (had) {
      had.n += n;
      had.me = had.me || !!r.me;
      continue;
    }
    const next = { c: key, n, me: !!r.me };
    byKey.set(key, next);
    out.push(next);
  }
  return out.filter((r) => r.n > 0).sort((a, b) => b.n - a.n);
}

/** Everyone's reactions, counted. */
export function reactionTotal(reactions: readonly Reaction[] | null | undefined): number {
  return mergeReactions(reactions).reduce((n, r) => n + r.n, 0);
}

/** Whether I gave any. */
export function reactedByMe(reactions: readonly Reaction[] | null | undefined): boolean {
  return mergeReactions(reactions).some((r) => r.me);
}

/** A count as a chip shows it: 999, then 1k, 1.2k, … 12k. */
export function countLabel(n: number): string {
  if (!Number.isFinite(n) || n < 0) return '0';
  if (n < 1000) return String(Math.floor(n));
  const k = Math.floor(n / 100) / 10;
  return `${k >= 10 ? Math.floor(k) : k}k`;
}

/**
 * The reactions after I press `c`: mine taken back if I had given it, given if not. For an app that keeps the list
 * itself and wants to show the press at once, before its network answers.
 */
export function toggleReaction(reactions: readonly Reaction[] | null | undefined, c: string): Reaction[] {
  const key = sendReaction(c);
  const list = mergeReactions(reactions);
  const had = list.find((r) => r.c === key);
  if (!had) return [...list, { c: key, n: 1, me: true }];
  return list
    .map((r) => (r.c === key ? { c: r.c, n: Math.max(0, r.n + (r.me ? -1 : 1)), me: !r.me } : r))
    .filter((r) => r.n > 0);
}

/**
 * The pill: the person's own most recent or most used first (the app keeps them, `pushRecent` from the emoji picker,
 * or counts), then the standard set to fill it, each emoji once, the heart as '+', `max` long (6 to 8).
 */
export function pillReactions(recent: readonly string[] = [], max = PILL_MAX): string[] {
  const size = Math.min(PILL_MAX, Math.max(6, Math.floor(max) || PILL_MAX));
  const out: string[] = [];
  for (const c of [...recent, ...REACTION_SET]) {
    if (typeof c !== 'string' || !c.trim()) continue;
    const key = sendReaction(c.trim());
    if (!out.includes(key)) out.push(key);
    if (out.length >= size) break;
  }
  return out;
}

/** How many emoji stand on the one line of the pill, before the button for the rest. */
export const HELD_QUICK = 7;

/**
 * The emoji on the one line of the pill (`EmojiPill`): the person's most recent or most used first, then the standard set,
 * then the first of the whole list, each once (a heart in any spelling is one heart), `n` of them.
 */
export function quickEmoji(favourites: readonly string[] = [], n = HELD_QUICK): string[] {
  const out: string[] = [];
  const have = new Set<string>();
  for (const c of [...pillReactions(favourites), ...EMOJI_CATEGORIES[0]!.emojis.map((e) => e.char)]) {
    const shown = showReaction(c);
    if (have.has(shown)) continue;
    have.add(shown);
    out.push(c);
    if (out.length >= n) break;
  }
  return out;
}

/** Every emoji, for the list behind the pill's last button (`EmojiEvery`): the person's own first, then all of them, each once. */
export function everyEmoji(favourites: readonly string[] = []): string[] {
  const out: string[] = [];
  const have = new Set<string>();
  for (const c of [
    ...favourites.map(showReaction),
    ...EMOJI_CATEGORIES.flatMap((cat) => cat.emojis.map((e) => e.char)),
  ]) {
    if (!c || have.has(c)) continue;
    have.add(c);
    out.push(c);
  }
  return out;
}

/** A rectangle in window coordinates. */
export interface ReactionAnchor {
  x: number;
  y: number;
  width: number;
  height: number;
}

export const BOX_EDGE = 8;
export const BOX_GAP = 8;

/**
 * Where the pill goes: centred over the button, above it, below it when there is no room above, kept inside the
 * window.
 */
export function boxPlace(
  anchor: ReactionAnchor,
  size: { width: number; height: number },
  screen: { width: number; height: number },
): { left: number; top: number; above: boolean } {
  const centre = anchor.x + anchor.width / 2 - size.width / 2;
  const left = Math.round(Math.max(BOX_EDGE, Math.min(screen.width - size.width - BOX_EDGE, centre)));
  const upTop = anchor.y - size.height - BOX_GAP;
  const above = upTop >= BOX_EDGE;
  const top = Math.round(
    above ? upTop : Math.min(anchor.y + anchor.height + BOX_GAP, screen.height - size.height - BOX_EDGE),
  );
  return { left, top: Math.max(BOX_EDGE, top), above };
}

/** The words a chip says to a screen reader: "Heart, 3, yours". */
export function chipLabel(r: Reaction): string {
  const name = isHeart(r.c) ? 'Heart' : r.c;
  return `${name}, ${countLabel(r.n)}${r.me ? ', yours' : ''}`;
}
