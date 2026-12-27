import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { View } from 'react-native';
import { fn } from 'storybook/test';
import { NetworkStatusCard } from './NetworkStatusCard';
import { KeyValueRow } from '@/components/frame/KeyValueList/KeyValueList';
import { SidebarSurface } from '@/stories/helpers';

const meta: Meta<typeof NetworkStatusCard> = {
  title: 'NetworkStatusCard',
  tags: ['use/people/presence', 'use/feedback/status', 'project/peardrop'],
  component: NetworkStatusCard,
  parameters: {
    docs: {
      description: {
        component:
          'P2P network summary for the sidebar footer: state dot, peer count, live rates and a pause/resume action. `compact` renders just the dot (with a tooltip) for the collapsed rail.',
      },
    },
  },
  argTypes: { state: { control: 'inline-radio', options: ['connected', 'connecting', 'offline'] } },
  args: { state: 'connected', peers: 3, upload: '1.2 MB/s', download: '3.8 MB/s' },
  decorators: [
    (Story) => (
      <SidebarSurface>
        <Story />
      </SidebarSurface>
    ),
  ],
};
export default meta;
type Story = StoryObj<typeof NetworkStatusCard>;
export const Playground: Story = {};
export const PauseResume: Story = {
  name: 'Pause / resume',
  render: (args) => {
    const [paused, setPaused] = useState(false);
    return (
      <NetworkStatusCard
        {...args}
        paused={paused}
        onPausedChange={setPaused}
        upload={paused ? 0 : 1258291}
        download={paused ? 0 : 3984588}
      />
    );
  },
};
export const States: Story = {
  render: () => (
    <View className="gap-3">
      <NetworkStatusCard state="connected" peers={3} upload="1.2 MB/s" download="3.8 MB/s" />
      <NetworkStatusCard state="connecting" peers={0} action={null} />
      <NetworkStatusCard state="offline" action={{ label: 'Reconnect', icon: 'refresh', onPress: fn() }} />
    </View>
  ),
};
export const Compact: Story = {
  args: { compact: true },
  decorators: [
    (Story) => (
      <View className="w-[52px] items-center">
        <Story />
      </View>
    ),
  ],
};

/** Sample details: what an app might keep out of the card until asked for. */
const sampleDetails = (
  <View className="w-full">
    <KeyValueRow label="Received" value="1.4 GB" />
    <KeyValueRow label="Sent" value="320 MB" />
    <KeyValueRow label="Network" value="Public DHT" divider={false} />
  </View>
);

/** An arrow on the status row unfolds `details` above it. */
export const Details: Story = {
  args: { details: sampleDetails },
};

export const DetailsOpen: Story = {
  name: 'Details (open)',
  args: { details: sampleDetails, defaultDetailsOpen: true },
};

/** In the icon rail, pressing the dot opens the details in a popover beside it. */
export const CompactDetails: Story = {
  name: 'Compact with details',
  args: { compact: true, details: sampleDetails },
  decorators: [
    (Story) => (
      <View className="w-[52px] items-center">
        <Story />
      </View>
    ),
  ],
};
