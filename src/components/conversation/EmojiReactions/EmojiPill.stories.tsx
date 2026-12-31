import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { useState } from 'react';
import { View } from 'react-native';
import { expect, fn, userEvent, within } from 'storybook/test';
import { Text } from '@/components/foundations/Text/Text';
import { EmojiEvery, EmojiPill, type EmojiPillProps } from './EmojiPill';
import { sendReaction } from './reactionsLogic';

// emoji-ok: reaction content (the demo favourites)

const meta: Meta<typeof EmojiPill> = {
  title: 'EmojiReactions/EmojiPill',
  tags: ['use/conversation/reactions', 'use/conversation/chat', 'project/rkeychat'],
  component: EmojiPill,
  parameters: {
    docs: {
      description: {
        component:
          "**The emoji pill**, the one every place reacts with: one rounded line in glass, seven emoji (the person's own first, `favourites`, then the standard set), the ones this person already gave lit gold (`gave`), and at its end the `emoji-add` button. That button asks for **every emoji** (`EmojiEvery`): eight to a line, scrolling, in the same glass, with a search under it, shown in the pill's place. A heart is always sent as `'+'`. `ReactionBox` (the add button's box) and `HeldMessage` (a held chat message) show both by themselves. These two are exported for a place that draws its own surface; a place that only needs reactions uses `EmojiReactions`.",
      },
    },
  },
  args: { favourites: ['🎉', '👀'], cell: 36, onPick: fn(), onMore: fn() },
  argTypes: { cell: { control: { type: 'range', min: 30, max: 48, step: 2 } } },
};
export default meta;
type Story = StoryObj<typeof EmojiPill>;

export const Playground: Story = {
  render: (args) => (
    <View style={{ alignItems: 'flex-start', padding: 12 }}>
      <EmojiPill {...args} testIDPrefix="demo" />
    </View>
  ),
};

/** The pill and, behind its last button, every emoji in its place. What was given stays lit. */
function Both(props: Partial<EmojiPillProps>) {
  const [every, setEvery] = useState(false);
  const [gave, setGave] = useState<string[]>(['+']);
  const pick = (c: string) => {
    setGave((g) => (g.includes(c) ? g.filter((x) => x !== c) : [...g, c]));
    setEvery(false);
  };
  return (
    <View style={{ alignItems: 'flex-start', gap: 10, padding: 12, minHeight: 320 }}>
      {every ? (
        <EmojiEvery favourites={props.favourites} onPick={pick} testIDPrefix="demo" />
      ) : (
        <EmojiPill
          {...props}
          gave={(c) => gave.includes(sendReaction(c))}
          onPick={pick}
          onMore={() => setEvery(true)}
          testIDPrefix="demo"
        />
      )}
      <Text variant="caption" tone="muted">
        {gave.length ? `Given: ${gave.join(' ')}` : 'Nothing given.'}
      </Text>
    </View>
  );
}

/** The pill, then every emoji in its place: a pick from either gives the emoji, and the one given is lit gold. */
export const PillThenEvery: Story = {
  render: (args) => <Both favourites={args.favourites} cell={args.cell} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const pill = within(canvas.getByRole('toolbar', { name: 'React' }));
    await expect(pill.getAllByRole('button')).toHaveLength(8); // seven, and "More emoji"
    await expect(pill.getAllByRole('button')[0]).toHaveAccessibleName('🎉'); // the person's own first
    await expect(pill.getByRole('button', { name: 'Heart' })).toHaveAttribute('aria-pressed', 'true');
    await userEvent.click(pill.getByRole('button', { name: 'More emoji' }));
    const all = within(await canvas.findByTestId('demo-emoji-all'));
    await expect(canvas.queryByTestId('demo-emoji')).toBeNull();
    await userEvent.type(all.getByPlaceholderText('Search emoji'), 'no such thing');
    await expect(all.getByText('Nothing called "no such thing".')).toBeInTheDocument();
    await userEvent.clear(all.getByPlaceholderText('Search emoji'));
    await userEvent.type(all.getByPlaceholderText('Search emoji'), 'heart');
    await userEvent.click(all.getAllByRole('menuitem', { name: 'Heart' })[0]!);
    // a heart, however it is spelled, is the like: mine was taken back
    await expect(await canvas.findByText('Nothing given.')).toBeInTheDocument();
    await expect(canvas.getByRole('button', { name: 'Heart' })).toHaveAttribute('aria-pressed', 'false');
  },
};

/** Every emoji alone: eight to a line, the person's own first, a search under it. */
export const Every: Story = {
  render: (args) => (
    <View style={{ alignItems: 'flex-start', padding: 12 }}>
      <EmojiEvery favourites={args.favourites} onPick={args.onPick} testIDPrefix="demo" />
    </View>
  ),
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const cells = canvas.getAllByRole('menuitem');
    await expect(cells[0]).toHaveAccessibleName('🎉');
    // eight to a line
    const top = cells[0]!.getBoundingClientRect().top;
    await expect(cells.filter((c) => c.getBoundingClientRect().top === top)).toHaveLength(8);
    await userEvent.click(cells[1]!);
    await expect(args.onPick).toHaveBeenCalledWith('👀');
  },
};

/** A larger cell, as a held chat message uses on a wide screen, and a pill with no button for the rest. */
export const Sizes: Story = {
  render: (args) => (
    <View style={{ alignItems: 'flex-start', gap: 12, padding: 12 }}>
      <EmojiPill favourites={args.favourites} onPick={args.onPick} onMore={args.onMore} cell={32} />
      <EmojiPill favourites={args.favourites} onPick={args.onPick} onMore={args.onMore} cell={44} />
      <EmojiPill favourites={args.favourites} onPick={args.onPick} />
    </View>
  ),
};
