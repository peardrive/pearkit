import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect, useRef, useState } from 'react';
import { View } from 'react-native';
import { fn } from 'storybook/test';
import { Button } from './Button';
import { IconButton } from '@/components/buttons/IconButton/IconButton';
import { Text } from '@/components/foundations/Text/Text';
import { iconNames } from '@/icons/registry';
import { colorTokenNames } from '@/theme/tokens';
import { Column, Showcase } from '@/stories/helpers';

const meta: Meta<typeof Button> = {
  title: 'Button',
  tags: ['use/actions'],
  component: Button,
  parameters: {
    docs: {
      description: {
        component:
          'Text button with optional leading/trailing icons. Variants come straight from the PearDrop design: **primary** (Send, Copy Link), **secondary** (Receive, Save QR), **subtle** (Pause all transfers), **ghost** and **danger** (Stop sharing). Omit `label` for a square icon-only button.',
      },
    },
  },
  argTypes: {
    variant: { control: 'inline-radio', options: ['primary', 'secondary', 'subtle', 'ghost', 'danger'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    icon: { control: 'select', options: [undefined, ...iconNames] },
    iconRight: { control: 'select', options: [undefined, ...iconNames] },
    progress: { control: { type: 'range', min: 0, max: 1, step: 0.01 } },
    progressTone: { control: 'select', options: colorTokenNames },
  },
  args: { label: 'Send', variant: 'primary', size: 'lg', icon: 'arrow-up', glow: true, onPress: fn() },
};
export default meta;
type Story = StoryObj<typeof Button>;

export const Playground: Story = {};

export const Variants: Story = {
  render: () => (
    <Column>
      <Showcase title="Variants">
        <Button variant="primary" icon="arrow-up" label="Send" glow size="lg" />
        <Button variant="secondary" icon="arrow-down" label="Receive" size="lg" />
        <Button variant="subtle" icon="pause" label="Pause all transfers" size="sm" />
        <Button variant="ghost" icon="more" label="More" />
        <Button variant="danger" icon="stop-circle" label="Stop sharing" />
      </Showcase>
      <Showcase title="Sizes">
        <Button variant="primary" size="sm" icon="copy" label="Small" />
        <Button variant="primary" size="md" icon="copy" label="Medium" />
        <Button variant="primary" size="lg" icon="copy" label="Large" />
      </Showcase>
      <Showcase title="Icon only">
        <Button variant="primary" size="lg" icon="arrow-up" accessibilityLabel="Send" />
        <Button variant="secondary" size="lg" icon="arrow-down" accessibilityLabel="Receive" />
        <Button variant="subtle" size="md" icon="add" accessibilityLabel="Add" />
      </Showcase>
      <Showcase title="States">
        <Button variant="primary" label="Disabled" disabled />
        <Button variant="secondary" label="Loading" loading />
        <Button variant="secondary" label="Trailing icon" iconRight="chevron-right" />
      </Showcase>
      <Showcase title="Progress">
        <Button variant="subtle" icon="pause" label="Pausing 3 of 5…" progress={0.4} />
        <Button
          variant="subtle"
          icon="trash-solid"
          label="Removing 2 of 4 files…"
          progress={0.5}
          progressTone="danger"
        />
      </Showcase>
    </Column>
  ),
};

/** `fill` splits a row evenly — the sidebar's Send / Receive pair and the share-link actions. */
export const FillRow: Story = {
  name: 'Filling a row',
  render: () => (
    <View className="w-[212px] flex-row gap-2">
      <Button variant="primary" size="lg" glow fill icon="arrow-up" label="Send" />
      <Button variant="secondary" size="lg" fill icon="arrow-down" label="Receive" />
    </View>
  ),
};

const STEP_MS = 600;

function StepsControl({ steps, onChange }: { steps: number; onChange: (steps: number) => void }) {
  return (
    <View className="flex-row items-center gap-1.5">
      <Text variant="caption" tone="muted">
        Steps
      </Text>
      <IconButton
        icon="player-minus"
        size="sm"
        variant="subtle"
        accessibilityLabel="Fewer steps"
        disabled={steps <= 1}
        onPress={() => onChange(steps - 1)}
      />
      <Text variant="body-sm" weight="semibold" className="w-6 text-center">
        {steps}
      </Text>
      <IconButton
        icon="player-plus"
        size="sm"
        variant="subtle"
        accessibilityLabel="More steps"
        disabled={steps >= 20}
        onPress={() => onChange(steps + 1)}
      />
    </View>
  );
}

function StartStop({ running, onPress }: { running: boolean; onPress: () => void }) {
  return (
    <Button
      variant={running ? 'secondary' : 'primary'}
      size="sm"
      icon={running ? 'stop-solid' : 'play-solid'}
      label={running ? 'Stop' : 'Start'}
      accessibilityLabel={running ? 'Stop' : 'Start'}
      onPress={onPress}
    />
  );
}

function DynamicProgress() {
  const [steps, setSteps] = useState(5);
  const [running, setRunning] = useState(false);
  const [progress, setProgress] = useState(0);
  const progressRef = useRef(0);

  useEffect(() => {
    if (!running) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = now - last;
      last = now;
      const next = Math.min(1, progressRef.current + dt / (steps * STEP_MS));
      progressRef.current = next;
      setProgress(next);
      if (next >= 1) {
        setRunning(false);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [running, steps]);

  const changeSteps = (next: number) => {
    setSteps(Math.min(20, Math.max(1, next)));
    setRunning(false);
    setProgress(0);
    progressRef.current = 0;
  };

  const toggle = () => {
    if (running) {
      setRunning(false);
      setProgress(0);
      progressRef.current = 0;
    } else {
      if (progressRef.current >= 1) {
        progressRef.current = 0;
        setProgress(0);
      }
      setRunning(true);
    }
  };

  const step = Math.min(steps, Math.floor(progress * steps) + 1);

  return (
    <View className="w-[260px] gap-3">
      <Button
        variant="subtle"
        size="sm"
        fullWidth
        icon="pause"
        label={`Pausing ${step} of ${steps}…`}
        progress={progress}
      />
      <View className="flex-row items-center justify-between gap-2">
        <StepsControl steps={steps} onChange={changeSteps} />
        <StartStop running={running} onPress={toggle} />
      </View>
    </View>
  );
}

/** `progress` (0–1) draws a fill behind the label while a long action works through its items. */
export const Progress: Story = {
  render: () => (
    <Column width={280}>
      <DynamicProgress />
      <Showcase title="Colours for different situations">
        <View className="w-[260px] gap-2">
          <Button variant="subtle" size="sm" fullWidth icon="refresh" label="Syncing 3 of 6…" progress={0.5} />
          <Button
            variant="subtle"
            size="sm"
            fullWidth
            icon="tick"
            label="Finishing 4 of 5…"
            progress={0.8}
            progressTone="success"
          />
          <Button
            variant="subtle"
            size="sm"
            fullWidth
            icon="clock"
            label="Waiting for peer 2 of 4…"
            progress={0.5}
            progressTone="warning"
          />
          <Button
            variant="subtle"
            size="sm"
            fullWidth
            icon="info-circle"
            label="Checking 2 of 4…"
            progress={0.5}
            progressTone="info"
          />
          <Button
            variant="subtle"
            size="sm"
            fullWidth
            icon="trash-solid"
            label="Deleting 2 of 5 files…"
            progress={0.4}
            progressTone="danger"
          />
        </View>
      </Showcase>
    </Column>
  ),
};
