import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { useState } from 'react';
import { View } from 'react-native';
import { expect, fn, userEvent, within } from 'storybook/test';
import { Avatar } from '@/components/people/Avatar/Avatar';
import { Composer } from './Composer';
import { askWords, phraseOf } from './heldLogic';
import { WorkLine } from './WorkLine';

const meta: Meta<typeof WorkLine> = {
  title: 'Chat/WorkLine',
  tags: ['use/conversation/chat', 'project/rkeychat'],
  component: WorkLine,
  parameters: {
    docs: {
      description: {
        component:
          '**What an agent is doing, in a few words, resting on the field\'s top edge**: its mark, breathing while it works, and "Reading", "Running tests", "Writing" (`phraseOf(step)` makes the words from the agent\'s newest step). Nothing else of the work is in the conversation: the steps are on the answer\'s Details page. When the agent asks before it goes on, the same line carries the question and Refuse / Allow (`askWords(tool)`). `Composer` places it (`above`), `Chat` too (`workLine`).',
      },
    },
  },
  args: { words: 'Reading' },
};
export default meta;
type Story = StoryObj<typeof WorkLine>;

export const Playground: Story = {};

/** The words, from the agent's newest step. */
export const Words: Story = {
  render: () => (
    <View style={{ gap: 10 }}>
      {[
        'started',
        'Read: src/app.ts',
        'allowed Bash: npm test',
        'Edit: src/app.ts',
        'WebFetch: https://example.com',
      ].map((step) => (
        <WorkLine key={step} words={phraseOf(step)} still />
      ))}
    </View>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    for (const words of ['Thinking', 'Reading', 'Running tests', 'Writing', 'Browsing the web'])
      await expect(canvas.getByText(words)).toBeInTheDocument();
  },
};

/** The agent asks before it goes on: the question, Refuse and Allow, on the same line. */
export const Asks: Story = {
  args: { words: askWords('Bash'), onRefuse: fn(), onAllow: fn() },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('Run a command?')).toBeInTheDocument();
    await userEvent.click(canvas.getByRole('button', { name: 'Allow' }));
    await expect(args.onAllow).toHaveBeenCalled();
    await userEvent.click(canvas.getByRole('button', { name: 'Refuse' }));
    await expect(args.onRefuse).toHaveBeenCalled();
  },
};

/** A person's agent, or a person writing: any mark. A press on the line opens what the app has behind it. */
export const OwnMark: Story = {
  args: { words: 'Writing', mark: <Avatar seed="ana" size={22} label="A" />, onPress: fn() },
  play: async ({ canvasElement, args }) => {
    await userEvent.click(within(canvasElement).getByText('Writing'));
    await expect(args.onPress).toHaveBeenCalled();
  },
};

/** Where it lives: on the top edge of the field (`Composer` `above`). */
export const OnTheField: Story = {
  render: () => {
    const Field = () => {
      const [value, setValue] = useState('');
      const [asks, setAsks] = useState(true);
      return (
        <View
          className="justify-end overflow-hidden rounded-card border border-overlay/[0.08] bg-background"
          style={{ width: 420, maxWidth: '100%', height: 200 }}
        >
          <Composer
            value={value}
            onChangeText={setValue}
            onSend={() => setValue('')}
            above={
              asks ? (
                <WorkLine words={askWords('Bash')} onRefuse={() => setAsks(false)} onAllow={() => setAsks(false)} />
              ) : (
                <WorkLine words="Running tests" />
              )
            }
          />
        </View>
      );
    };
    return <Field />;
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const line = canvas.getByTestId('work-line').getBoundingClientRect();
    const field = canvas.getByPlaceholderText('Message').getBoundingClientRect();
    await expect(line.bottom).toBeLessThanOrEqual(field.top);
    await userEvent.click(canvas.getByRole('button', { name: 'Allow' }));
    await expect(canvas.getByText('Running tests')).toBeInTheDocument();
  },
};
