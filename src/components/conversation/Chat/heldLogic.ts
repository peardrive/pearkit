/**
 * The rules of a held message (`HeldMessage`, `MessageDetails`, `WorkLine`): the words on its list and its page, the
 * emoji on its one line, what can be done with it, and where it stands on the screen. No React here.
 */
import { EMOJI_CATEGORIES } from '@/components/input/EmojiPicker/emoji';
import { pillReactions, showReaction } from '@/components/conversation/EmojiReactions/reactionsLogic';
import type { ChatMessage, ChatStep } from './types';

/** How many emoji stand on the one line of a held message, before the button for the rest. */
export const HELD_QUICK = 7;

/** How long a finger rests on a message before it opens (ms). */
export const HOLD_MS = 350;

/** A step reads "<Tool>: <what>", sometimes after "allowed " or "allowed (auto) ". */
const TOOL = /^(?:allowed(?: \(auto\))? )?([A-Za-z_]+):\s*([\s\S]*)$/;

/**
 * What an agent is doing, in the fewest words, for the line on the field (`WorkLine`): "Thinking", "Reading",
 * "Browsing the web", "Running tests", "Building", "Running a command", "Writing", "Planning", "Waiting for you",
 * "Working". `step` is the agent's newest step, "<Tool>: <what>" or a plain sentence.
 */
export function phraseOf(step: string | null | undefined): string {
  const t = (step ?? '').trim();
  if (!t || /^(started|resumed|model:|permission mode)/i.test(t)) return 'Thinking';
  if (/^asks for /i.test(t)) return 'Waiting for you';
  if (/^reading\b/i.test(t)) return 'Reading';
  const [, tool = '', what = ''] = TOOL.exec(t) ?? [];
  const k = tool.toLowerCase();
  if (/^(webfetch|websearch|fetch|browser|web)/.test(k) || /^https?:\/\//.test(what)) return 'Browsing the web';
  if (/^(bash|shell|terminal|execute|run)$/.test(k)) {
    if (/\b(test|tests|vitest|jest|pytest|playwright)\b/i.test(what)) return 'Running tests';
    if (/\b(build|tsc|compile|bundle)\b/i.test(what)) return 'Building';
    return 'Running a command';
  }
  if (/^(read|grep|glob|ls|search|find)$/.test(k)) return 'Reading';
  if (/^(edit|write|multiedit|notebookedit)$/.test(k)) return 'Writing';
  if (k === 'todowrite') return 'Planning';
  return 'Working';
}

/** What an agent asks before it uses a tool, as a question for the line on the field: "Run a command?". */
export function askWords(tool: string | null | undefined): string {
  const k = (tool ?? '').toLowerCase();
  if (/^(bash|shell|terminal|execute|run)$/.test(k)) return 'Run a command?';
  if (/^(edit|write|multiedit|notebookedit)$/.test(k)) return 'Change a file?';
  if (/^(webfetch|websearch|fetch|browser|web)/.test(k)) return 'Open a web page?';
  if (/^(read|grep|glob|ls|search|find)$/.test(k)) return 'Read a file?';
  return tool ? `Use ${tool}?` : 'Go ahead?';
}

/** How long the work took, from the first step to the answer: "48 s", "3 min". Nothing without steps. */
export function tookWords(steps: readonly ChatStep[] | null | undefined, answered: number): string {
  if (!steps?.length) return '';
  const s = Math.max(1, Math.round((answered - steps[0]!.ts) / 1000));
  return s < 90 ? `${s} s` : `${Math.round(s / 60)} min`;
}

/** When a message was posted, for a held message and its page: "Today 2:41 PM", "Tue 9:05 AM", "Dec 3, 9:05 AM". */
export function whenWords(ts: number, now = Date.now()): string {
  const d = new Date(ts);
  const time = d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  const day = (x: number) => new Date(x).setHours(0, 0, 0, 0);
  const days = Math.round((day(now) - day(ts)) / 86_400_000);
  if (days === 0) return `Today ${time}`;
  if (days === 1) return `Yesterday ${time}`;
  if (days > 1 && days < 7) return `${d.toLocaleDateString([], { weekday: 'short' })} ${time}`;
  return `${d.toLocaleDateString([], { month: 'short', day: 'numeric' })}, ${time}`;
}

/** The first line of a held message's list: when it was posted, and for an answer how long its agent worked. */
export function heldWords(ts: number, steps: readonly ChatStep[] | null | undefined, now = Date.now()): string {
  const took = tookWords(steps, ts);
  return took ? `${whenWords(ts, now)} · worked ${took}` : whenWords(ts, now);
}

/** The head of the steps on the Details page: "Thought for 48 s · 6 steps". */
export function workWords(steps: readonly ChatStep[] | null | undefined, answered: number): string {
  const n = steps?.length ?? 0;
  return n ? `Thought for ${tookWords(steps, answered)} · ${n} ${n === 1 ? 'step' : 'steps'}` : '';
}

/** One step, split for its line on the Details page: how long after the first step, the tool, what it did. */
export function stepParts(step: ChatStep, first: number): { at: string; tool: string; what: string } {
  const s = Math.max(0, Math.round((step.ts - first) / 1000));
  const at = s < 100 ? `+${s}s` : `+${Math.round(s / 60)}m`;
  if (step.kind === 'ask') {
    const by = step.by ? ` by ${step.by}` : '';
    const said = step.status === 'allowed' ? `allowed${by}` : step.status === 'refused' ? `refused${by}` : 'no answer';
    return { at, tool: 'Asked', what: `${step.text} (${said})` };
  }
  const [, tool = '', what = ''] = TOOL.exec(step.text) ?? [];
  return tool ? { at, tool, what } : { at, tool: 'Step', what: step.text };
}

/**
 * The emoji on the one line of a held message: the person's most recent or most used first, then the standard set,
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

/** Every emoji, for the list a held message opens: the person's own first, then all of them, each once. */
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

/** What this person may do with a held message. */
export interface HeldCan {
  react?: boolean;
  reply?: boolean;
  /** Delete, one kind (`onDelete`): asked once. */
  deleteOne?: boolean;
  /** Delete for me: gone from this device only. */
  forMe?: boolean;
  /** Delete for everyone. */
  forEveryone?: boolean;
}

/** One line of a held message's list. */
export type HeldAct = 'reply' | 'copy' | 'details' | 'delete' | 'delete-one' | 'for-me' | 'for-everyone' | 'keep';

/**
 * The lines of a held message's list, in their one order: Reply, Copy, Details, Delete. Delete asks first: the list
 * turns into "For me", "For everyone" (two kinds) or "Delete" (one kind), and "Keep". A message removed or lost keeps
 * Reply only.
 */
export function heldActs(message: ChatMessage, can: HeldCan, deleting = false): HeldAct[] {
  const gone = !!message.redacted || !!message.lost;
  const twoKinds = !!can.forMe || !!can.forEveryone;
  const mayDelete = !gone && !message.pending && (twoKinds || !!can.deleteOne);
  if (deleting && mayDelete) {
    const kinds: HeldAct[] = twoKinds
      ? [...(can.forMe ? (['for-me'] as const) : []), ...(can.forEveryone ? (['for-everyone'] as const) : [])]
      : ['delete-one'];
    return [...kinds, 'keep'];
  }
  return [
    ...(can.reply ? (['reply'] as const) : []),
    ...(message.text && !gone ? (['copy'] as const) : []),
    ...(!gone ? (['details'] as const) : []),
    ...(mayDelete ? (['delete'] as const) : []),
  ];
}

/** Whether the emoji `c` is one I gave this message (a heart in any spelling is one heart). */
export function gaveEmoji(message: ChatMessage, c: string): boolean {
  const shown = showReaction(c);
  return !!message.reactions?.some((r) => r.mine && r.count > 0 && showReaction(r.emoji) === shown);
}

/** Where a message is on the screen, in window coordinates (`measureInWindow`). */
export interface HeldRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface HeldPlaceInput {
  /** Where the message is in the conversation. */
  rect: HeldRect;
  /** Mine: it keeps its right edge. Anyone else's keeps its left edge. */
  mine?: boolean;
  /** A touch screen: more room is left over the message (the top of a phone). */
  touch?: boolean;
  window: { width: number; height: number };
  /** How much of the bottom the keyboard covers. */
  inset?: number;
  /** The height that can be seen while a phone's keyboard has slid the page up; null when it has not. */
  visible?: number | null;
  /** The top of the back button: everything stays above it. Left out: the bottom of the window. */
  floor?: number | null;
  /** How far under the top of the column the message itself starts (the author line stands over it). */
  over?: number;
  /** The column's height as drawn. */
  height: number;
}

/** The narrowest the column of a held message is, so the emoji line and the list fit under a short message. */
export const HELD_MIN_WIDTH = 332;

/**
 * Where the column of a held message stands: the message where it was, moved only as far as it takes for all of it
 * (author, message, emoji, list) to be on the screen, above the back button and above the keyboard. `max` is the
 * tallest the column may be: a longer message scrolls inside its own frame.
 */
export function heldPlace(p: HeldPlaceInput): {
  top: number;
  max: number;
  width: number;
  left?: number;
  right?: number;
} {
  const W = p.window.width;
  const H = p.window.height - (p.inset ?? 0);
  const floor = Math.min(H - 10, (p.floor ?? H) - 10);
  const slid = Math.max(0, H - (p.visible ?? H));
  const roof = slid + (p.touch ? 56 : 16);
  const max = Math.max(160, floor - roof);
  const h = Math.min(p.height, max);
  const top = Math.max(roof, Math.min(p.rect.y - (p.over ?? 0), floor - h));
  const width = Math.max(0, Math.min(W - 24, Math.max(p.rect.width, HELD_MIN_WIDTH)));
  return p.mine
    ? { top, max, width, right: Math.max(0, W - (p.rect.x + p.rect.width)) }
    : { top, max, width, left: Math.max(0, Math.min(p.rect.x, W - width - 12)) };
}
