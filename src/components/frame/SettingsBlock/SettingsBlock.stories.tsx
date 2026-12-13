import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { View } from 'react-native';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';
import { SettingsBlock, SettingsRow } from './SettingsBlock';
import { Button } from '@/components/buttons/Button/Button';
import { SegmentedControl } from '@/components/buttons/SegmentedControl/SegmentedControl';
import { Text } from '@/components/foundations/Text/Text';
import { Toggle } from '@/components/buttons/Toggle/Toggle';
import { HostMark } from '@/components/people/HostMark/HostMark';
import { Column } from '@/stories/helpers';

const meta: Meta<typeof SettingsBlock> = {
  title: 'SettingsBlock',
  tags: ['use/settings', 'project/peardrive'],
  component: SettingsBlock,
  parameters: {
    docs: {
      description: {
        component:
          "PearDrive's settings look, for any app: a card per block with a visual cue, a title and a quiet blurb, and one line per setting (`SettingsRow`): label and hint at the left, the control at the right — a `Toggle`, a `SegmentedControl`, a value, a `Button`, or a chevron when the row opens something. `ProfileCard` is built from these.",
      },
    },
  },
  args: { title: 'This device', icon: 'setting-2-bold', description: 'its name and key' },
  decorators: [
    (Story) => (
      <View style={{ width: 460 }}>
        <Story />
      </View>
    ),
  ],
};
export default meta;
type Story = StoryObj<typeof SettingsBlock>;

function Live() {
  const [on, setOn] = useState(true);
  const [density, setDensity] = useState('comfortable');
  return (
    <>
      <SettingsRow
        label="Name"
        hint="How this device appears to others"
        control={
          <Text variant="label" weight="semibold">
            Sam's Mac
          </Text>
        }
        onPress={fn()}
      />
      <SettingsRow label="Workspace folder" control="~/Anjou" onPress={fn()} />
      <SettingsRow
        label="Can hold projects"
        hint="Keeps a copy of every project it is in"
        control={<Toggle value={on} onValueChange={setOn} accessibilityLabel="Can hold projects" />}
      />
      <SettingsRow
        label="Density"
        control={
          <SegmentedControl
            size="sm"
            options={[
              { value: 'compact', label: 'Compact' },
              { value: 'comfortable', label: 'Comfortable' },
            ]}
            value={density}
            onChange={setDensity}
          />
        }
        divider={false}
      />
    </>
  );
}

export const Playground: Story = {
  render: (args) => (
    <SettingsBlock {...args}>
      <Live />
    </SettingsBlock>
  ),
};

export const Variants: Story = {
  render: () => (
    <Column width={460}>
      <SettingsBlock title="This device" icon="setting-2-bold" description="its name and key">
        <Live />
      </SettingsBlock>
      <SettingsBlock
        title="Media"
        icon="image"
        description="pictures and GIFs to reply with"
        trailing={<Button size="sm" variant="ghost" label="Open" onPress={fn()} />}
      >
        <SettingsRow label="Cache" hint="Thumbnails kept on this device" control="184 MB" />
        <SettingsRow label="Clear the cache" icon="refresh" onPress={fn()} />
        <SettingsRow label="Remove the space" icon="close" destructive onPress={fn()} divider={false} />
      </SettingsBlock>
      <SettingsBlock title="Rules" description="when the bot speaks">
        <SettingsRow
          label="Wake on mention"
          control={<Toggle value onValueChange={fn()} accessibilityLabel="Wake on mention" />}
        />
        <SettingsRow label="Daily cap" control="40 messages" onPress={fn()} disabled />
        <SettingsRow label="Runtime" control="Claude, on Mac Mini" divider={false} />
      </SettingsBlock>
    </Column>
  ),
};

function Hosting() {
  const [host, setHost] = useState(false);
  const [announce, setAnnounce] = useState(true);
  return (
    <SettingsBlock title="Hosting" icon="crown" description="keep this Space open for the others">
      <SettingsRow
        label="Host this Space"
        hint="This device keeps it reachable while it is on"
        mark={<HostMark state={host ? 'online' : 'off'} size={20} />}
        control={<Toggle tone="gold" value={host} onValueChange={setHost} accessibilityLabel="Host this Space" />}
      />
      <SettingsRow
        label="Announce as host"
        hint="Others see the crown on your picture"
        revealWhen={host}
        control={<Toggle value={announce} onValueChange={setAnnounce} accessibilityLabel="Announce as host" />}
        divider={false}
      />
    </SettingsBlock>
  );
}

/** A row that only appears when its parent switch is on: it opens (about 280 ms) and folds away again. */
export const RevealedRow: Story = {
  name: 'A row that appears with its parent',
  render: () => (
    <Column width={460}>
      <Hosting />
    </Column>
  ),
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    const child = () => c.getByText('Announce as host');
    const openHeight = () => child().closest('[data-testid="settings-reveal"]')!.getBoundingClientRect().height;
    await expect(openHeight()).toBe(0);
    await userEvent.click(c.getByRole('switch', { name: 'Host this Space' }));
    await waitFor(() => expect(openHeight()).toBeGreaterThan(30), { timeout: 2000 });
    await userEvent.click(c.getByRole('switch', { name: 'Host this Space' }));
    await waitFor(() => expect(openHeight()).toBe(0), { timeout: 2000 });
  },
};
