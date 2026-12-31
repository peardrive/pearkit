import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { useState } from 'react';
import { View } from 'react-native';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { pushRecent } from '@/components/input/EmojiPicker/emoji';
import { Text } from '@/components/foundations/Text/Text';
import { Icon } from '@/icons/Icon';
import { EmojiReactions, type EmojiReactionsProps } from './EmojiReactions';
import { sendReaction, toggleReaction, type Reaction } from './reactionsLogic';

// emoji-ok: reaction content (the demo reactions)

const meta: Meta<typeof EmojiReactions> = {
  title: 'EmojiReactions',
  tags: ['use/conversation/reactions', 'use/conversation/chat', 'project/studio', 'project/peardrive'],
  component: EmojiReactions,
  parameters: {
    docs: {
      description: {
        component:
          "**Emoji reactions**, the one way every app does them, under anything a person can react to: a chat message, a comment, a post, a file. **The row:** each emoji given, with its count, yours lit gold; a chip gives that emoji or takes yours back. **The add button** (a filled smiley with a small plus, `emoji-add`) is a toggle: a press opens the box, a press again or a press anywhere else closes it, and nothing is added unless an emoji is picked. **The box is the one emoji pill** (`EmojiPill`, the same one a held chat message shows): seven emoji, the person's most recent or most used first (`recent`, kept by the app), then the standard set (heart, laughing, thinking, fire, thumbs up, thumbs down, surprised); the ones already given by this person are lit gold. **Its last button** shows every emoji with a search (`EmojiEvery`) in the pill's place, inside the window and above the keyboard. A pick sends it and closes the box; a press outside or Escape steps back, from every emoji to the pill, from the pill to closed. **Sizes:** `sm` and `md` for a pointer, `lg` on a touch screen. **The heart is the like:** stored and sent as `'+'`; a heart emoji that came another way is counted with it. Each emoji is given on its own, so a person can give several. Emoji appear only here, as reaction content: never as an icon, a button or a label. The pieces are there one by one for an app that places them apart: `ReactionRow`, `ReactionAddButton`, `ReactionBox`, `EmojiPill`, `EmojiEvery`. Under a post or a file the bar is `SocialBar`, which holds these reactions between Comment and Share.",
      },
    },
  },
  args: { size: 'md', align: 'left', add: true, more: true },
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    align: { control: 'inline-radio', options: ['left', 'right'] },
    pillCount: { table: { disable: true } },
  },
};
export default meta;
type Story = StoryObj<typeof EmojiReactions>;

const GIVEN: Reaction[] = [
  { c: '+', n: 4, me: true },
  { c: '😂', n: 2 }, // emoji-ok: reaction content
  { c: '🔥', n: 1 }, // emoji-ok: reaction content
  { c: '❤️', n: 1 }, // emoji-ok: reaction content
];

/** Reactions that change as you press, as an app would keep them. */
function Live(props: Partial<EmojiReactionsProps> & { start?: Reaction[] }) {
  const { start = GIVEN, ...rest } = props;
  const [reactions, setReactions] = useState<Reaction[]>(start);
  const [recent, setRecent] = useState<string[]>([]);
  const [last, setLast] = useState('');
  return (
    <View style={{ gap: 12, paddingTop: 90, minHeight: 200 }}>
      <EmojiReactions
        {...rest}
        reactions={reactions}
        recent={recent}
        onToggle={(c) => {
          setReactions((r) => toggleReaction(r, c));
          setRecent((r) => pushRecent(r, sendReaction(c), 8));
          setLast(c);
        }}
      />
      <Text variant="caption" tone="muted">
        {last ? `Sent: ${last}` : 'Nothing sent yet.'}
      </Text>
    </View>
  );
}

export const Playground: Story = {
  render: (args) => <Live {...args} />,
};

/** Under a message: the row, and the button to add one. */
export const UnderAMessage: Story = {
  render: (args) => (
    <View style={{ paddingTop: 90, gap: 6, maxWidth: 420 }}>
      <View className="self-start rounded-2xl bg-pane px-3 py-2">
        <Text>The new cut is up, have a look when you can.</Text>
      </View>
      <Live {...args} start={GIVEN} size="sm" />
    </View>
  ),
};

/** Nobody has reacted yet: only the add button. */
export const NoneYet: Story = {
  render: (args) => <Live {...args} start={[]} />,
};

/** The add button opens the pill, a pick gives the emoji and closes it, a press again closes it. */
export const PickOne: Story = {
  render: (args) => <Live {...args} start={[{ c: '🔥', n: 2 }]} />, // emoji-ok: reaction content
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const page = within(canvasElement.ownerDocument.body);
    await userEvent.click(canvas.getByRole('button', { name: 'React' }));
    // the one pill: seven emoji and the button for every other
    const pill = await page.findByRole('toolbar', { name: 'React' });
    await expect(within(pill).getAllByRole('button')).toHaveLength(8);
    await expect(within(pill).getByRole('button', { name: '🔥' })).toHaveAttribute('aria-pressed', 'false'); // emoji-ok: reaction content
    await userEvent.click(within(pill).getByRole('button', { name: 'Heart' }));
    await waitFor(() => expect(page.queryByRole('toolbar', { name: 'React' })).toBeNull());
    await expect(canvas.getByText('Sent: +')).toBeInTheDocument();
    await expect(canvas.getByRole('button', { name: 'Heart, 1, yours' })).toBeInTheDocument();
    // The chip takes it back.
    await userEvent.click(canvas.getByRole('button', { name: 'Heart, 1, yours' }));
    await waitFor(() => expect(canvas.queryByRole('button', { name: /^Heart/ })).toBeNull());
  },
};

/**
 * Every other emoji is behind the pill's last button: the whole list with a search, in the pill's place and inside
 * the window. Escape (or a press outside) steps back to the pill, then closes. What I gave is lit gold on the pill.
 */
export const AnyOtherEmoji: Story = {
  render: (args) => <Live {...args} start={[{ c: '+', n: 3, me: true }]} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const page = within(canvasElement.ownerDocument.body);
    const win = canvasElement.ownerDocument.defaultView!;
    await userEvent.click(canvas.getByRole('button', { name: 'React' }));
    const pill = await page.findByTestId('reaction-emoji');
    await expect(within(pill).getByRole('button', { name: 'Heart' })).toHaveAttribute('aria-pressed', 'true'); // mine
    await userEvent.click(within(pill).getByRole('button', { name: 'More emoji' }));
    const all = await page.findByTestId('reaction-emoji-all');
    await expect(page.queryByTestId('reaction-emoji')).toBeNull(); // in the pill's place, not beside it
    await waitFor(() => {
      const box = all.getBoundingClientRect();
      expect(box.left).toBeGreaterThanOrEqual(0);
      expect(box.top).toBeGreaterThanOrEqual(0);
      expect(box.right).toBeLessThanOrEqual(win.innerWidth);
      expect(box.bottom).toBeLessThanOrEqual(win.innerHeight);
    });
    // a step back: the pill again, then closed
    await userEvent.keyboard('{Escape}');
    await expect(await page.findByTestId('reaction-emoji')).toBeInTheDocument();
    await expect(page.queryByTestId('reaction-emoji-all')).toBeNull();
    await userEvent.click(page.getByRole('button', { name: 'More emoji' }));
    // the search finds one, or says there is none
    const search = within(await page.findByTestId('reaction-emoji-all')).getByPlaceholderText('Search emoji');
    await userEvent.type(search, 'zzzz');
    await expect(await page.findByText('Nothing called "zzzz".')).toBeInTheDocument();
    await userEvent.clear(search);
    await userEvent.type(search, 'rocket');
    await userEvent.click(await page.findByRole('menuitem', { name: '🚀' })); // emoji-ok: reaction content
    await waitFor(() => expect(page.queryByTestId('reaction-emoji-all')).toBeNull());
    await expect(canvas.getByText('Sent: 🚀')).toBeInTheDocument(); // emoji-ok: reaction content
    await expect(canvas.getByRole('button', { name: '🚀, 1, yours' })).toBeInTheDocument(); // emoji-ok: reaction content
  },
};

/** On a touch screen (`size="lg"`): chips and the add button a finger can press. */
export const ForAFinger: Story = {
  render: (args) => <Live {...args} size="lg" />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const chip = canvas.getByRole('button', { name: 'Heart, 5, yours' }).getBoundingClientRect();
    await expect(Math.round(chip.height)).toBe(30);
    const add = canvas.getByRole('button', { name: 'React' }).getBoundingClientRect();
    await expect(Math.round(add.height)).toBe(32);
  },
};

/** The three sizes side by side: `sm`, `md` (a pointer) and `lg` (a touch screen). */
export const Sizes: Story = {
  render: (args) => (
    <View style={{ gap: 4 }}>
      <Live {...args} size="sm" />
      <Live {...args} size="md" />
      <Live {...args} size="lg" />
    </View>
  ),
};

/** The new icons: the add button's smiley with a plus, and the plain smiley for a composer's emoji button. */
export const TheIcons: Story = {
  render: () => (
    <View style={{ flexDirection: 'row', gap: 24, alignItems: 'center' }}>
      <Icon name="emoji-add" solid emboss size={28} />
      <Icon name="emoji" solid emboss size={28} />
      <Icon name="emoji-add" size={28} />
      <Icon name="emoji" size={28} />
    </View>
  ),
};
