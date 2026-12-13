import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { useState } from 'react';
import { View } from 'react-native';
import { expect, userEvent, within } from 'storybook/test';
import { DeviceCarousel, DeviceMark, DeviceTile } from './Device';
import type { DeviceChoice } from './deviceKind';
import { Column, Showcase } from '@/stories/helpers';

const meta: Meta<typeof DeviceTile> = {
  title: 'Device',
  tags: ['use/people/presence', 'use/forms/choice', 'project/rkeychat'],
  component: DeviceTile,
  subcomponents: { DeviceMark, DeviceCarousel } as never,
  args: { name: 'MacBook Pro', kind: 'laptop', online: true },
  parameters: {
    docs: {
      description: {
        component:
          "One of your devices, the same everywhere a device is chosen or shown. `DeviceMark` is its solid icon on a raised pad with the peer list's own dot over the corner (green and glowing online, grey offline); this device is ringed instead. `DeviceTile` is the mark in a square with the name under it, cut at two lines: every tile the same square. `DeviceCarousel` is one wide card with arrows, for landing on one device among a few (a project's home base).",
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof DeviceTile>;

export const Playground: Story = {};

const DEVICES: DeviceChoice[] = [
  { key: 'here', name: 'This Mac', kind: 'desktop', online: true, here: true },
  { key: 'mbp', name: 'MacBook Pro', kind: 'laptop', online: false },
  { key: 'mini', name: 'Mac mini in the studio', kind: 'desktop', online: true },
  { key: 'zorin', name: 'Zorin box', kind: 'server', online: true },
  { key: 'phone', name: "Guy's iPhone", kind: 'phone', online: null },
];

export const States: Story = {
  name: 'This device, online, offline, not known',
  render: () => (
    <Column>
      <Showcase title="Marks">
        {DEVICES.map((d) => (
          <DeviceMark key={d.key} kind={d.kind} online={d.online} here={d.here} />
        ))}
      </Showcase>
      <Showcase title="Tiles: one square whatever the name">
        {DEVICES.map((d, i) => (
          <DeviceTile key={d.key} name={d.name} kind={d.kind} online={d.online} here={d.here} selected={i === 1} />
        ))}
      </Showcase>
    </Column>
  ),
};

function CarouselDemo() {
  const [value, setValue] = useState('mbp');
  return (
    <View style={{ width: 340 }}>
      <DeviceCarousel items={DEVICES.slice(0, 4)} value={value} onChange={setValue} testID="carousel" />
    </View>
  );
}

export const Carousel: Story = {
  name: 'Home base: flip through, land on one',
  render: () => <CarouselDemo />,
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    await expect(c.getByText('MacBook Pro')).toBeInTheDocument();
    await expect(c.getByText('Offline')).toBeInTheDocument();
    await userEvent.click(c.getByLabelText('Next device'));
    await expect(c.getByText('Mac mini in the studio')).toBeInTheDocument();
  },
};
