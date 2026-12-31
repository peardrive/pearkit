import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { useState } from 'react';
import { View } from 'react-native';
import { expect, fireEvent, userEvent, waitFor, within } from 'storybook/test';
import { referenceItems } from '@/components/buttons/ContextMenu/ContextMenu';
import { Text } from '@/components/foundations/Text/Text';
import { ApprovalCard, type ApprovalCardProps } from './ApprovalCard';
import type { ApprovalChoice } from './askLogic';

const GROUP = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="48" height="48" fill="#ECEAF3"><circle cx="12" cy="8" r="3.4"/><circle cx="6.5" cy="16" r="3.4"/><circle cx="17.5" cy="16" r="3.4"/></svg>',
)}`;

const meta: Meta<typeof ApprovalCard> = {
  title: 'Chat/ApprovalCard',
  tags: ['use/conversation/chat', 'project/studio'],
  component: ApprovalCard,
  parameters: {
    docs: {
      description: {
        component:
          "**The agent asks once.** When a person reacts well or says \"that's the one\", the agent asks in one line: the thing's picture, the question in the app's words, **Use** and **Not yet** (the `request_approval(made, question)` tool, answered by the press). Answered, it leaves a line in the app's words with Undo or Ask again. It can be replied to like any message (its right-click). The same ask-and-record as `AskCard`, for approval instead of permission; nothing is used without the power to use it (`canAnswer`).",
      },
    },
  },
  args: {
    question: 'Submit to the group icon proposal?',
    preview: GROUP,
    words: { done: 'Submitted to the group icon proposal' },
    canAnswer: true,
  },
};
export default meta;
type Story = StoryObj<typeof ApprovalCard>;

function Live(props: ApprovalCardProps) {
  const [answer, setAnswer] = useState<ApprovalChoice | null>(null);
  const [said, setSaid] = useState('');
  return (
    <View style={{ gap: 8 }}>
      <ApprovalCard
        {...props}
        answer={answer}
        onAnswer={setAnswer}
        onReopen={() => setAnswer(null)}
        menu={referenceItems({ where: 'chat', onRefer: () => setSaid(`Replying to: ${props.question}`) })}
      />
      <Text variant="caption" tone="muted">
        {said}
      </Text>
    </View>
  );
}

export const Playground: Story = {
  render: (args) => <Live {...args} />,
};

/** Pearcast's words: placing a clip in the timeline. */
export const PearcastWords: Story = {
  args: { question: 'Place it in the timeline?', preview: undefined, words: { done: 'Placed in the timeline' } },
  render: (args) => <Live {...args} />,
};

/** Someone who cannot change the thing sees the question, not the buttons. */
export const CannotUse: Story = {
  args: { canAnswer: false },
};

/** Use, then Undo; Not yet, then Ask again; and Reply from its right-click. */
export const AnswerAndReply: Story = {
  render: (args) => <Live {...args} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const page = within(canvasElement.ownerDocument.body);
    await userEvent.click(canvas.getByRole('button', { name: 'Use' }));
    await expect(canvas.getByText('Submitted to the group icon proposal')).toBeInTheDocument();
    await userEvent.click(canvas.getByText('Undo'));
    await userEvent.click(canvas.getByRole('button', { name: 'Not yet' }));
    await expect(canvas.getByText('Kept as a try')).toBeInTheDocument();
    await userEvent.click(canvas.getByText('Ask again'));
    fireEvent.contextMenu(canvas.getByLabelText('Submit to the group icon proposal?'), { clientX: 60, clientY: 30 });
    await userEvent.click(await page.findByRole('menuitem', { name: 'Reply' }));
    await waitFor(() => expect(canvas.getByText(/^Replying to:/)).toBeInTheDocument());
  },
};
