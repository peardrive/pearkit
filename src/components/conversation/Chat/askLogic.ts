/**
 * An agent asking a person for a permission, as the chat shows it (rKeyChat's `ask` record and its `answer`): the
 * rules behind `AskCard`, with no screen.
 */

/** What the person can say: the agent's own four choices (ACP's permission options). */
export type AskChoice = 'allow_once' | 'allow_always' | 'reject_once' | 'reject_always';

export interface AskAnswer {
  choice: AskChoice;
  /** Who answered, and from which device. */
  by: string;
  device?: string;
  ts: number;
}

export type AskStatus = 'open' | 'allowed' | 'refused' | 'lapsed';

/** Where an ask stands: answered (allowed or refused), still open, or lapsed with nobody answering. */
export function askStatus(ask: { expires: number }, answer: AskAnswer | null | undefined, now = Date.now()): AskStatus {
  if (answer) return answer.choice.startsWith('allow') ? 'allowed' : 'refused';
  return ask.expires > now ? 'open' : 'lapsed';
}

/** "allowed once", "allowed always", "refused", "refused always". */
export function choiceWords(choice: AskChoice): string {
  switch (choice) {
    case 'allow_once':
      return 'allowed once';
    case 'allow_always':
      return 'allowed for this project';
    case 'reject_always':
      return 'refused always';
    default:
      return 'refused';
  }
}

/**
 * "9 min left", "40 s left", or "lapsed"; a question with more than an hour and a half to go just says it is
 * waiting (an ask waits for its person, by default a day: the countdown would only be noise).
 */
export function askTimeLeft(expires: number, now = Date.now()): string {
  const ms = expires - now;
  if (ms <= 0) return 'lapsed';
  if (ms >= 90 * 60_000) return 'waiting for you';
  if (ms < 90_000) return `${Math.max(1, Math.round(ms / 1000))} s left`;
  return `${Math.round(ms / 60_000)} min left`;
}

/** The one line under an answered or lapsed ask: "allowed once by sam (macbook)". */
export function askOutcomeLine(status: AskStatus, answer: AskAnswer | null | undefined): string {
  if (answer) return `${choiceWords(answer.choice)} by ${answer.by}${answer.device ? ` (${answer.device})` : ''}`;
  if (status === 'lapsed') return 'nobody answered: set aside';
  return '';
}

/** One ask as the folded block lists it: the tool, what it would do, and where it stands. */
export interface FoldedAsk {
  id: string;
  tool: string;
  what: string;
  status: AskStatus;
  /** Who answered, when someone did. */
  by?: string | null;
}

/** How many of the folded asks ended each way. */
export function askFoldCounts(asks: FoldedAsk[]): Record<AskStatus, number> {
  const c: Record<AskStatus, number> = { open: 0, allowed: 0, refused: 0, lapsed: 0 };
  for (const a of asks) c[a.status]++;
  return c;
}

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`;

/**
 * The one line a stretch of asked permissions folds into: "asked for 3 permissions · 3 allowed", with the
 * refusals and lapses when there were any, and the steps around them ("· 8 steps") when there were.
 */
export function askFoldLine(asks: FoldedAsk[], steps = 0): string {
  const c = askFoldCounts(asks);
  const parts: string[] = [];
  if (asks.length === 1)
    parts.push(
      `asked for ${asks[0].tool}: ${asks[0].what}`,
      c.allowed ? 'allowed' : c.refused ? 'refused' : c.lapsed ? 'lapsed' : 'open',
    );
  else {
    parts.push(`asked for ${plural(asks.length, 'permission')}`);
    if (c.allowed) parts.push(`${c.allowed} allowed`);
    if (c.refused) parts.push(`${c.refused} refused`);
    if (c.lapsed) parts.push(`${c.lapsed} lapsed`);
  }
  if (steps) parts.push(plural(steps, 'step'));
  return parts.join(' · ');
}

/**
 * The agent's other ask: approval ("reply to anything", the owner, 2026-12-09). When a person reacts well or says
 * "that's the one", the agent asks once, in the app's words ("Submit to the group icon proposal?"), with two answers:
 * Use and Not yet. It is the `request_approval(made, question)` tool, answered by the press.
 */
export type ApprovalChoice = 'use' | 'not_yet';

export interface ApprovalWords {
  /** The yes. Default "Use". */
  use?: string;
  /** The not now. Default "Not yet". */
  notYet?: string;
  /** Said once used, in the app's words ("Submitted to the group icon proposal"). Default "Used". */
  done?: string;
  /** Said after Not yet. Default "Kept as a try". */
  kept?: string;
  /** Takes back a Use. Default "Undo". */
  undo?: string;
  /** Asks again after Not yet. Default "Ask again". */
  askAgain?: string;
}

export const APPROVAL_WORDS: Required<ApprovalWords> = {
  use: 'Use',
  notYet: 'Not yet',
  done: 'Used',
  kept: 'Kept as a try',
  undo: 'Undo',
  askAgain: 'Ask again',
};

/** The words of an approval, the app's over the defaults (an empty one keeps the default). */
export function approvalWords(words: ApprovalWords = {}): Required<ApprovalWords> {
  const out = { ...APPROVAL_WORDS };
  for (const k of Object.keys(out) as (keyof ApprovalWords)[]) {
    const w = words[k];
    if (typeof w === 'string' && w.trim()) out[k] = w.trim();
  }
  return out;
}

/** The line an answered approval leaves, and the press that takes it back. */
export function approvalOutcome(
  answer: ApprovalChoice,
  words: ApprovalWords = {},
): { line: string; again: string; used: boolean } {
  const w = approvalWords(words);
  return answer === 'use'
    ? { line: w.done, again: w.undo, used: true }
    : { line: w.kept, again: w.askAgain, used: false };
}
