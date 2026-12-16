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
          "**Emoji reactions**, the one way every app does them (PearDrive's reaction tool, made a Pearkit piece). **The row:** each emoji given, with its count, yours lit gold; a chip gives that emoji or takes yours back. **The add button** (a filled smiley with a small plus, `emoji-add`) is a toggle: a press opens the box, a press again or a press anywhere else closes it, and nothing is added unless an emoji is picked. **The box** is a pill of the person's 6 to 8 most recent or most used (`recent`, kept by the app), filled from the standard set (heart, laughing, thinking, fire, thumbs up, thumbs down, surprised, sad), with **more** at its right end for the full emoji list. A pick sends it and closes the box; Escape closes it. **The heart is the like:** stored and sent as `'+'`; a heart emoji that came another way is counted with it. Each emoji is given on its own, so a person can give several. Emoji appear only here, as reaction content: never as an icon, a button or a label. The pieces are there one by one for an app that places them apart: `ReactionRow`, `ReactionAddButton`, `ReactionBox`.",
      },
    },
  },
  args: { size: 'md', align: 'left', add: true, more: true, pillCount: 8 },
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'md'] },
    align: { control: 'inline-radio', options: ['left', 'right'] },
    pillCount: { control: { type: 'range', min: 6, max: 8, step: 1 } },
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
    const box = await page.findByRole('menu', { name: 'React' });
    await userEvent.click(within(box).getByRole('menuitem', { name: 'Heart' }));
    await waitFor(() => expect(page.queryByRole('menu', { name: 'React' })).toBeNull());
    await expect(canvas.getByText('Sent: +')).toBeInTheDocument();
    await expect(canvas.getByRole('button', { name: 'Heart, 1, yours' })).toBeInTheDocument();
    // The chip takes it back.
    await userEvent.click(canvas.getByRole('button', { name: 'Heart, 1, yours' }));
    await waitFor(() => expect(canvas.queryByRole('button', { name: /^Heart/ })).toBeNull());
  },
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
