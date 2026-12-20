import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { useState } from 'react';
import { View } from 'react-native';
import { expect, fireEvent, userEvent, waitFor, within } from 'storybook/test';
import { toggleReaction, type Reaction } from '@/components/conversation/EmojiReactions/reactionsLogic';
import { Text } from '@/components/foundations/Text/Text';
import { Chat, CHAT_ROOM, CHAT_SIDEBAR, type ChatProps } from './Chat';
import { askWords, HOLD_MS } from './heldLogic';
import { WorkLine } from './WorkLine';
import { addRef, removeRef, type ChatRef } from './refsLogic';
import type { ChatMade } from './madeLogic';
import type { ChatAuthor, ChatMessage, ChatReaction } from './types';

const ME: ChatAuthor = { id: 'me', name: 'You' };
const AGENT: ChatAuthor = { id: 'opus', name: 'Opus 5.5', agent: true };

const circles = (cs: number[][]) =>
  `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="96" height="96" fill="#ECEAF3">${cs
      .map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`)
      .join('')}</svg>`,
  )}`;
const MARBLES = circles([
  [7, 14, 4.2],
  [15, 9, 3.6],
  [16.5, 16.5, 3],
  [10, 6.5, 2.4],
]);
const THREE = circles([
  [12, 8, 3.4],
  [6.5, 16, 3.4],
  [17.5, 16, 3.4],
]);

const ICON: ChatRef = { subject: 'pearkit:icon/group', kind: 'icon', label: 'group', detail: 'Icon', preview: MARBLES };

const t0 = Date.now() - 10 * 60_000;
const START: ChatMessage[] = [
  { id: '1', author: ME, ts: t0, text: 'Draw me a "group" icon, a few ways.', refs: [ICON] },
  {
    id: '2',
    author: AGENT,
    ts: t0 + 30_000,
    text: 'Which feel should it have?',
    options: [
      { id: 'soft', label: 'Soft', detail: 'Round, settled, friendly' },
      { id: 'crisp', label: 'Crisp', detail: 'Even circles in a row' },
    ],
  },
  {
    id: '3',
    author: AGENT,
    ts: t0 + 90_000,
    text: 'Two tries:',
    made: [
      { id: 'marbles', kind: 'icon', label: 'group · marbles', preview: MARBLES, reactions: [{ c: '+', n: 1 }] },
      { id: 'three', kind: 'icon', label: 'group · three', preview: THREE },
    ],
  },
  {
    id: '4',
    author: AGENT,
    ts: t0 + 120_000,
    text: '',
    approval: {
      question: 'Submit to the group icon proposal?',
      preview: MARBLES,
      words: { done: 'Submitted to the group icon proposal' },
    },
  },
];

const toChat = (rs: Reaction[]): ChatReaction[] => rs.map((r) => ({ emoji: r.c, count: r.n, mine: r.me }));
const fromChat = (rs: ChatReaction[] = []): Reaction[] => rs.map((r) => ({ c: r.emoji, n: r.count, me: r.mine }));

function Live(props: Partial<ChatProps> & { start?: ChatMessage[] }) {
  const { start = START, ...rest } = props;
  const [messages, setMessages] = useState<ChatMessage[]>(start);
  const [refs, setRefs] = useState<ChatRef[]>([]);
  const [said, setSaid] = useState('');
  const change = (id: string, f: (m: ChatMessage) => ChatMessage) =>
    setMessages((all) => all.map((m) => (m.id === id ? f(m) : m)));
  return (
    <View style={{ gap: 6 }}>
      <View
        className="overflow-hidden rounded-card border border-overlay/[0.08] bg-background"
        style={{ width: 420, height: 640 }}
      >
        <Chat
          me={ME}
          messages={messages}
          refs={refs}
          onAddRef={(r) => setRefs((rs) => addRef(rs, r))}
          onRemoveRef={(r) => setRefs((rs) => removeRef(rs, r.subject))}
          onOpenRef={(r) => setSaid(`Shown in place: ${r.label}`)}
          onSend={(text, sent) => {
            setMessages((m) => [
              ...m,
              {
                id: String(m.length + 1),
                author: ME,
                ts: Date.now(),
                text,
                refs: sent.refs,
                re: sent.replyTo ? [sent.replyTo] : undefined,
              },
            ]);
            setRefs([]);
          }}
          onReact={(id, c) =>
            change(id, (m) => ({ ...m, reactions: toChat(toggleReaction(fromChat(m.reactions), c)) }))
          }
          onReactMade={(id, made, c) =>
            change(id, (m) => ({
              ...m,
              made: m.made?.map((x: ChatMade) =>
                x.id === made.id ? { ...x, reactions: toggleReaction(x.reactions, c) } : x,
              ),
            }))
          }
          onChoose={(id, option) => change(id, (m) => ({ ...m, chosen: option }))}
          onUseMade={(made, id) => {
            change(id, (m) => ({ ...m, made: m.made?.map((x) => ({ ...x, used: x.id === made.id })) }));
            setSaid(`Submitted: ${made.label}`);
          }}
          onApprove={(id, choice) =>
            change(id, (m) => ({ ...m, approval: m.approval && { ...m.approval, answer: choice } }))
          }
          onAttach={(kind) => setSaid(`Add: ${kind}`)}
          onDelete={(id) => setMessages((all) => all.filter((m) => m.id !== id))}
          {...rest}
        />
      </View>
      <View style={{ minHeight: 18 }}>
        {said ? <span style={{ font: '12px system-ui', color: 'gray' }}>{said}</span> : null}
      </View>
    </View>
  );
}

const meta: Meta<typeof Chat> = {
  title: 'Chat/Chat',
  tags: ['use/conversation/chat', 'project/studio', 'project/rkeychat'],
  component: Chat,
  parameters: {
    docs: {
      description: {
        component:
          "**The whole chat**, for an app that wants it without placing the pieces. A message at rest is its words and, on its bottom right edge, the reactions it was given: nothing else. A hold (a touch screen) or a plain click (a pointer) opens it (`HeldMessage`): its author over it, one line of emoji, then a small list: when it was posted, Reply, Copy, Details (a whole page, `MessageDetails`), Delete (asked in the same list). Around the messages: an agent's options as buttons; what it made as pictures (`MadeTile`, Use only on the right-click and only with `onUseMade`); its approval ask as a one-line card; and the `Composer` with the references waiting above the field, what an agent is doing on its top edge (`workLine`, a `WorkLine`), the add button inside it, the microphone (with `transcribe`; `askMicrophone` asks the system first) and Send, which turns into Stop while `busy`. `features` switches what it shows (`CHAT_SIDEBAR`, `CHAT_ROOM`, or `chatFeatures({...})`); `tools: 'under'` is the older way, the tools under every message. It keeps only what is being written and answered: the messages, the references and the network are the app's.",
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof Chat>;

export const Playground: Story = {
  render: (args) => <Live {...args} />,
};

/** Before anything is said: things to say first, on my side. */
export const Starters: Story = {
  render: () => (
    <Live
      start={[]}
      emptyText="Ask about the component on screen."
      starters={['What could be simpler here?', 'Draw me an icon for this']}
    />
  ),
};

/** A room: times, days, roomier. */
export const Room: Story = {
  render: () => <Live features={CHAT_ROOM} />,
};

/** An answer is coming: Send is Stop until something is typed; someone is writing. */
export const Busy: Story = {
  render: () => <Live features={CHAT_SIDEBAR} busy onStop={() => {}} typing={['Opus 5.5']} />,
};

/** Choose an option, react, Use, Reply on a made thing, send: the reference rides on the message. */
export const AConversation: Story = {
  render: () => <Live />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const page = within(canvasElement.ownerDocument.body);
    await userEvent.click(canvas.getByRole('radio', { name: /^Soft/ }));
    await waitFor(() => expect(canvas.getByRole('radio', { name: /^Soft/ })).toBeChecked());
    await userEvent.click(canvas.getByRole('button', { name: 'Use' }));
    await expect(canvas.getByText('Submitted to the group icon proposal')).toBeInTheDocument();
    fireEvent.contextMenu(canvas.getByLabelText('group · three'), { clientX: 200, clientY: 300 });
    await userEvent.click(await page.findByRole('menuitem', { name: 'Reply' }));
    await waitFor(() => expect(canvas.getByRole('button', { name: 'Take out group · three' })).toBeInTheDocument());
    await userEvent.type(canvas.getByPlaceholderText('Message'), 'Rounder, like this one.');
    await userEvent.click(canvas.getByRole('button', { name: 'Send' }));
    await waitFor(() => expect(canvas.getByText('Rounder, like this one.')).toBeInTheDocument());
    await expect(canvas.queryByRole('button', { name: 'Take out group · three' })).toBeNull();
  },
};

/** Opens the message that has these words: a click here, a hold on a touch screen. */
/** Opens a message as the person would: a click with a pointer, a hold where the first pointer is a finger. */
const hold = async (canvasElement: HTMLElement, words: string | RegExp) => {
  const page = within(canvasElement.ownerDocument.body);
  const target = within(canvasElement).getByText(words);
  if (globalThis.matchMedia?.('(pointer: coarse)').matches) {
    await userEvent.pointer({ keys: '[MouseLeft>]', target });
    await new Promise((r) => setTimeout(r, HOLD_MS + 150));
    await userEvent.pointer({ keys: '[/MouseLeft]', target });
  } else await userEvent.click(target);
  await page.findByTestId('held-message');
  return page;
};
const letGo = (canvasElement: HTMLElement) =>
  waitFor(() => expect(within(canvasElement.ownerDocument.body).queryByTestId('held-message')).toBeNull());

/**
 * A message at rest has nothing under it. A click (a hold on a touch screen) opens it: an emoji given rests on its
 * bottom right edge, and a press there takes it back; Reply puts it over the field.
 */
export const HeldTools: Story = {
  render: () => <Live features={CHAT_ROOM} start={START.slice(0, 2)} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    // nothing under a message
    for (const name of ['Reply', 'Copy', 'Delete'])
      await expect(canvas.queryAllByRole('button', { name })).toHaveLength(0);
    let page = await hold(canvasElement, 'Draw me a "group" icon, a few ways.');
    await expect(within(page.getByTestId('held-who')).getByText('You')).toBeInTheDocument();
    await userEvent.click(page.getByRole('button', { name: 'Heart' }));
    await letGo(canvasElement);
    const chip = await canvas.findByRole('button', { name: 'Heart, 1, yours' });
    await userEvent.click(chip);
    await waitFor(() => expect(canvas.queryByRole('button', { name: 'Heart, 1, yours' })).toBeNull());
    page = await hold(canvasElement, 'Draw me a "group" icon, a few ways.');
    await userEvent.click(page.getByRole('menuitem', { name: 'Reply' }));
    await letGo(canvasElement);
    await expect(canvas.getByText('Replying to You')).toBeInTheDocument();
  },
};

/** Delete, one kind (`onDelete`), on my own message only: the list asks once, then it is gone. */
export const DeleteMine: Story = {
  render: () => <Live />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    let page = await hold(canvasElement, 'Which feel should it have?');
    await expect(page.queryByRole('menuitem', { name: 'Delete' })).toBeNull(); // not mine
    await userEvent.click(page.getByRole('button', { name: 'Back' }));
    await letGo(canvasElement);
    page = await hold(canvasElement, 'Draw me a "group" icon, a few ways.');
    await userEvent.click(page.getByRole('menuitem', { name: 'Delete' }));
    await expect(page.getByText('Delete this message?')).toBeInTheDocument();
    await expect(canvas.getByText('Draw me a "group" icon, a few ways.')).toBeInTheDocument();
    await userEvent.click(page.getByRole('menuitem', { name: 'Delete' }));
    await waitFor(() => expect(canvas.queryByText('Draw me a "group" icon, a few ways.')).toBeNull());
  },
};

/**
 * The older way (`features.tools: 'under'`): the reactions given, one emoji button, Reply, Copy and Delete under
 * every message. Delete under my own message only: the first press asks, the second deletes.
 */
export const ToolsUnder: Story = {
  render: () => <Live features={{ tools: 'under' }} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getAllByRole('button', { name: 'Delete' })).toHaveLength(1);
    await userEvent.click(canvas.getByRole('button', { name: 'Delete' }));
    await expect(canvas.getByText('Draw me a "group" icon, a few ways.')).toBeInTheDocument();
    await userEvent.click(canvas.getByRole('button', { name: 'Press again to delete' }));
    await waitFor(() => expect(canvas.queryByText('Draw me a "group" icon, a few ways.')).toBeNull());
    await expect(within(canvasElement.ownerDocument.body).queryByTestId('held-message')).toBeNull();
  },
};

/**
 * What an agent is doing rests on the field's top edge (`workLine`): a few words while it works, and when it asks
 * before it goes on, the question with Refuse and Allow.
 */
export const AgentAtWork: Story = {
  render: () => {
    const Room = () => {
      const [asks, setAsks] = useState(true);
      return (
        <Live
          features={CHAT_ROOM}
          busy
          onStop={() => {}}
          workLine={
            asks ? (
              <WorkLine words={askWords('Bash')} onRefuse={() => setAsks(false)} onAllow={() => setAsks(false)} />
            ) : (
              <WorkLine words="Running tests" />
            )
          }
        />
      );
    };
    return <Room />;
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('Run a command?')).toBeInTheDocument();
    await userEvent.click(canvas.getByRole('button', { name: 'Allow' }));
    await expect(canvas.getByText('Running tests')).toBeInTheDocument();
  },
};

/** The three add buttons (`features.addLook`): the Dock stack, the small list, the familiar menu. Ask which. */
export const AddLooks: Story = {
  render: () => (
    <View style={{ flexDirection: 'row', gap: 16, flexWrap: 'wrap' }}>
      {(['stack', 'list', 'menu'] as const).map((addLook) => (
        <View key={addLook} style={{ gap: 4 }}>
          <span style={{ font: '600 12px system-ui', color: 'gray' }}>addLook: {addLook}</span>
          <Live start={START.slice(0, 1)} features={{ addLook }} />
        </View>
      ))}
    </View>
  ),
};

const LONG = Array.from({ length: 14 }, (_, i) => `Line ${i + 1} of a long post that folds.`).join('\n\n');
const ROOM_LOOK: ChatMessage[] = [
  { id: 'n1', author: ME, ts: t0, text: 'Asking @agent and @you to look at this.' },
  { id: 'n2', author: AGENT, ts: t0 + 30_000, text: 'Here is the link I meant.' },
  { id: 'n3', author: AGENT, ts: t0 + 60_000, text: LONG },
];

/** @names drawn by the app (`renderText`): the reader's own in gold. */
function names(text: string) {
  const parts = text.split(/(@\w+)/g);
  if (parts.length === 1) return null;
  return parts.map((p, i) =>
    p.startsWith('@') ? (
      <Text key={i} weight="bold" tone={p === '@you' ? 'gold' : 'primary-text'}>
        {p}
      </Text>
    ) : (
      p
    ),
  );
}

/**
 * A room's look, all from Pearkit: names drawn by the app (`renderText`), a block under the words (`below`), a long
 * post folded (`foldLines`), and the field, microphone and Send one height (`composerSize="lg"`, 44, under the dock's
 * 48) with a darker field (`fieldClassName`). With files waiting (`sendable`), Send is ready with no words.
 */
export const RoomLook: Story = {
  render: () => {
    const Room = () => {
      const [sent, setSent] = useState(0);
      return (
        <View style={{ gap: 6 }}>
          <View
            className="overflow-hidden rounded-card border border-overlay/[0.08] bg-background"
            style={{ width: 420, height: 600 }}
          >
            <Chat
              me={ME}
              features={CHAT_ROOM}
              messages={ROOM_LOOK}
              onSend={() => setSent((n) => n + 1)}
              onReact={() => {}}
              renderText={(t) => names(t)}
              below={(m) =>
                m.id === 'n2' ? (
                  <View className="mt-1.5 rounded-md border border-overlay/[0.10] bg-inset p-2">
                    <Text variant="caption" weight="semibold">
                      A link's card
                    </Text>
                    <Text variant="micro" tone="muted">
                      The app's own block, under the words
                    </Text>
                  </View>
                ) : null
              }
              foldLines={5}
              composerSize="lg"
              fieldClassName="bg-background"
              sendable
              onAttach={() => {}}
            />
          </View>
          <span style={{ font: '12px system-ui', color: 'gray' }}>Sent: {sent}</span>
        </View>
      );
    };
    return <Room />;
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('@you')).toBeInTheDocument();
    await expect(canvas.getByText("A link's card")).toBeInTheDocument();
    await userEvent.click(await canvas.findByRole('button', { name: 'Show more' }));
    await expect(canvas.getByRole('button', { name: 'Show less' })).toBeInTheDocument();
    const send = canvas.getByRole('button', { name: 'Send' });
    await expect(send).toBeEnabled();
    await userEvent.click(send);
    await expect(canvas.getByText('Sent: 1')).toBeInTheDocument();
    const box = send.getBoundingClientRect();
    await expect(Math.round(box.height)).toBe(44);
    await expect(Math.round(box.width)).toBe(44);
  },
};

const FRIEND: ChatAuthor = { id: 'friend', name: 'A friend' };
const MY_AGENT: ChatAuthor = { id: 'my-agent', name: 'My agent', agent: true, onBehalfOf: 'me' };
const ROOM: ChatMessage[] = [
  { id: 'r1', author: FRIEND, ts: t0, text: 'This one nobody has any more.', lost: true },
  { id: 'r2', author: FRIEND, ts: t0 + 20_000, text: 'Still answering it, though.', re: ['r1'] },
  { id: 'r3', author: ME, ts: t0 + 40_000, text: 'Mine: for me, or for everyone.' },
  { id: 'r4', author: MY_AGENT, ts: t0 + 60_000, text: "My agent's: it counts as mine." },
];

/**
 * Two kinds of delete (the owner, 2026-12-16): for me (anyone, any message, this device only) and for everyone (its
 * author, the person an agent works for, the room's owner). A message every person deleted is lost: its place and
 * its replies stay, its words do not.
 */
export const DeleteKinds: Story = {
  render: () => {
    const Room = () => {
      const [messages, setMessages] = useState<ChatMessage[]>(ROOM);
      return (
        <View
          className="overflow-hidden rounded-card border border-overlay/[0.08] bg-background"
          style={{ width: 420, height: 560 }}
        >
          <Chat
            me={ME}
            features={CHAT_ROOM}
            messages={messages}
            onSend={() => {}}
            onReact={() => {}}
            onDeleteForMe={(id) => setMessages((all) => all.filter((m) => m.id !== id))}
            onDeleteForEveryone={(id) =>
              setMessages((all) => all.map((m) => (m.id === id ? { ...m, text: '', redacted: true } : m)))
            }
          />
        </View>
      );
    };
    return <Room />;
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getAllByText('Message lost').length).toBeGreaterThanOrEqual(2); // in place, and in the quote
    const kinds = (page: ReturnType<typeof within>) =>
      page.getAllByRole('menuitem').map((el: HTMLElement) => el.getAttribute('aria-label'));
    // the friend's reply: for me only
    let page = await hold(canvasElement, 'Still answering it, though.');
    await userEvent.click(page.getByRole('menuitem', { name: 'Delete' }));
    await expect(kinds(page)).toEqual(['For me', 'Keep']);
    await userEvent.click(page.getByRole('menuitem', { name: 'Keep' }));
    await userEvent.click(page.getByRole('button', { name: 'Back' }));
    await letGo(canvasElement);
    // my agent's counts as mine: both kinds
    page = await hold(canvasElement, "My agent's: it counts as mine.");
    await userEvent.click(page.getByRole('menuitem', { name: 'Delete' }));
    await expect(kinds(page)).toEqual(['For me', 'For everyone', 'Keep']);
    await userEvent.keyboard('{Escape}');
    await userEvent.keyboard('{Escape}');
    await letGo(canvasElement);
    // mine, for everyone
    page = await hold(canvasElement, 'Mine: for me, or for everyone.');
    await userEvent.click(page.getByRole('menuitem', { name: 'Delete' }));
    await userEvent.click(page.getByRole('menuitem', { name: 'For everyone' }));
    await waitFor(() => expect(canvas.queryByText('Mine: for me, or for everyone.')).toBeNull());
    await expect(canvas.getByText('Message removed')).toBeInTheDocument();
    // a lost message keeps its place and nothing to delete
    page = await hold(canvasElement, 'Message removed');
    await expect(kinds(page)).toEqual(['Reply']);
  },
};

const NAME_LINE: ChatMessage[] = [
  { id: 'w1', author: FRIEND, ts: t0, text: 'A person: their mark and name over the run, in their own colour.' },
  {
    id: 'w2',
    author: FRIEND,
    ts: t0 + 10_000,
    text: 'The second of the run has no name line, and runs the full width.',
  },
  { id: 'w3', author: AGENT, ts: t0 + 30_000, text: 'An agent: its mark, and its name in the primary.' },
  { id: 'w4', author: ME, ts: t0 + 50_000, text: 'Mine: on the right, no name line.' },
];

/**
 * Name line (the owner, 2026-12-16, "More words on the screen"): no avatar column; the first message of a run has a
 * small line with the author's mark (18) and name in their colour; the bubbles reach the whole width; the words are
 * 10% bigger (`textScale: 1.1`). A message's tools are the same set as in every other look.
 */
export const NameLine: Story = {
  render: () => (
    <View
      className="overflow-hidden rounded-card border border-overlay/[0.08] bg-background"
      style={{ width: 420, height: 560 }}
    >
      <Chat
        me={ME}
        features={{ ...CHAT_ROOM, avatars: 'line', textScale: 1.1 }}
        messages={NAME_LINE}
        onSend={() => {}}
        onReact={() => {}}
        onAuthorPress={() => {}}
      />
    </View>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('button', { name: "Open A friend's profile" })).toBeInTheDocument();
    await expect(canvas.getByRole('button', { name: "Open Opus 5.5's profile" })).toBeInTheDocument();
    await expect(canvas.queryByRole('button', { name: "Open You's profile" })).toBeNull();
    await expect(canvas.getAllByText('A friend')).toHaveLength(1); // once for the run of two
    const words = canvas.getByText('A person: their mark and name over the run, in their own colour.');
    await expect(getComputedStyle(words).fontSize).toBe('15.4px');
  },
};
