import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { useState } from 'react';
import { View } from 'react-native';
import { expect, fireEvent, userEvent, waitFor, within } from 'storybook/test';
import { ContextMenu, referenceItems } from '@/components/buttons/ContextMenu/ContextMenu';
import { Text } from '@/components/foundations/Text/Text';
import { Icon } from '@/icons/Icon';
import { Composer } from './Composer';
import { MessageList } from './MessageList';
import { RefChips } from './RefChip';
import { RefDrag, RefDrop } from './RefDrag';
import { addRef, hasRef, removeRef, withAbout, type ChatRef } from './refsLogic';
import type { ChatMessage } from './types';

const meta: Meta<typeof RefChips> = {
  title: 'Chat/References',
  tags: ['use/conversation/chat', 'project/studio'],
  component: RefChips,
  parameters: {
    docs: {
      description: {
        component:
          "**Reply to anything**: the things on screen a message is about. A thing is sent to the chat (its right-click's **Send to chat**, a drag, a click while the microphone listens) and waits above the field as a chip: its picture, its name, a quiet line; the thing itself stays outlined until the message is sent or the chip is taken out. Sent, the chips ride on the message. A **double click** on a chip (a double tap) goes back to the thing, as does **Show in place** on its right-click. A reference is a `ChatRef` (`subject`, `kind`, `label`, `detail`, `preview`, `data`); it travels in a drag as `REF_MIME` (`application/x-pearkit-ref`), never mixed with files. `withAbout(text, refs)` writes the `[About: …]` lines the agent reads.",
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof RefChips>;

const THINGS: (ChatRef & { icon: 'users-three-solid' | 'heart-solid' | 'play-solid' })[] = [
  { subject: 'pearkit:icon/group', kind: 'icon', label: 'group', detail: 'Icon', icon: 'users-three-solid' },
  { subject: 'pearkit:icon/heart-bold', kind: 'icon', label: 'heart-bold', detail: 'Icon', icon: 'heart-solid' },
  {
    subject: 'pearcast:clip/7#t=41,58',
    kind: 'clip',
    label: '0:41 to 0:58',
    detail: 'Clip · Hearing, take 2',
    icon: 'play-solid',
  },
];

const ME = { id: 'me', name: 'You' };

function Scene() {
  const [refs, setRefs] = useState<ChatRef[]>([]);
  const [text, setText] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [shown, setShown] = useState('');
  const [agentSaw, setAgentSaw] = useState('');
  const show = (r: ChatRef) => setShown(r.subject);
  return (
    <View style={{ flexDirection: 'row', gap: 16, minHeight: 420 }}>
      <View style={{ width: 150, gap: 10 }}>
        <Text variant="overline">Things</Text>
        {THINGS.map((t) => (
          <RefDrag key={t.subject} reference={t}>
            <ContextMenu
              accessibilityLabel={t.label}
              held={hasRef(refs, t.subject) || shown === t.subject}
              onDoublePress={() => show(t)}
              items={() => referenceItems({ onRefer: () => setRefs((r) => addRef(r, t)), onShow: () => show(t) })}
              style={{ flexDirection: 'row', alignItems: 'center', gap: 8, padding: 8 }}
            >
              <Icon name={t.icon} size={20} />
              <Text variant="caption" numberOfLines={1}>
                {t.label}
              </Text>
            </ContextMenu>
          </RefDrag>
        ))}
        <Text variant="micro" tone="subtle">
          {shown ? `Shown in place: ${shown}` : 'Right-click or drag a thing.'}
        </Text>
      </View>
      <View className="flex-1 overflow-hidden rounded-xl border border-overlay/10" style={{ maxWidth: 420 }}>
        <RefDrop
          onRef={(r) => setRefs((rs) => addRef(rs, r))}
          hint={(over) =>
            over === 'ref' ? (
              <View className="absolute inset-0 items-center justify-center rounded-xl border-2 border-dashed border-primary bg-primary/10">
                <Text weight="semibold">Drop to talk about it</Text>
              </View>
            ) : null
          }
        >
          <MessageList messages={messages} currentUserId="me" onOpenRef={show} className="flex-1" />
          <Composer
            value={text}
            onChangeText={setText}
            refs={refs}
            onRemoveRef={(r) => setRefs((rs) => removeRef(rs, r.subject))}
            onOpenRef={show}
            onSend={() => {
              setMessages((m) => [...m, { id: String(m.length + 1), author: ME, ts: Date.now(), text, refs }]);
              setAgentSaw(withAbout(text, refs));
              setRefs([]);
              setText('');
            }}
          />
        </RefDrop>
        {agentSaw ? (
          <View className="border-t border-overlay/10 px-3 py-2">
            <Text variant="micro" tone="subtle">
              What the agent reads:
            </Text>
            <Text variant="micro" tone="muted">
              {agentSaw}
            </Text>
          </View>
        ) : null}
      </View>
    </View>
  );
}

export const Playground: Story = {
  render: () => <Scene />,
};

/** The chips alone, as they wait above the field. */
export const Chips: Story = {
  args: { refs: THINGS, onRemove: () => {}, onOpen: () => {} },
  render: (args) => (
    <View style={{ width: 320 }}>
      <RefChips {...args} />
    </View>
  ),
};

/** Send to chat, write, send: the reference rides on the message; a double click on it shows the thing. */
export const SendAThing: Story = {
  render: () => <Scene />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const page = within(canvasElement.ownerDocument.body);
    fireEvent.contextMenu(canvas.getByLabelText('group'), { clientX: 30, clientY: 60 });
    await userEvent.click(await page.findByRole('menuitem', { name: 'Send to chat' }));
    await waitFor(() => expect(canvas.getByLabelText(/^group, Icon/)).toBeInTheDocument());
    await userEvent.type(canvas.getByPlaceholderText('Message'), 'Make it rounder.');
    await userEvent.click(canvas.getByRole('button', { name: 'Send' }));
    await waitFor(() => expect(canvas.getByText('Make it rounder.')).toBeInTheDocument());
    await expect(canvas.getByText(/\[About: the icon "group", Icon\]/)).toBeInTheDocument();
    fireEvent.dblClick(canvas.getByLabelText(/^group, Icon/));
    await expect(canvas.getByText('Shown in place: pearkit:icon/group')).toBeInTheDocument();
  },
};
