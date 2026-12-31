import React, { useState } from 'react';
import { View } from 'react-native';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { SocialBar } from './SocialBar';
import { Showcase, Column } from '@/stories/helpers';
import { toggleLiked, type SocialCounts } from '@/utils/social';
import { Text } from '@/components/foundations/Text/Text';
import { toggleReaction, type Reaction } from '@/components/conversation/EmojiReactions/reactionsLogic';

// emoji-ok: reaction content (the demo reactions)

const meta: Meta<typeof SocialBar> = {
  title: 'Social/SocialBar',
  tags: ['use/conversation/reactions', 'use/conversation/comments'],
  component: SocialBar,
  parameters: {
    docs: {
      description: {
        component:
          '**The bar under a post or a file.** With `onReact` it is **Comment, the reactions, Share**: the comment mark with its number, then the emoji reactions every app has (`EmojiReactions` at the size a finger presses: each emoji given with its count, yours lit gold, and the add button, which opens the one emoji pill), then Share and anything in `extra`. `vertical` is the rail over a full-screen picture or video: there the reactions are one mark, the add icon with the total of all reactions under it, gold when one of them is yours; a press opens the same pill. Never a row of tools (Reply, Copy, Delete) under a post: those belong to a held comment. Without `onReact` it is the older bar, a lone heart (filled in the primary colour when the like is yours), Comment, Share. The bar keeps no numbers of its own: the app hands in `counts` and `reactions` and changes them.',
      },
    },
  },
  args: { counts: { likes: 12, liked: false, comments: 3 }, onLike: () => {}, onComment: () => {}, onShare: () => {} },
};
export default meta;
type Story = StoryObj<typeof SocialBar>;
export const Playground: Story = {};

const GIVEN: Reaction[] = [
  { c: '+', n: 12, me: true },
  { c: '😂', n: 3 }, // emoji-ok: reaction content
  { c: '🔥', n: 1 }, // emoji-ok: reaction content
];

/** A bar whose reactions change as you press, as an app would keep them. What was pressed is written under it. */
function Reacting({ vertical, start = GIVEN }: { vertical?: boolean; start?: Reaction[] }) {
  const [reactions, setReactions] = useState<Reaction[]>(start);
  const [said, setSaid] = useState('');
  const bar = (
    <SocialBar
      vertical={vertical}
      color={vertical ? '#fff' : undefined}
      counts={{ likes: 0, liked: false, comments: 48 }}
      reactions={reactions}
      onReact={(c) => {
        setReactions((r) => toggleReaction(r, c));
        setSaid(`Reacted: ${c}`);
      }}
      onComment={() => setSaid('Comment')}
      onShare={() => setSaid('Share')}
    />
  );
  return (
    <View style={{ gap: 8, paddingTop: vertical ? 0 : 70 }}>
      {vertical ? (
        <View className="h-96 w-56 items-end justify-end rounded-card bg-[#1d2733] p-4">{bar}</View>
      ) : (
        <View style={{ maxWidth: 420 }}>{bar}</View>
      )}
      <Text variant="caption" tone="muted">
        {said || 'Nothing pressed yet.'}
      </Text>
    </View>
  );
}

/**
 * Under a post, with reactions (`onReact`): Comment, the reactions and the add button, Share. No lone heart. A chip
 * gives that emoji or takes mine back; the add button opens the one emoji pill.
 */
export const WithReactions: Story = {
  render: () => <Reacting />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const page = within(canvasElement.ownerDocument.body);
    // the order: Comment, the reactions with the add button after them, Share. No Like, and no row of tools.
    await expect(
      canvas
        .getAllByRole('button')
        .map((b) => b.getAttribute('aria-label'))
        .filter(Boolean),
    ).toEqual(['Comment, 48', 'Heart, 12, yours', '😂, 3', '🔥, 1', 'React', 'Share']); // emoji-ok: reaction content
    await expect(canvas.queryByRole('button', { name: /^Like/ })).toBeNull();
    for (const tool of ['Reply', 'Copy', 'Delete'])
      await expect(canvas.queryByRole('button', { name: tool })).toBeNull();
    // large enough for a finger
    const chip = canvas.getByRole('button', { name: 'Heart, 12, yours' }).getBoundingClientRect();
    await expect(Math.round(chip.height)).toBe(30);
    // a chip takes mine back
    await userEvent.click(canvas.getByRole('button', { name: 'Heart, 12, yours' }));
    await expect(await canvas.findByRole('button', { name: 'Heart, 11' })).toBeInTheDocument();
    // the add button opens the one pill; a pick gives the emoji
    await userEvent.click(canvas.getByRole('button', { name: 'React' }));
    const pill = await page.findByRole('toolbar', { name: 'React' });
    await userEvent.click(within(pill).getByRole('button', { name: '🤔' })); // emoji-ok: reaction content
    await waitFor(() => expect(page.queryByRole('toolbar', { name: 'React' })).toBeNull());
    await expect(canvas.getByRole('button', { name: '🤔, 1, yours' })).toBeInTheDocument(); // emoji-ok: reaction content
    // with one chip more the bar is still one line: the add button stays beside the chips, never alone under them
    const middle = (name: string) => {
      const r = canvas.getByRole('button', { name }).getBoundingClientRect();
      return r.top + r.height / 2;
    };
    for (const name of ['React', 'Share', 'Heart, 11'])
      await expect(Math.abs(middle(name) - middle('Comment, 48'))).toBeLessThan(6);
    // Comment and Share still answer
    await userEvent.click(canvas.getByRole('button', { name: 'Comment, 48' }));
    await expect(canvas.getByText('Comment')).toBeInTheDocument();
    await userEvent.click(canvas.getByRole('button', { name: 'Share' }));
    await expect(canvas.getByText('Share')).toBeInTheDocument();
  },
};

/**
 * The rail over a full-screen picture, with reactions: one mark, the add icon with the total under it, gold when one
 * is mine. A press opens the same emoji pill beside it, inside the window.
 */
export const RailWithReactions: Story = {
  render: () => <Reacting vertical start={[{ c: '🔥', n: 1299 }]} />, // emoji-ok: reaction content
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const page = within(canvasElement.ownerDocument.body);
    const win = canvasElement.ownerDocument.defaultView!;
    await expect(canvas.getAllByRole('button').map((b) => b.getAttribute('aria-label'))).toEqual([
      'Comment, 48',
      'React, 1.2k',
      'Share',
    ]);
    const mark = canvas.getByRole('button', { name: 'React, 1.2k' });
    await expect(mark).toHaveAttribute('aria-pressed', 'false'); // none of them mine: white
    await userEvent.click(mark);
    const pill = await page.findByRole('toolbar', { name: 'React' });
    await waitFor(() => {
      const box = pill.getBoundingClientRect();
      expect(box.left).toBeGreaterThanOrEqual(0);
      expect(box.right).toBeLessThanOrEqual(win.innerWidth);
      expect(box.top).toBeGreaterThanOrEqual(0);
    });
    await userEvent.click(within(pill).getByRole('button', { name: 'Heart' }));
    await waitFor(() => expect(page.queryByRole('toolbar', { name: 'React' })).toBeNull());
    await expect(canvas.getByText('Reacted: +')).toBeInTheDocument();
    // one more, and now one is mine: gold
    await expect(canvas.getByRole('button', { name: 'React, 1.3k' })).toHaveAttribute('aria-pressed', 'true');
  },
};

/** Nobody has reacted yet: Comment, the add button alone, Share. On the rail: the mark with no number. */
export const NoReactionsYet: Story = {
  render: () => (
    <Column>
      <Showcase title="Under a post">
        <Reacting start={[]} />
      </Showcase>
      <Showcase title="On the rail">
        <Reacting vertical start={[]} />
      </Showcase>
    </Column>
  ),
};

function Live({ vertical }: { vertical?: boolean }) {
  const [c, setC] = useState<SocialCounts>({ likes: 1299, liked: false, comments: 48 });
  return (
    <SocialBar
      vertical={vertical}
      color={vertical ? '#fff' : undefined}
      counts={c}
      onLike={() => setC((v) => toggleLiked(v, !v.liked))}
      onComment={() => {}}
      onShare={() => {}}
    />
  );
}

/** The older bar, without `onReact`: a lone heart, Comment, Share. */
export const Variants: Story = {
  render: () => (
    <Column>
      <Showcase title="Nothing yet">
        <SocialBar
          counts={{ likes: 0, liked: false, comments: 0 }}
          onLike={() => {}}
          onComment={() => {}}
          onShare={() => {}}
        />
      </Showcase>
      <Showcase title="Liked, with numbers">
        <SocialBar
          counts={{ likes: 7, liked: true, comments: 2 }}
          onLike={() => {}}
          onComment={() => {}}
          onShare={() => {}}
        />
      </Showcase>
      <Showcase title="Large numbers (tap the heart)">
        <Live />
      </Showcase>
      <Showcase title="Numbers not read yet">
        <SocialBar onLike={() => {}} onComment={() => {}} onShare={() => {}} />
      </Showcase>
      <Showcase title="Nothing to like or comment on (counts null)">
        <SocialBar counts={null} onShare={() => {}} />
      </Showcase>
      <Showcase title="Vertical, over a picture">
        <View className="h-80 w-48 items-end justify-end rounded-card bg-[#1d2733] p-4">
          <Live vertical />
        </View>
      </Showcase>
    </Column>
  ),
};
