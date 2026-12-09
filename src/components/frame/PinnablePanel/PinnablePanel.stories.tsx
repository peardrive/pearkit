import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { useState } from 'react';
import { Pressable, View } from 'react-native';
import { expect, userEvent, within } from 'storybook/test';
import { PinnablePanel } from './PinnablePanel';
import { PinButton, PIN_WORDS } from '@/components/buttons/PinButton/PinButton';
import { Text } from '@/components/foundations/Text/Text';
import { cn } from '@/utils/cn';

const meta: Meta<typeof PinnablePanel> = {
  title: 'PinnablePanel',
  tags: ['use/window', 'use/conversation/chat', 'project/studio'],
  component: PinnablePanel,
  parameters: {
    docs: {
      description: {
        component:
          "A side panel that can be pinned: lift and float. Following what is open, it sits set into the page (darker, an inner shadow, flush to the edge). Pinned, it lifts out: a 12px margin all round, rounded corners, a drop shadow, a little higher and lighter. The change springs, or is immediate under reduced motion. Its box keeps its size, so the page beside it never moves. Put a `PinButton` in its header and `PIN_WORDS.note` under the title while pinned. Pearkit Studio's chat panel uses it.",
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof PinnablePanel>;

const ITEMS = ['Switch', 'SegmentedControl', 'Menu', 'link-solid'];

function Scene() {
  const [pinned, setPinned] = useState(false);
  const [open, setOpen] = useState('Switch');
  const [held, setHeld] = useState('Switch');
  const [marks, setMarks] = useState<string[]>([]);
  const title = pinned ? held : open;
  return (
    <View
      className="flex-row overflow-hidden rounded-xl border border-overlay/10 bg-background"
      style={{ width: 720, height: 380 }}
    >
      <View className="gap-1 border-r border-overlay/[0.06] p-2" style={{ width: 150 }}>
        {ITEMS.map((t) => (
          <Pressable
            key={t}
            accessibilityRole="button"
            accessibilityLabel={`Open ${t}`}
            onPress={() => {
              setOpen(t);
              if (pinned) setMarks((m) => [...m, t].slice(-2));
            }}
            className={cn('rounded-md px-2 py-1.5', open === t && 'bg-overlay/[0.08]')}
          >
            <Text variant="body-sm" tone={open === t ? 'foreground' : 'muted'}>
              {t}
            </Text>
          </Pressable>
        ))}
      </View>
      <View className="flex-1 gap-2 p-4">
        <Text variant="body" weight="bold">
          {open}
        </Text>
        <View className="flex-1 items-center justify-center rounded-xl border border-dashed border-overlay/10">
          <Text variant="caption" tone="subtle">
            the component, drawn
          </Text>
        </View>
      </View>
      <PinnablePanel pinned={pinned} style={{ width: 280 }}>
        <View className="flex-row items-center gap-2 border-b border-overlay/[0.06] px-3 py-2.5">
          <View className="min-w-0 flex-1">
            <Text variant="body-sm" weight="bold" numberOfLines={1}>
              {title}
            </Text>
            <Text variant="micro" tone="subtle">
              {pinned ? PIN_WORDS.note : 'Changes with what you open'}
            </Text>
          </View>
          <PinButton
            pinned={pinned}
            onPinnedChange={(p) => {
              setPinned(p);
              if (p) setHeld(open);
              else setMarks([]);
            }}
          />
        </View>
        <View className="flex-1 gap-2 p-3">
          <Text variant="caption" style={{ alignSelf: 'flex-end' }}>
            Make the knob a bit rounder.
          </Text>
          <Text variant="caption" tone="muted">
            Rounder knob, 2px more radius.
          </Text>
          {marks.map((m, i) => (
            <Text key={i} variant="micro" tone="subtle" style={{ alignSelf: 'center' }}>
              Now looking at {m}
            </Text>
          ))}
        </View>
      </PinnablePanel>
    </View>
  );
}

export const Playground: Story = { render: () => <Scene /> };

/** Press the pin: the panel lifts out of the page; move between items and it stays. */
export const LiftAndFloat: Story = {
  name: 'Lift and float',
  render: () => <Scene />,
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    await userEvent.click(c.getByRole('button', { name: 'Pin' }));
    await expect(c.getByText(PIN_WORDS.note)).toBeTruthy();
    await userEvent.click(c.getByRole('button', { name: 'Open Menu' }));
    await expect(c.getByText('Now looking at Menu')).toBeTruthy();
    await userEvent.click(c.getByRole('button', { name: 'Pinned' }));
    await expect(c.getByText('Changes with what you open')).toBeTruthy();
  },
};
