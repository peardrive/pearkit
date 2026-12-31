import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { useState } from 'react';
import { View } from 'react-native';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { HeldMessage, type HeldLine, type HeldMessageProps } from './HeldMessage';
import { MessageRow } from './MessageRow';
import { ANSWER, LONG, MINE, REMOVED, THEIRS } from '@/stories/fixtures/held';
import { HOLD_MS, type HeldCan, type HeldRect } from './heldLogic';
import type { ChatMessage } from './types';

const ALL: HeldCan = { react: true, reply: true, forMe: true, forEveryone: true };

/** One message resting in a pane; a click (a hold on a touch screen) opens it. What was done is written under. */
function Stage({
  message,
  mine,
  can = ALL,
  quoted,
  favourites,
  height = 420,
  own,
}: Pick<HeldMessageProps, 'message' | 'mine' | 'quoted' | 'favourites'> & {
  can?: HeldCan;
  height?: number;
  /** The app's own lines (`more`), by what each says it did. */
  own?: Omit<HeldLine, 'onPress'>[];
}) {
  const [held, setHeld] = useState<HeldRect | null>(null);
  const [said, setSaid] = useState('');
  const [reactions, setReactions] = useState(message.reactions);
  const m: ChatMessage = { ...message, reactions };
  return (
    <View style={{ gap: 6 }}>
      <View
        className="justify-end overflow-hidden rounded-card border border-overlay/[0.08] bg-background pb-4"
        style={{ width: 420, maxWidth: '100%', height }}
      >
        <MessageRow
          message={m}
          mine={mine}
          quoted={quoted}
          first
          last
          avatars="line"
          actions="hold"
          onHold={(_m, rect) => setHeld(rect)}
          held={!!held}
          onReact={(_id, c) => setSaid(`Reacted: ${c}`)}
        />
      </View>
      <View style={{ minHeight: 18 }}>
        <span style={{ font: '12px system-ui', color: 'gray' }}>{said}</span>
      </View>
      {held ? (
        <HeldMessage
          message={m}
          mine={mine}
          rect={held}
          quoted={quoted}
          favourites={favourites}
          can={can}
          more={own?.map((l) => ({ ...l, onPress: () => setSaid(`Done: ${l.label}`) }))}
          row={{ onLinkPress: (url) => setSaid(`Link: ${url}`) }}
          onClose={() => setHeld(null)}
          onReact={(c) => {
            setSaid(`Reacted: ${c}`);
            setReactions((rs = []) => [...rs.filter((r) => r.emoji !== c), { emoji: c, count: 1, mine: true }]);
          }}
          onReply={() => setSaid('Reply')}
          onCopy={() => setSaid('Copied')}
          onDelete={() => setSaid('Deleted')}
          onDeleteForMe={() => setSaid('Deleted for me')}
          onDeleteForEveryone={() => setSaid('Deleted for everyone')}
        />
      ) : null}
    </View>
  );
}

const meta: Meta<typeof HeldMessage> = {
  title: 'Chat/HeldMessage',
  tags: ['use/conversation/chat', 'project/rkeychat'],
  component: HeldMessage,
  parameters: {
    docs: {
      description: {
        component:
          '**A message that was held.** At rest a message is its words and, on its bottom right edge, the reactions it was given. A hold (a touch screen) or a plain click (a pointer) opens it: the page behind dimmed, the message where it was with its author over it, one line of emoji as a pill (seven, then a button for all of them with a search), then a small list: when it was posted, Reply, Copy, Details, Delete. Delete asks first, in the same list. Details is a whole page (`MessageDetails`). The lines an app adds (`more`: a file into another place, everything from this person) stand in that list before Delete, never as buttons on the message. One round button at the bottom left is the way back at every step, and so is Escape. Everything stays on the screen: a long message scrolls inside its own frame. `MessageList` and `Chat` show it by themselves (`actions="hold"`, `features.tools: \'held\'`). In these stories, click the message.',
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof HeldMessage>;

/** Two lines of an app's own, as PearDrive would add them under a post's comment. */
const OWN: Omit<HeldLine, 'onPress'>[] = [
  { key: 'place', label: 'Put the file in a Space', icon: 'folder-solid' },
  { key: 'person', label: 'Everything from this person', icon: 'user-solid' },
];

/** Opens a message as the person would: a click with a pointer, a hold where the first pointer is a finger. */
const open = async (canvasElement: HTMLElement, words: string | RegExp) => {
  const page = within(canvasElement.ownerDocument.body);
  const target = within(canvasElement).getByText(words);
  if (globalThis.matchMedia?.('(pointer: coarse)').matches) {
    await userEvent.pointer({ keys: '[MouseLeft>]', target });
    await new Promise((r) => setTimeout(r, HOLD_MS + 150));
    await userEvent.pointer({ keys: '[/MouseLeft]', target });
  } else await userEvent.click(target);
  await page.findByTestId('held-message');
  return page;
};
const closed = (canvasElement: HTMLElement) =>
  waitFor(() => expect(within(canvasElement.ownerDocument.body).queryByTestId('held-message')).toBeNull());

/** An agent's answer: its author over it, seven emoji and the button for the rest, the time and how long it worked. */
export const Playground: Story = {
  render: () => <Stage message={ANSWER} can={{ react: true, reply: true, forMe: true }} />,
  play: async ({ canvasElement }) => {
    const page = await open(canvasElement, /The drag bar now takes/);
    await expect(within(page.getByTestId('held-who')).getByText('Pear')).toBeInTheDocument();
    const pill = within(page.getByTestId('held-emoji'));
    await expect(pill.getAllByRole('button')).toHaveLength(8); // seven, and "More emoji"
    await expect(pill.getByRole('button', { name: 'Heart' })).toHaveAttribute('aria-pressed', 'true'); // mine
    await expect(page.getByTestId('held-when')).toHaveTextContent(/^Today .+ · worked 48 s$/);
    const list = within(page.getByTestId('held-list'));
    await expect(list.getAllByRole('menuitem').map((el) => el.getAttribute('aria-label'))).toEqual([
      'Reply',
      'Copy',
      'Details',
      'Delete',
    ]);
    // all of it on the screen
    const win = canvasElement.ownerDocument.defaultView!;
    const box = page.getByTestId('held-list').getBoundingClientRect();
    await waitFor(() => expect(box.bottom).toBeLessThanOrEqual(win.innerHeight));
    await userEvent.click(page.getByTestId('held-quick-2'));
    await closed(canvasElement);
    await expect(within(canvasElement).getByText(/^Reacted: /)).toBeInTheDocument();
  },
};

/** Mine: on its right edge, "You" over it. Delete asks in the same list: for me, for everyone, or keep it. */
export const Mine: Story = {
  render: () => <Stage message={MINE} mine quoted={[THEIRS]} />,
  play: async ({ canvasElement }) => {
    const page = await open(canvasElement, /Good catch/);
    await expect(within(page.getByTestId('held-who')).getByText('You')).toBeInTheDocument();
    await userEvent.click(page.getByRole('menuitem', { name: 'Delete' }));
    await expect(page.getByTestId('held-when')).toHaveTextContent('Delete this message?');
    await expect(page.queryByTestId('held-emoji')).toBeNull();
    await userEvent.click(page.getByRole('menuitem', { name: 'Keep' }));
    await expect(page.getByRole('menuitem', { name: 'Reply' })).toBeInTheDocument();
    await userEvent.click(page.getByRole('menuitem', { name: 'Delete' }));
    await userEvent.click(page.getByRole('menuitem', { name: 'For everyone' }));
    await closed(canvasElement);
    await expect(within(canvasElement).getByText('Deleted for everyone')).toBeInTheDocument();
  },
};

/** One kind of delete (`can.deleteOne`): asked once, "Delete" or "Keep". */
export const OneKindOfDelete: Story = {
  render: () => <Stage message={MINE} mine can={{ react: true, reply: true, deleteOne: true }} />,
  play: async ({ canvasElement }) => {
    const page = await open(canvasElement, /Good catch/);
    await userEvent.click(page.getByRole('menuitem', { name: 'Delete' }));
    await expect(page.getAllByRole('menuitem').map((el) => el.getAttribute('aria-label'))).toEqual(['Delete', 'Keep']);
    await userEvent.click(page.getByRole('menuitem', { name: 'Delete' }));
    await closed(canvasElement);
    await expect(within(canvasElement).getByText('Deleted')).toBeInTheDocument();
  },
};

/** The whole emoji list: it scrolls, a search under it. It takes the place of the small list while it is open. */
export const EveryEmoji: Story = {
  render: () => <Stage message={THEIRS} />,
  play: async ({ canvasElement }) => {
    const page = await open(canvasElement, /One thing/);
    await userEvent.click(page.getByRole('button', { name: 'More emoji' }));
    const all = within(await page.findByTestId('held-emoji-all'));
    await expect(page.queryByTestId('held-list')).toBeNull();
    await expect(all.getAllByRole('menuitem').length).toBeGreaterThan(100);
    await userEvent.type(page.getByPlaceholderText('Search emoji'), 'pear');
    await waitFor(() => expect(all.getAllByRole('menuitem').length).toBeLessThan(10));
    await userEvent.click(all.getAllByRole('menuitem')[0]!);
    await closed(canvasElement);
    await expect(within(canvasElement).getByText(/^Reacted: /)).toBeInTheDocument();
    // the one given rests on the message's bottom right edge
    await expect(within(canvasElement).getByRole('toolbar', { name: 'Reactions' })).toBeInTheDocument();
  },
};

/** Details is a whole page; the way back returns to the held message, then to the conversation. Escape does too. */
export const DetailsAndBack: Story = {
  render: () => <Stage message={ANSWER} />,
  play: async ({ canvasElement }) => {
    const page = await open(canvasElement, /The drag bar now takes/);
    await userEvent.click(page.getByRole('menuitem', { name: 'Details' }));
    await expect(await page.findByTestId('message-details')).toBeInTheDocument();
    await expect(page.queryByTestId('held-list')).toBeNull();
    await expect(page.getByTestId('message-details-steps')).toHaveTextContent('Thought for 48 s · 11 steps');
    await userEvent.click(page.getByRole('button', { name: 'Back' }));
    await expect(await page.findByTestId('held-list')).toBeInTheDocument();
    await userEvent.click(page.getByRole('button', { name: 'More emoji' }));
    await userEvent.keyboard('{Escape}');
    await expect(await page.findByTestId('held-list')).toBeInTheDocument();
    await userEvent.keyboard('{Escape}');
    await closed(canvasElement);
  },
};

/**
 * The app's own lines (`more`): after Copy and Details and before Delete, drawn as the list's own. A press closes the
 * held message first, then does the thing. They are not there while the list asks about a delete.
 */
export const OwnLines: Story = {
  render: () => <Stage message={MINE} mine quoted={[THEIRS]} own={OWN} />,
  play: async ({ canvasElement }) => {
    let page = await open(canvasElement, /Good catch/);
    const names = () => page.getAllByRole('menuitem').map((el) => el.getAttribute('aria-label'));
    await expect(names()).toEqual([
      'Reply',
      'Copy',
      'Details',
      'Put the file in a Space',
      'Everything from this person',
      'Delete',
    ]);
    // as tall as the list's own lines
    const mine = page.getByTestId('held-more-place').getBoundingClientRect();
    const theirs = page.getByRole('menuitem', { name: 'Copy' }).getBoundingClientRect();
    await expect(Math.round(mine.height)).toBe(Math.round(theirs.height));
    // the list asks about a delete: the app's lines step aside, and come back with Keep
    await userEvent.click(page.getByRole('menuitem', { name: 'Delete' }));
    await expect(page.queryByTestId('held-more-place')).toBeNull();
    await expect(page.queryByTestId('held-more-person')).toBeNull();
    await userEvent.click(page.getByRole('menuitem', { name: 'Keep' }));
    await expect(page.getByTestId('held-more-person')).toBeInTheDocument();
    // a press closes the held message, then does the thing
    await userEvent.click(page.getByTestId('held-more-place'));
    await closed(canvasElement);
    await expect(within(canvasElement).getByText('Done: Put the file in a Space')).toBeInTheDocument();
    page = await open(canvasElement, /Good catch/);
    await userEvent.click(page.getByRole('button', { name: 'Back' }));
    await closed(canvasElement);
    await expect(within(canvasElement).getByText('Done: Put the file in a Space')).toBeInTheDocument();
  },
};

/** A message removed keeps Reply only: no emoji, nothing to copy, no page, and none of the app's own lines. */
export const Removed: Story = {
  render: () => <Stage message={REMOVED} own={OWN} />,
  play: async ({ canvasElement }) => {
    const page = await open(canvasElement, 'Message removed');
    await expect(page.queryByTestId('held-emoji')).toBeNull();
    await expect(page.getAllByRole('menuitem').map((el) => el.getAttribute('aria-label'))).toEqual(['Reply']);
    await userEvent.click(page.getByRole('button', { name: 'Back' }));
    await closed(canvasElement);
  },
};

/** Longer than the screen: the message scrolls inside its own frame; the emoji and the list stay under it. */
export const Long: Story = {
  render: () => <Stage message={LONG} height={640} />,
  play: async ({ canvasElement }) => {
    const page = await open(canvasElement, /^Paragraph 28 /);
    const win = canvasElement.ownerDocument.defaultView!;
    await waitFor(() => {
      const list = page.getByTestId('held-list').getBoundingClientRect();
      const who = page.getByTestId('held-who').getBoundingClientRect();
      const back = page.getByTestId('held-back').getBoundingClientRect();
      expect(who.top).toBeGreaterThanOrEqual(0);
      expect(list.bottom).toBeLessThanOrEqual(Math.min(win.innerHeight, back.top));
    });
    const words = page.getByTestId('held-words');
    await expect(words.scrollHeight).toBeGreaterThan(words.clientHeight);
  },
};

/** A press on a link in a message opens the link, not the message. */
export const ALink: Story = {
  render: () => <Stage message={ANSWER} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByText("the handle's story"));
    await expect(within(canvasElement.ownerDocument.body).queryByTestId('held-message')).toBeNull();
  },
};
