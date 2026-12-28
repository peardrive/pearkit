import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect, useState } from 'react';
import { View } from 'react-native';
import { fn } from 'storybook/test';
import { NetworkStatusCard, type NetworkStatusCardAction } from './NetworkStatusCard';
import { Switch } from '@/components/buttons/Switch/Switch';
import { Text } from '@/components/foundations/Text/Text';
import { SidebarSurface } from '@/stories/helpers';

const meta: Meta<typeof NetworkStatusCard> = {
  title: 'NetworkStatusCard',
  tags: ['use/people/presence', 'use/feedback/status', 'project/peardrop'],
  component: NetworkStatusCard,
  parameters: {
    docs: {
      description: {
        component:
          'P2P network summary for the sidebar footer: state dot, peer count, live rates, an optional DHT endpoint row and a pause/resume action. `compact` renders just the dot (with a tooltip) for the collapsed rail.',
      },
    },
  },
  argTypes: {
    state: { control: 'inline-radio', options: ['connected', 'connecting', 'offline'] },
    showConnection: { control: 'boolean' },
    showPeers: { control: 'boolean' },
    showRates: { control: 'boolean' },
    showAction: { control: 'boolean' },
  },
  args: {
    state: 'connected',
    peers: 3,
    upload: '1.2 MB/s',
    download: '3.8 MB/s',
    showConnection: true,
    showPeers: true,
    showRates: true,
    showAction: true,
  },
};
export default meta;
type Story = StoryObj<typeof NetworkStatusCard>;

const STOP_STEPS = 5;
const STOP_STEP_MS = 700;

function NetworkStatusCardDemo(args: React.ComponentProps<typeof NetworkStatusCard>) {
  const [compact, setCompact] = useState(false);
  const [paused, setPaused] = useState(false);
  const [pausing, setPausing] = useState(false);
  const [done, setDone] = useState(0);

  useEffect(() => {
    if (!pausing) return;
    if (done >= STOP_STEPS) {
      setPausing(false);
      setPaused(true);
      setDone(0);
      return;
    }
    const t = setTimeout(() => setDone((d) => d + 1), STOP_STEP_MS);
    return () => clearTimeout(t);
  }, [pausing, done]);

  const action: NetworkStatusCardAction = pausing
    ? {
        label: `Pausing ${Math.min(done + 1, STOP_STEPS)} of ${STOP_STEPS}…`,
        icon: 'pause',
        busy: true,
        progress: done / STOP_STEPS,
      }
    : paused
      ? { label: 'Resume all transfers', icon: 'play', onPress: () => setPaused(false) }
      : {
          label: 'Pause all transfers',
          icon: 'pause',
          onPress: () => {
            setDone(0);
            setPausing(true);
          },
        };

  return (
    <View className="gap-4">
      <View className="w-[236px] gap-2 rounded-xl border border-overlay/[0.08] bg-overlay/[0.04] p-3">
        <Text variant="overline" tone="subtle">
          Controls
        </Text>
        <View className="flex-row items-center justify-between gap-2">
          <Text variant="body-sm" weight="medium">
            Compact view
          </Text>
          <Switch value={compact} onValueChange={setCompact} size="sm" accessibilityLabel="Compact view" />
        </View>
      </View>
      <SidebarSurface>
        {compact ? (
          <View className="w-full items-center">
            <NetworkStatusCard {...args} compact />
          </View>
        ) : (
          <NetworkStatusCard
            {...args}
            action={action}
            upload={paused ? 0 : args.upload}
            download={paused ? 0 : args.download}
          />
        )}
      </SidebarSurface>
    </View>
  );
}

export const Playground: Story = {
  args: {
    dht: { hostname: 'dht.peardrive.org', fallbackCount: 2, onCopy: fn(), onSettings: fn() },
  },
  render: (args) => <NetworkStatusCardDemo {...args} />,
};
