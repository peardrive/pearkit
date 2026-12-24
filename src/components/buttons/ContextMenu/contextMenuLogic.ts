/**
 * The right-click menu's rules, with no screen (tested without React Native). "Reply to anything" (the owner,
 * 2026-12-09): a right-click fits the thing clicked. On any thing outside a chat the menu leads with **Send to chat**
 * (an arrow pointing right); inside a chat the same action is **Reply**. **Show in place** goes back to where the
 * thing lives. **Use this** is there only when the app has a place for the thing (a proposal, a timeline).
 */
import type { MenuItem } from '@/components/buttons/Menu/Menu';

/** The words, in one place, so every app says the same. */
export const CONTEXT_WORDS = {
  send: 'Send to chat',
  reply: 'Reply',
  show: 'Show in place',
  use: 'Use this',
  copy: 'Copy',
} as const;

export interface ReferenceMenuOptions {
  /** Where the thing is: outside a chat (Send to chat) or inside one (Reply). Default `outside`. */
  where?: 'outside' | 'chat';
  /** Send to chat, or Reply: the thing lands above the chat's field as a reference. Left out, no lead item. */
  onRefer?: () => void;
  /** Show in place: go to where the thing lives, and light it up. */
  onShow?: () => void;
  /** Use this: only when the app has a place for the thing. Left out, no Use. */
  onUse?: () => void;
  /** The app's own word for Use, when it has a better one ("Save as new version"). */
  useLabel?: string;
  /** Copy (a message's words, a made thing). */
  onCopy?: () => void;
  copyLabel?: string;
  /** The app's own items for this thing, after a line (Open, Share, Find similar…). */
  extra?: MenuItem[];
}

/**
 * The menu for a thing a person can talk about: Send to chat (or Reply), Show in place, Use this, Copy, then the
 * app's own items after a line. Only what has a handler is offered.
 */
export function referenceItems({
  where = 'outside',
  onRefer,
  onShow,
  onUse,
  useLabel,
  onCopy,
  copyLabel,
  extra = [],
}: ReferenceMenuOptions): MenuItem[] {
  const items: MenuItem[] = [];
  if (onRefer)
    items.push(
      where === 'chat'
        ? { key: 'reply', label: CONTEXT_WORDS.reply, icon: 'reply-solid', lead: true, onSelect: onRefer }
        : { key: 'send', label: CONTEXT_WORDS.send, icon: 'send-to-chat-solid', lead: true, onSelect: onRefer },
    );
  if (onShow) items.push({ key: 'show', label: CONTEXT_WORDS.show, icon: 'locate-solid', onSelect: onShow });
  if (onUse)
    items.push({
      key: 'use',
      label: useLabel || CONTEXT_WORDS.use,
      icon: 'check-circle-solid',
      iconTone: 'success',
      onSelect: onUse,
    });
  const tail: MenuItem[] = [];
  if (onCopy) tail.push({ key: 'copy', label: copyLabel || CONTEXT_WORDS.copy, icon: 'copy-solid', onSelect: onCopy });
  tail.push(...extra);
  if (items.length && tail.length) items.push({ key: 'sep', separator: true });
  return [...items, ...tail];
}

/** How close two presses must be to count as a double press, in ms. */
export const DOUBLE_PRESS_MS = 320;

/** Whether a press at `now` makes a double press with the one at `last`. */
export function isDoublePress(last: number | null | undefined, now: number, within = DOUBLE_PRESS_MS): boolean {
  return last != null && now - last >= 0 && now - last <= within;
}

/** Whether a key opens the context menu from the keyboard: the Menu key, or Shift+F10. */
export function opensContextMenu(e: { key: string; shiftKey?: boolean }): boolean {
  return e.key === 'ContextMenu' || (e.key === 'F10' && !!e.shiftKey);
}
