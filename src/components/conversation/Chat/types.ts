/**
 * The chat standard: ONE message shape for every app. What differs between a sidebar chat with an agent
 * (Pearkit Studio, Pearcast) and a room (rKeyChat) is where the messages come from, and that is the app's
 * business: the chat holds no messages and talks to no network.
 */

import type { ChatRef } from './refsLogic';
import type { ChatMade } from './madeLogic';
import type { ApprovalChoice, ApprovalWords } from './askLogic';

export interface ChatAuthor {
  id: string;
  name: string;
  /** An AI. It always shows its mark, so it is never mistaken for a person. */
  agent?: boolean;
  /**
   * The person an agent works for (their id). Its messages count as theirs: they may delete them for everyone, as
   * their own (the owner, 2026-12-16: "for your own comments or your own agents comments, you should technically be
   * the author").
   */
  onBehalfOf?: string;
}

export interface ChatReaction {
  emoji: string;
  count: number;
  /** I am one of the people who reacted with it. */
  mine?: boolean;
}

/** Something an agent offers to choose from ("three ways to improve it"). */
export interface ChatOption {
  id: string;
  label: string;
  detail?: string;
  /** A picture of the option (a rendered version, a drawing). */
  image?: string;
}

export interface ChatAttachment {
  name: string;
  /** Bytes. */
  size?: number;
  /** Where to open it; for a picture, also what to show on the tile. */
  url?: string;
  /** `image`, `video`, `audio`, `document`, `folder`… Guessed from the mime, then the name, when left out. */
  kind?: string;
  /** The app's id for it (a content hash). */
  id?: string;
  mime?: string;
  /** A small picture for the tile when `url` is the file itself (a video's frame, a reduced photo). */
  thumbnail?: string;
  /** The picture's own size in px, so a gallery can keep its shape before it loads. */
  width?: number;
  height?: number;
  /** Where the bytes are: on this device, elsewhere on the network, or on their way. */
  state?: 'here' | 'away' | 'fetching';
}

/**
 * One thing an agent did on the way to an answer: read on the message's Details page, never in the conversation.
 * `text` reads "<Tool>: <what>" ("Read: src/chat.ts", "Bash: npm test") or is a plain sentence. An `ask` is a
 * permission it asked for, with how it was answered.
 */
export interface ChatStep {
  id: string;
  /** Milliseconds since the epoch. */
  ts: number;
  text: string;
  /** `step` (the default), or `ask`: it asked before going on. */
  kind?: 'step' | 'ask';
  /** How an ask was answered. Left out: no answer. */
  status?: 'allowed' | 'refused';
  /** Who answered it. */
  by?: string;
}

export interface ChatMessage {
  id: string;
  author: ChatAuthor;
  /** Milliseconds since the epoch. */
  ts: number;
  text: string;
  /** Ids of the messages this one answers. */
  re?: string[];
  reactions?: ChatReaction[];
  attachments?: ChatAttachment[];
  /** The things on screen this message is about: shown above its words, each a way back to the thing. */
  refs?: ChatRef[];
  /** What an agent made in this message: pictures with names (`MadeTile`), each its own reactions. */
  made?: ChatMade[];
  /** Choices an agent offers, drawn as buttons under its words. */
  options?: ChatOption[];
  /** The option chosen: it is marked, the others dim, none can be pressed again. */
  chosen?: string;
  /** Still being written (an agent's answer arriving): a cursor follows the words. */
  streaming?: boolean;
  /** The agent asks for approval (`ApprovalCard`): Use or Not yet, in the app's words. */
  approval?: {
    question: string;
    preview?: string;
    answer?: ApprovalChoice | null;
    words?: ApprovalWords;
  };
  /** What its agent did before it answered, oldest first: shown on the message's Details page (`MessageDetails`). */
  steps?: ChatStep[];
  /** Sent, not yet confirmed: shown lighter. */
  pending?: boolean;
  /** Taken back: shown struck through and dimmed. */
  redacted?: boolean;
  /**
   * Nobody has it any more: every person deleted it for themselves, like a file with no seeders. It keeps its place in
   * the conversation, and replies and quotes still point at it, but its words are gone for good: "Message lost".
   */
  lost?: boolean;
  /** The app speaking (joined, renamed…): one muted line. */
  system?: boolean;
}

/** The reactions offered on a message's action strip. */
export const QUICK_REACTIONS = ['👍', '❤️', '😂', '🎉', '🤔', '👀']; // emoji-ok: reaction content
