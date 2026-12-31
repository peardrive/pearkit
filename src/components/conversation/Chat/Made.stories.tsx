import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { useState } from 'react';
import { View } from 'react-native';
import { expect, fireEvent, userEvent, waitFor, within } from 'storybook/test';
import { referenceItems } from '@/components/buttons/ContextMenu/ContextMenu';
import { toggleReaction } from '@/components/conversation/EmojiReactions/reactionsLogic';
import { FolderTabs } from '@/components/frame/FolderTabs/FolderTabs';
import { Text } from '@/components/foundations/Text/Text';
import { AgentMark } from './AgentMark';
import { Composer } from './Composer';
import { FilesGrid } from './FilesGrid';
import { MadeTile } from './MadeTile';
import { madeRef, type ChatMade } from './madeLogic';
import { addRef, hasRef, removeRef, type ChatRef } from './refsLogic';

const meta: Meta<typeof MadeTile> = {
  title: 'Chat/MadeTile',
  tags: ['use/conversation/chat', 'project/studio'],
  component: MadeTile,
  parameters: {
    docs: {
      description: {
        component:
          "**What an agent makes is a message with a picture**: its picture and its name, no paragraph. Under it: the reactions it was given and the add button (`EmojiReactions`), nothing else. **Reply, Copy and Delete are lines of its right-click menu** (a long press on a phone); Delete asks first. Without a `menu` the tile builds that menu from `onReply`, `copy` and `onDelete`; with one it is used as given. **No Use button on the tile**: Use is on the same menu (**Use this**), and only where the app has a place for the thing (Studio's proposal, Pearcast's timeline); used, it shows a check. Reply makes it the next reference (`madeRef`), which is how iterating works. Beside Chat, the **Files** tab (`FilesGrid` in `FolderTabs`) is a grid of everything made, newest first, with no buttons: right-click for Send to chat, Show in place, Use this.",
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof MadeTile>;

/** A drawing of some circles, as a made icon's picture. */
const circles = (cs: number[][]) =>
  `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="96" height="96" fill="#ECEAF3">${cs
      .map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`)
      .join('')}</svg>`,
  )}`;

const START: ChatMade[] = [
  {
    id: 'marbles',
    kind: 'icon',
    label: 'group · marbles',
    preview: circles([
      [7, 14, 4.2],
      [15, 9, 3.6],
      [16.5, 16.5, 3],
      [10, 6.5, 2.4],
    ]),
    reactions: [{ c: '+', n: 2 }],
  },
  {
    id: 'three',
    kind: 'icon',
    label: 'group · three',
    preview: circles([
      [12, 8, 3.4],
      [6.5, 16, 3.4],
      [17.5, 16, 3.4],
    ]),
  },
  {
    id: 'row',
    kind: 'icon',
    label: 'group · row',
    preview: circles([
      [6, 15, 3],
      [12, 11, 4],
      [18, 15, 3],
    ]),
    reactions: [{ c: '🤔', n: 1 }], // emoji-ok: reaction content
  },
];

function Scene({ withPlace = true, startTab = 'chat' }: { withPlace?: boolean; startTab?: string }) {
  const [made, setMade] = useState<ChatMade[]>(() => START.map((m, i) => ({ ...m, at: Date.now() - i * 120_000 })));
  const [refs, setRefs] = useState<ChatRef[]>([]);
  const [text, setText] = useState('');
  const [tab, setTab] = useState(startTab);
  const [said, setSaid] = useState('');
  const update = (id: string, f: (m: ChatMade) => ChatMade) =>
    setMade((all) => all.map((m) => (m.id === id ? f(m) : m)));
  const use = (m: ChatMade) => {
    setMade((all) => all.map((x) => ({ ...x, used: x.id === m.id })));
    setSaid(`Submitted to the group icon proposal: ${m.label}`);
  };
  const reply = (m: ChatMade) => setRefs((r) => addRef(r, madeRef(m)));
  return (
    <View style={{ maxWidth: 600, minHeight: 440 }}>
      <FolderTabs
        tabs={[
          { value: 'chat', label: 'Chat' },
          { value: 'files', label: 'Files', count: made.length },
        ]}
        value={tab}
        onChange={setTab}
      >
        {tab === 'chat' ? (
          <View style={{ gap: 10, padding: 12, minHeight: 300 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <AgentMark size={16} />
              <Text variant="micro" weight="semibold" tone="subtle">
                Opus 5.5
              </Text>
            </View>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
              {made.map((m) => (
                <MadeTile
                  key={m.id}
                  made={m}
                  held={hasRef(refs, `made:${m.id}`)}
                  menu={() =>
                    referenceItems({
                      where: 'chat',
                      onRefer: () => reply(m),
                      onUse: withPlace ? () => use(m) : undefined,
                      onCopy: () => setSaid(`Copied ${m.label}`),
                    })
                  }
                  onReact={(c) => update(m.id, (x) => ({ ...x, reactions: toggleReaction(x.reactions, c) }))}
                  onReply={() => reply(m)}
                  copy={() => setSaid(`Copied ${m.label}`)}
                />
              ))}
            </View>
            <Text variant="caption" tone="muted">
              {said}
            </Text>
          </View>
        ) : (
          <View style={{ minHeight: 300 }}>
            <FilesGrid
              made={made}
              held={(m) => hasRef(refs, `made:${m.id}`)}
              onDoublePress={(m) => setSaid(`Shown in place: ${m.label}`)}
              menuFor={(m) =>
                referenceItems({
                  onRefer: () => reply(m),
                  onShow: () => setSaid(`Shown in place: ${m.label}`),
                  onUse: withPlace ? () => use(m) : undefined,
                })
              }
            />
            <Text variant="caption" tone="muted" className="px-3 pb-2">
              {said}
            </Text>
          </View>
        )}
      </FolderTabs>
      <Composer
        value={text}
        onChangeText={setText}
        refs={refs}
        onRemoveRef={(r) => setRefs((rs) => removeRef(rs, r.subject))}
        onSend={() => {
          setRefs([]);
          setText('');
        }}
      />
    </View>
  );
}

export const Playground: Story = {
  render: () => <Scene />,
};

/** The Files tab: everything made, newest first, right-click only. */
export const FilesTab: Story = {
  render: () => <Scene startTab="files" />,
};

/** An app with no place for the thing: no Use this anywhere; a made thing is just a message. */
export const NoPlace: Story = {
  render: () => <Scene withPlace={false} />,
};

/** React with a heart; right-click, Use this: it shows a check; Reply, on the same menu, makes it the next reference. */
export const ReactUseReply: Story = {
  render: () => <Scene />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const page = within(canvasElement.ownerDocument.body);
    await userEvent.click(canvas.getAllByRole('button', { name: 'React' })[1]!);
    await userEvent.click(
      within(await page.findByRole('toolbar', { name: 'React' })).getByRole('button', { name: 'Heart' }),
    );
    await waitFor(() => expect(canvas.getAllByRole('button', { name: 'Heart, 1, yours' })).toHaveLength(1));
    // under a tile: its reactions and the add button, no row of tools
    for (const tool of ['Reply', 'Copy', 'Delete'])
      await expect(canvas.queryByRole('button', { name: tool })).toBeNull();
    fireEvent.contextMenu(canvas.getByLabelText('group · three'), { clientX: 200, clientY: 120 });
    const menu = await page.findByRole('menu');
    await expect(within(menu).queryByRole('menuitem', { name: 'Send to chat' })).toBeNull();
    await userEvent.click(within(menu).getByRole('menuitem', { name: 'Use this' }));
    await waitFor(() => expect(canvas.getByLabelText('group · three, used')).toBeInTheDocument());
    fireEvent.contextMenu(canvas.getByLabelText('group · marbles'), { clientX: 120, clientY: 120 });
    await userEvent.click(within(await page.findByRole('menu')).getByRole('menuitem', { name: 'Reply' }));
    await waitFor(() => expect(canvas.getByRole('button', { name: 'Take out group · marbles' })).toBeInTheDocument());
  },
};

/** Tiles with no `menu` of their own: the tile builds it from `onReply`, `copy` and `onDelete`. */
function OwnMenu() {
  const [made, setMade] = useState<ChatMade[]>(START);
  const [said, setSaid] = useState('');
  return (
    <View style={{ gap: 10, padding: 12, minHeight: 320, maxWidth: 600 }}>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
        {made.map((m) => (
          <MadeTile
            key={m.id}
            made={m}
            onReact={(c) =>
              setMade((all) =>
                all.map((x) => (x.id === m.id ? { ...x, reactions: toggleReaction(x.reactions, c) } : x)),
              )
            }
            onReply={() => setSaid(`Reply to ${m.label}`)}
            copy={() => setSaid(`Copied ${m.label}`)}
            onDelete={() => setMade((all) => all.filter((x) => x.id !== m.id))}
          />
        ))}
      </View>
      <Text variant="caption" tone="muted">
        {said}
      </Text>
    </View>
  );
}

/**
 * No `menu` passed: the right-click has Reply, Copy and Delete, made from `onReply`, `copy` and `onDelete`. Delete
 * asks in a window first: Keep leaves the thing, Delete takes it away.
 */
export const ReplyCopyDeleteOnTheMenu: Story = {
  render: () => <OwnMenu />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const page = within(canvasElement.ownerDocument.body);
    const menu = async () => {
      fireEvent.contextMenu(canvas.getByLabelText('group · three'), { clientX: 200, clientY: 120 });
      return within(await page.findByRole('menu'));
    };
    await expect((await menu()).getAllByRole('menuitem').map((el) => el.textContent)).toEqual([
      'Reply',
      'Copy',
      'Delete',
    ]);
    await userEvent.click(page.getByRole('menuitem', { name: 'Copy' }));
    await expect(await canvas.findByText('Copied group · three')).toBeInTheDocument();
    await waitFor(() => expect(page.queryByRole('menu')).toBeNull());
    await userEvent.click((await menu()).getByRole('menuitem', { name: 'Reply' }));
    await expect(await canvas.findByText('Reply to group · three')).toBeInTheDocument();
    await waitFor(() => expect(page.queryByRole('menu')).toBeNull());
    // Delete asks first
    await userEvent.click((await menu()).getByRole('menuitem', { name: 'Delete' }));
    await expect(await page.findByText('Delete group · three?')).toBeInTheDocument();
    await expect(canvas.getByLabelText('group · three')).toBeInTheDocument();
    await userEvent.click(page.getByRole('button', { name: 'Keep' }));
    await waitFor(() => expect(page.queryByText('Delete group · three?')).toBeNull());
    await expect(canvas.getByLabelText('group · three')).toBeInTheDocument();
    await waitFor(() => expect(page.queryByRole('menu')).toBeNull());
    await userEvent.click((await menu()).getByRole('menuitem', { name: 'Delete' }));
    await userEvent.click(await page.findByRole('button', { name: 'Delete' }));
    await waitFor(() => expect(canvas.queryByLabelText('group · three')).toBeNull());
    await expect(canvas.getByLabelText('group · marbles')).toBeInTheDocument();
  },
};
