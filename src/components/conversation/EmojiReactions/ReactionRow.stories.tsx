import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';
import { fn } from 'storybook/test';
import { ReactionRow } from './ReactionRow';

// emoji-ok: reaction content (the demo reactions)

const meta: Meta<typeof ReactionRow> = {
  title: 'EmojiReactions/ReactionRow',
  tags: ['use/conversation/reactions'],
  component: ReactionRow,
  parameters: {
    docs: {
      description: {
        component:
          "The row alone, for an app that puts the add button somewhere else: each emoji given, its count, yours lit gold. '+' and the heart emoji show as one heart.",
      },
    },
  },
  args: {
    reactions: [
      { c: '+', n: 12, me: true },
      { c: '😂', n: 1250 }, // emoji-ok: reaction content
      { c: '🤔', n: 3 }, // emoji-ok: reaction content
      { c: '👍', n: 1, me: true }, // emoji-ok: reaction content
    ],
    onToggle: fn(),
    size: 'md',
    align: 'left',
  },
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    align: { control: 'inline-radio', options: ['left', 'right'] },
  },
};
export default meta;
type Story = StoryObj<typeof ReactionRow>;

export const Playground: Story = {};

/** Without `onToggle` the chips only show. */
export const ReadOnly: Story = { args: { onToggle: undefined } };
