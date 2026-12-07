import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { useState } from 'react';
import { View } from 'react-native';
import { expect, userEvent, within } from 'storybook/test';
import { StepFlow, type FlowStep } from './StepFlow';
import { Button } from '@/components/buttons/Button/Button';
import { Text } from '@/components/foundations/Text/Text';
import { TextField } from '@/components/input/TextField/TextField';

const meta: Meta<typeof StepFlow> = {
  title: 'StepFlow',
  tags: ['use/forms', 'project/rkeychat'],
  component: StepFlow,
  parameters: {
    docs: {
      description: {
        component:
          'A form as a column of steps, one open at a time. The open step is large, with a tick in its bottom-right corner; a finished step shrinks to one dimmer line with its answer, and a tap opens it again; a step not reached yet is only its title. Once every step is finished, the review: every line bright again, and the final action (Create) bottom right. For one screen per step (a first run), use SetupStep.',
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof StepFlow>;

function Demo({ start = 0 }: { start?: number }) {
  const [active, setActive] = useState(start);
  const [name, setName] = useState(start > 1 ? 'Episode Notes' : '');
  const steps: FlowStep[] = [
    {
      key: 'org',
      title: 'Organization',
      summary: (
        <Text variant="body-sm" weight="semibold">
          Anjou
        </Text>
      ),
      content: <Text tone="muted">The organizations, as round icons.</Text>,
    },
    {
      key: 'name',
      title: 'Name',
      canFinish: !!name.trim(),
      summary: (
        <Text variant="body-sm" weight="bold">
          {name}
        </Text>
      ),
      content: <TextField value={name} onChangeText={setName} placeholder="New project" testID="name" />,
    },
    {
      key: 'home',
      title: 'Home base',
      summary: (
        <Text variant="body-sm" weight="semibold">
          MacBook Pro
        </Text>
      ),
      content: <Text tone="muted">The device it lives on.</Text>,
    },
  ];
  return (
    <View style={{ width: 380 }}>
      <StepFlow
        steps={steps}
        active={active}
        onOpen={setActive}
        onNext={() => setActive(active + 1)}
        final={<Button label="Create" variant="primary" onPress={() => {}} />}
      />
    </View>
  );
}

export const Playground: Story = { render: () => <Demo /> };

export const Walkthrough: Story = {
  name: 'Each step shrinks as it is done, then the review',
  render: () => <Demo start={1} />,
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    await expect(c.getByLabelText('Name: done')).toHaveAttribute('aria-disabled', 'true');
    await userEvent.type(c.getByTestId('name'), 'Read 953');
    await userEvent.click(c.getByLabelText('Name: done'));
    await userEvent.click(c.getByLabelText('Home base: done'));
    await expect(c.getByText('Read 953')).toBeInTheDocument();
    await expect(c.getByText('Create')).toBeInTheDocument();
  },
};

export const Review: Story = { name: 'The review', render: () => <Demo start={3} /> };
