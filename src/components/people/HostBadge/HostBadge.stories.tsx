import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';
import { View } from 'react-native';
import { expect, within } from 'storybook/test';
import { HostBadge } from './HostBadge';
import { Avatar } from '@/components/people/Avatar/Avatar';
import { Text } from '@/components/foundations/Text/Text';
import { Column, Showcase } from '@/stories/helpers';

const meta: Meta<typeof HostBadge> = {
  title: 'HostBadge',
  tags: ['use/people/role'],
  component: HostBadge,
  parameters: {
    docs: {
      description: {
        component:
          'The detailed host mark: a gold pill with a small black crown and the word HOST. For detailed pages and a person\'s list of Spaces; everywhere else the crown on the picture (`Avatar mark="host"`) is the quick sign. It never wraps.',
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof HostBadge>;

export const Playground: Story = {};

const SPACES = [
  { name: 'Family photos', host: true },
  { name: 'Podcast drafts', host: false },
  { name: 'Studio archive', host: true },
];

export const InAListOfSpaces: Story = {
  name: "In a person's list of Spaces",
  render: () => (
    <Column width={320}>
      <Showcase title="Alone">
        <HostBadge />
      </Showcase>
      <View style={{ gap: 10 }}>
        {SPACES.map((s) => (
          <View key={s.name} style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <Avatar seed={s.name} size={30} mark={s.host ? 'host' : undefined} />
            <Text variant="body" weight="semibold" style={{ flex: 1 }} numberOfLines={1}>
              {s.name}
            </Text>
            {s.host ? <HostBadge /> : null}
          </View>
        ))}
      </View>
      <View style={{ width: 40 }}>
        <HostBadge />
      </View>
    </Column>
  ),
  play: async ({ canvasElement }) => {
    // Even squeezed into 40 px, the word stays on one line.
    for (const badge of within(canvasElement).getAllByLabelText('Host')) {
      if (!badge.textContent?.includes('HOST')) continue;
      await expect(badge.getBoundingClientRect().height).toBeLessThan(22);
    }
  },
};
