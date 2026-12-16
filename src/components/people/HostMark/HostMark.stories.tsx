import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';
import { View } from 'react-native';
import { expect, within } from 'storybook/test';
import { HostMark } from './HostMark';
import { Avatar } from '@/components/people/Avatar/Avatar';
import { StatusDot } from '@/components/feedback/Status/StatusDot';
import { Text } from '@/components/foundations/Text/Text';
import { Column, Showcase } from '@/stories/helpers';

const meta: Meta<typeof HostMark> = {
  title: 'HostMark',
  tags: ['use/people/role', 'use/people/presence'],
  component: HostMark,
  parameters: {
    docs: {
      description: {
        component:
          'The host\'s crown: the quick sign, on a person\'s picture, that they host the Space. Put it on an avatar with `<Avatar mark="host" />` (or `host-offline`); it sits on the top-right corner, about half the avatar\'s size, and never reaches the online dot at the bottom-right. **Gold** when the host is online, **grey** when offline: if every host shows grey at once, the trouble is probably this device\'s own connection. `state="off"` (grey, 45%) is the indicator beside a "Host this Space" switch that is off. The detailed mark, with the word, is `HostBadge`.',
      },
    },
  },
  args: { state: 'online', size: 20 },
};
export default meta;
type Story = StoryObj<typeof HostMark>;

export const Playground: Story = {};

/** An avatar with an online dot at the bottom-right, the way an app draws one. */
function Person({ size, mark, online }: { size: number; mark: 'host' | 'host-offline'; online: boolean }) {
  const dot = Math.max(6, Math.round(size * 0.24));
  return (
    <View style={{ alignItems: 'center', gap: 8 }}>
      <View style={{ width: size, height: size }}>
        <Avatar seed={`host-${size}`} size={size} label="SA" mark={mark} />
        {online ? (
          <View style={{ position: 'absolute', right: 0, bottom: 0 }}>
            <StatusDot tone="success" size={dot} />
          </View>
        ) : null}
      </View>
      <Text variant="caption" tone="muted">
        {size} px
      </Text>
    </View>
  );
}

export const OnAvatars: Story = {
  name: 'On avatars: gold and grey',
  render: () => (
    <Column>
      <Showcase title="Host online: gold" className="gap-10 pt-4">
        {[30, 42, 78].map((s) => (
          <Person key={s} size={s} mark="host" online />
        ))}
      </Showcase>
      <Showcase title="Host offline: grey" className="gap-10 pt-4">
        {[30, 42, 78].map((s) => (
          <Person key={s} size={s} mark="host-offline" online={false} />
        ))}
      </Showcase>
    </Column>
  ),
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    await expect(c.getAllByLabelText('Host')).toHaveLength(3);
    await expect(c.getAllByLabelText('Host, offline')).toHaveLength(3);
  },
};

export const States: Story = {
  name: 'Online, offline, off',
  render: () => (
    <Showcase>
      <HostMark state="online" />
      <HostMark state="offline" />
      <HostMark state="off" />
    </Showcase>
  ),
};

/** An avatar given no size still lays the crown out: on its default size, in its top-right corner. */
export const NoAvatarSize: Story = {
  name: 'An avatar with no size',
  render: () => (
    <View style={{ padding: 16 }}>
      <Avatar seed="no-size" mark="host" />
    </View>
  ),
  play: async ({ canvasElement }) => {
    const crown = within(canvasElement).getByLabelText('Host');
    const box = crown.getBoundingClientRect();
    await expect(box.width).toBeGreaterThan(4);
    await expect(Number.isFinite(box.top)).toBe(true);
  },
};
