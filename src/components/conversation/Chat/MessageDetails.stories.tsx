import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { type ComponentType } from 'react';
import { View } from 'react-native';
import { expect, fn, userEvent, within } from 'storybook/test';
import { MessageDetails } from './MessageDetails';
import { ANSWER, MINE, REMOVED, THEIRS } from '@/stories/fixtures/held';

const framed = [
  (Story: ComponentType) => (
    <View
      className="overflow-hidden rounded-card border border-overlay/[0.08] bg-background"
      style={{ width: 420, maxWidth: '100%', height: 640 }}
    >
      <Story />
    </View>
  ),
];

const meta: Meta<typeof MessageDetails> = {
  title: 'Chat/MessageDetails',
  tags: ['use/conversation/chat', 'project/rkeychat'],
  component: MessageDetails,
  decorators: framed,
  parameters: {
    docs: {
      description: {
        component:
          '**Details of one message, as a page of its own**, like a note: who wrote it and when, what its agent did on the way to it (`message.steps`: how long after the first step, the tool, what it did; a step that was asked for says who allowed it), then the whole of the message, its words to select and copy. Nothing to press but the way back. `HeldMessage` opens it from "Details".',
      },
    },
  },
  args: { message: ANSWER, onBack: fn() },
};
export default meta;
type Story = StoryObj<typeof MessageDetails>;

/** An agent's answer: eight of its eleven steps, then all of them. */
export const Playground: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId('message-details-when')).toHaveTextContent(/^Today /);
    const steps = canvas.getByTestId('message-details-steps');
    await expect(steps).toHaveTextContent('Thought for 48 s · 11 steps');
    await expect(within(steps).getByText('Run the tests (allowed by Sam)')).toBeInTheDocument();
    await expect(within(steps).queryByText('Wrote the answer')).toBeNull();
    await userEvent.click(canvas.getByRole('button', { name: 'Show all 11' }));
    await expect(within(steps).getByText('Wrote the answer')).toBeInTheDocument();
    await userEvent.click(canvas.getByRole('button', { name: 'Back' }));
    await expect(args.onBack).toHaveBeenCalled();
  },
};

/** Mine, an answer to someone: "You", the message it answers on one line, no steps. */
export const Mine: Story = {
  args: { message: MINE, mine: true, quoted: [THEIRS] },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('You')).toBeInTheDocument();
    await expect(canvas.getByText(/^Ana: One thing/)).toBeInTheDocument();
    await expect(canvas.queryByTestId('message-details-steps')).toBeNull();
  },
};

/** A message removed: its place, not its words. */
export const Removed: Story = { args: { message: REMOVED } };
