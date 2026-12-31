import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { useState } from 'react';
import { View } from 'react-native';
import { fn } from 'storybook/test';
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
          "The box alone: a pill of the person's 6 to 8 emoji (their most recent or most used, then the standard set) and **more** at its right end. It sits above its anchor, below when there is no room, inside the window. A pick closes it and sends the emoji (the heart as '+').",
      },
    },
  },
  args: { open: true, recent: ['🎉', '👀'], count: 8, onPick: fn(), onMore: fn(), onClose: fn() }, // emoji-ok: reaction content
  argTypes: { count: { control: { type: 'range', min: 6, max: 8, step: 1 } } },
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
