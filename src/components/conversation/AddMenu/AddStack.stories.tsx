import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { AddStack } from './AddStack';
import { Bench } from './AddMenu.stories';

const meta: Meta<typeof AddStack> = {
  title: 'AddMenu/AddStack',
  tags: ['use/conversation/chat', 'use/files/sharing', 'project/studio'],
  component: AddStack,
  parameters: {
    docs: {
      description: {
        component:
          'The fan-out version of the chat\'s add menu: the things fan up out of the button like a Dock stack, a grid where there is room, a straight list on a phone or when something sits above. Its sibling is `AddMenu` (the familiar one); asked for "the add menu" without being told which, an agent asks which one.',
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof AddStack>;

export const Playground: Story = { render: () => <Bench which="stack" /> };

export const FanOut: Story = {
  name: 'AddStack: the fan-out',
  render: () => <Bench which="stack" />,
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(c.getByRole('button', { name: 'Add (stack)' }));
    const voice = await waitFor(() => body.getByRole('menuitem', { name: 'Record a voice memo' }));
    await expect(body.getAllByRole('menuitem')).toHaveLength(6);
    await new Promise((r) => setTimeout(r, 600)); // let the fan settle
    await userEvent.click(voice);
    await waitFor(() => expect(c.getByText('Picked: Voice memo')).toBeTruthy());
  },
};

/** On a small screen the stack is a straight list. */
export const SmallScreen: Story = {
  name: 'AddStack on a small screen: a list',
  parameters: { viewport: { defaultViewport: 'mobile1' } },
  render: () => <Bench which="stack" width={330} height={420} />,
};
