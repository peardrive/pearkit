import type { ChatAvatars } from './MessageRow';

/** The add button's version: `stack` (Dock fan, grid or list by room), `list` (always the list), `menu` (familiar). */
export type AddLook = 'stack' | 'list' | 'menu';

/**
 * What a chat shows and allows. Every switch is independent; a preset is only a starting set. What differs between a
 * sidebar chat with an agent (Pearkit Studio, Pearcast) and a room (rKeyChat) is which are on, and where the messages
 * come from, which is the app's business.
 */
export interface ChatFeatures {
  /** Messages in bubbles, or flat rows like a document. */
  look: 'bubbles' | 'flat';
  /** Tighter, for a sidebar. */
  compact: boolean;
  /**
   * Where who is talking shows: `column`, an avatar beside every run; `line`, "Name line": the mark and the name over
   * the run, no column, the bubbles the whole width. The app's builder picks; an agent asks (Chat/USING.md).
   */
  avatars: ChatAvatars;
  /** The words this much bigger: 1.1 is 10% (the Name line look takes it). Default 1. */
  textScale: number;
  times: boolean;
  /** Lines between days. */
  days: boolean;
  /** Reactions on messages (the emoji pill of a held message, what was given on its edge). */
  reactions: boolean;
  /** Reply on a held message's list, and on made things. */
  replies: boolean;
  copy: boolean;
  /** Delete on a held message's list, where the app allows it (its author, as a rule). */
  delete: boolean;
  /**
   * Where a message's tools are (Chat/USING.md). `held`, the rule since 2026-12-20 and the only way since 2026-12-31: a
   * message at rest shows its words and, on its bottom right edge, what it was given; a hold (a touch screen) or a
   * click (a pointer) opens it (`HeldMessage`): the emoji as one pill, then the time, Reply, Copy, Details, Delete.
   * The row of tools under every message (`under`) is gone; a value this version does not know is read as `held`.
   */
  tools: 'held';
  /** The add button inside the field (files, photos and video). */
  attach: boolean;
  /**
   * Which add button (USING.md in AddMenu): `stack`, the cards that fan up like a Dock stack (a grid where there is
   * room, the list on a phone); `list`, the same stack always as the small list; `menu`, the familiar menu with a
   * line explaining each thing. The app's builder picks; an agent asks.
   */
  addLook: AddLook;
  /** "The owner is writing…" */
  typing: boolean;
  /** Choices an agent offers, as buttons. */
  options: boolean;
  /** Suggested first messages while the chat is empty. */
  starters: boolean;
}

/** A sidebar beside something else: one conversation with an agent about the thing on screen. */
export const CHAT_SIDEBAR: ChatFeatures = {
  look: 'bubbles',
  compact: true,
  avatars: 'column',
  textScale: 1,
  times: false,
  days: false,
  reactions: true,
  replies: true,
  copy: true,
  delete: true,
  tools: 'held',
  attach: true,
  addLook: 'stack',
  typing: true,
  options: true,
  starters: true,
};

/** A room: people (and agents) talking, with everything a chat app has. */
export const CHAT_ROOM: ChatFeatures = {
  look: 'bubbles',
  compact: false,
  avatars: 'column',
  textScale: 1,
  times: true,
  days: true,
  reactions: true,
  replies: true,
  copy: true,
  delete: true,
  tools: 'held',
  attach: true,
  addLook: 'stack',
  typing: true,
  options: true,
  starters: false,
};

/** The features, a preset with some switched: `chatFeatures({ times: true })`. */
export function chatFeatures(changes: Partial<ChatFeatures> = {}, preset: ChatFeatures = CHAT_SIDEBAR): ChatFeatures {
  return { ...preset, ...changes };
}

/** "The owner is writing…", "The owner and a friend are writing…", and so on. */
export function typingLine(names: readonly string[]): string {
  const n = names.filter(Boolean);
  if (!n.length) return '';
  if (n.length === 1) return `${n[0]} is writing…`;
  return `${n.slice(0, -1).join(', ')} and ${n[n.length - 1]} are writing…`;
}
