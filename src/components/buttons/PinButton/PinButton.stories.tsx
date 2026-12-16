import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { useState } from 'react';
import { expect, userEvent, within } from 'storybook/test';
import { PinButton } from './PinButton';
import { Showcase } from '@/stories/helpers';

const meta: Meta<typeof PinButton> = {
  title: 'PinButton',
  tags: ['use/actions', 'use/navigation/sidebar', 'project/studio'],
  component: PinButton,
  parameters: {
    docs: {
      description: {
        component:
          'Pin, dim to bright: one solid pin throughout. Resting, a dim grey pin on a flat button ("Pin"); pinned, the same pin at full ink on a raised, lit button ("Pinned"). Pairs with `PinnablePanel`, which lifts out of the page when pinned; under the panel\'s title, `PIN_WORDS.note` ("Pinned. Stays as you move.").',
      },
    },
  },
  args: { pinned: false },
};
export default meta;
type Story = StoryObj<typeof PinButton>;

function Live({ start = false }: { start?: boolean }) {
  const [pinned, setPinned] = useState(start);
  return <PinButton pinned={pinned} onPinnedChange={setPinned} />;
}

export const Playground: Story = { render: () => <Live /> };

export const RestingAndPinned: Story = {
  name: 'Resting and pinned',
  render: () => (
    <Showcase>
      <PinButton pinned={false} onPinnedChange={() => {}} tooltip={false} />
      <PinButton pinned onPinnedChange={() => {}} tooltip={false} />
      <Live />
    </Showcase>
  ),
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    const buttons = c.getAllByRole('button', { name: 'Pin' });
    await userEvent.click(buttons[buttons.length - 1]!);
    await expect(c.getAllByRole('button', { name: 'Pinned' })).toHaveLength(2);
  },
};
