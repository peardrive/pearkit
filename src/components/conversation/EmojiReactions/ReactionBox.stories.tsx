import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { useState } from 'react';
import { View } from 'react-native';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';
import { Button } from '@/components/buttons/Button/Button';
import { ReactionBox } from './ReactionBox';

// emoji-ok: reaction content (the demo recents)

const meta: Meta<typeof ReactionBox> = {
  title: 'EmojiReactions/ReactionBox',
  tags: ['use/conversation/reactions'],
  component: ReactionBox,
  parameters: {
    docs: {
      description: {
        component:
          "The box alone: the one emoji pill (`EmojiPill`: seven emoji, the person's most recent or most used first, then the standard set; the ones in `reactions` that are mine lit gold) and at its end the `emoji-add` button, which puts every emoji with a search (`EmojiEvery`) in the pill's place. It sits above its anchor, below when there is no room, inside the window and above the keyboard. A pick closes it and sends the emoji (the heart as '+'). A press outside, Escape or the system's way back steps back: from every emoji to the pill, from the pill to closed. `more={false}` leaves the last button out.",
      },
    },
  },
  args: {
    open: true,
    recent: ['🎉', '👀'],
    reactions: [{ c: '+', n: 2, me: true }],
    more: true,
    onPick: fn(),
    onClose: fn(),
  }, // emoji-ok: reaction content
  argTypes: { count: { table: { disable: true } }, onMore: { table: { disable: true } } },
};
export default meta;
type Story = StoryObj<typeof ReactionBox>;

export const Playground: Story = {
  render: function Render(args) {
    const [open, setOpen] = useState(args.open);
    return (
      <View style={{ paddingTop: 120 }}>
        <Button label={open ? 'Close' : 'Open'} onPress={() => setOpen((o) => !o)} />
        <ReactionBox
          {...args}
          open={open}
          anchor={{ x: 40, y: 120, width: 80, height: 32 }}
          onClose={() => {
            args.onClose();
            setOpen(false);
          }}
        />
      </View>
    );
  },
};

/** Opened and closed from a button, as the stories under this one use it. */
function Opened(args: React.ComponentProps<typeof ReactionBox>) {
  const [open, setOpen] = useState(args.open);
  return (
    <View style={{ paddingTop: 120 }}>
      <Button label={open ? 'Close' : 'Open'} onPress={() => setOpen((o) => !o)} />
      <ReactionBox
        {...args}
        open={open}
        anchor={{ x: 40, y: 120, width: 80, height: 32 }}
        onClose={() => {
          args.onClose();
          setOpen(false);
        }}
      />
    </View>
  );
}

/** The steps back: every emoji, Escape, the pill, Escape, closed. A pick sends the emoji and closes. */
export const StepsBack: Story = {
  render: (args) => <Opened {...args} />,
  play: async ({ args, canvasElement }) => {
    const page = within(canvasElement.ownerDocument.body);
    const pill = await page.findByTestId('reaction-emoji');
    await expect(within(pill).getByRole('button', { name: 'Heart' })).toHaveAttribute('aria-pressed', 'true');
    await expect(within(pill).getAllByRole('button')[0]).toHaveAccessibleName('🎉'); // emoji-ok: reaction content
    await userEvent.click(within(pill).getByRole('button', { name: 'More emoji' }));
    await expect(await page.findByTestId('reaction-emoji-all')).toBeInTheDocument();
    await userEvent.keyboard('{Escape}');
    await expect(await page.findByTestId('reaction-emoji')).toBeInTheDocument();
    await expect(args.onClose).not.toHaveBeenCalled();
    // a press outside does the same, one step at a time
    await userEvent.click(page.getByRole('button', { name: 'More emoji' }));
    await page.findByTestId('reaction-emoji-all');
    await userEvent.click(page.getByRole('button', { name: 'Close the reactions' }));
    await expect(await page.findByTestId('reaction-emoji')).toBeInTheDocument();
    await expect(args.onClose).not.toHaveBeenCalled();
    await userEvent.click(page.getByTestId('reaction-quick-0'));
    await waitFor(() => expect(page.queryByTestId('reaction-emoji')).toBeNull());
    await expect(args.onPick).toHaveBeenCalledWith('🎉'); // emoji-ok: reaction content
    await expect(args.onClose).toHaveBeenCalledTimes(1);
  },
};

/** `more={false}`: the seven, and no button for the rest. */
export const SevenOnly: Story = {
  args: { more: false },
  render: (args) => <Opened {...args} />,
  play: async ({ canvasElement }) => {
    const page = within(canvasElement.ownerDocument.body);
    const pill = await page.findByTestId('reaction-emoji');
    await expect(within(pill).getAllByRole('button')).toHaveLength(7);
    await expect(within(pill).queryByRole('button', { name: 'More emoji' })).toBeNull();
  },
};
