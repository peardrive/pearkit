import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { useState } from 'react';
import { View } from 'react-native';
import { expect, fireEvent, userEvent, waitFor, within } from 'storybook/test';
import { Text } from '@/components/foundations/Text/Text';
import { Icon } from '@/icons/Icon';
import { ContextMenu, referenceItems } from './ContextMenu';

const meta: Meta<typeof ContextMenu> = {
  title: 'ContextMenu',
  tags: ['use/conversation/chat', 'use/forms/choice', 'project/studio'],
  component: ContextMenu,
  parameters: {
    docs: {
      description: {
        component:
          'A right-click menu that fits the thing clicked ("reply to anything"). Wrap the thing and give it its items: `referenceItems` makes the standard ones, **Send to chat** (an arrow pointing right) outside a chat, **Reply** inside one, **Show in place**, and **Use this** only when the app has a place for the thing, then Copy and the app\'s own items after a line. A long press opens it on a phone, the Menu key or Shift+F10 from the keyboard. The thing keeps a clear outline while the menu is open, and after, while `held` (it waits above the chat\'s field). A double click goes to the thing.',
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof ContextMenu>;

const THINGS = [
  { id: 'group', label: 'group', icon: 'users-three-solid' as const },
  { id: 'heart', label: 'heart-bold', icon: 'heart-solid' as const },
  { id: 'budget', label: 'budget-2027.csv', icon: 'document-solid' as const },
];

function Scene({ withUse = false }: { withUse?: boolean }) {
  const [sent, setSent] = useState<string[]>([]);
  const [last, setLast] = useState('Right-click a thing.');
  return (
    <View style={{ gap: 16, padding: 8 }}>
      <View style={{ flexDirection: 'row', gap: 12 }}>
        {THINGS.map((t) => (
          <ContextMenu
            key={t.id}
            accessibilityLabel={t.label}
            held={sent.includes(t.id)}
            onDoublePress={() => setLast(`Shown in place: ${t.label}`)}
            items={() =>
              referenceItems({
                onRefer: () => {
                  setSent((s) => (s.includes(t.id) ? s : [...s, t.id]));
                  setLast(`Sent to chat: ${t.label}`);
                },
                onShow: () => setLast(`Shown in place: ${t.label}`),
                onUse: withUse ? () => setLast(`Used: ${t.label}`) : undefined,
                onCopy: () => setLast(`Copied: ${t.label}`),
                copyLabel: 'Copy name',
              })
            }
            style={{ width: 96, alignItems: 'center', gap: 6, padding: 10 }}
          >
            <Icon name={t.icon} size={28} />
            <Text variant="caption" tone="muted" numberOfLines={1}>
              {t.label}
            </Text>
          </ContextMenu>
        ))}
      </View>
      <View style={{ gap: 4 }}>
        <Text variant="caption">{last}</Text>
        {sent.length ? (
          <Text variant="caption" tone="muted">
            Waiting above the field: {sent.join(', ')}. Its outline stays until it is sent or taken out.
          </Text>
        ) : null}
        {sent.length ? (
          <Text variant="caption" tone="primary-text" onPress={() => setSent([])}>
            Send the message
          </Text>
        ) : null}
      </View>
      <View style={{ maxWidth: 360 }}>
        <Text variant="overline">Inside the chat</Text>
        <View className="rounded-2xl bg-pane px-3 py-2" style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
          <Text>Four solid circles, </Text>
          <ContextMenu
            radius={3}
            accessibilityLabel="settled like marbles"
            items={referenceItems({
              where: 'chat',
              onRefer: () => setLast('Replying to: settled like marbles'),
              onCopy: () => setLast('Copied the words'),
            })}
          >
            <Text>settled like marbles</Text>
          </ContextMenu>
          <Text>, so the group reads as people.</Text>
        </View>
      </View>
    </View>
  );
}

export const Playground: Story = {
  render: () => <Scene />,
};

/** An app with a place for the thing (Studio's proposals, Pearcast's timeline) adds Use this. */
export const WithUse: Story = {
  render: () => <Scene withUse />,
};

/** Right-click, Send to chat: the thing stays outlined; a double click shows it in place. */
export const SendToChat: Story = {
  render: () => <Scene />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const page = within(canvasElement.ownerDocument.body);
    const group = canvas.getByLabelText('group');
    fireEvent.contextMenu(group, { clientX: 40, clientY: 40 });
    const menu = await page.findByRole('menu');
    await expect(within(menu).queryByRole('menuitem', { name: 'Use this' })).toBeNull();
    await userEvent.click(within(menu).getByRole('menuitem', { name: 'Send to chat' }));
    await waitFor(() => expect(page.queryByRole('menu')).toBeNull());
    await expect(canvas.getByText('Sent to chat: group')).toBeInTheDocument();
    fireEvent.dblClick(group);
    await expect(canvas.getByText('Shown in place: group')).toBeInTheDocument();
  },
};
