import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { useState } from 'react';
import { View } from 'react-native';
import { expect, userEvent, within } from 'storybook/test';
import { AgentBadge, AgentChip, PersonChip, type AgentState } from './PeerPicker';
import { Column, Showcase } from '@/stories/helpers';

const meta: Meta<typeof AgentChip> = {
  title: 'PeerPicker',
  tags: ['use/people/presence', 'use/forms/choice', 'use/conversation/chat', 'project/rkeychat'],
  component: AgentChip,
  subcomponents: { AgentBadge, PersonChip } as never,
  args: { name: 'Claude', where: 'MacBook Pro', state: 'online', selected: true },
  parameters: {
    docs: {
      description: {
        component:
          'Who is in a conversation: agents and people as raised chips, chosen or not. An agent wears one badge beside its name for whichever state matters now: the green dot online, "zz" asleep (press it to wake), a spinner while waking, the grey dot offline. Asleep and offline are different things. It says where it runs: a device, or "any device" for one that runs from an account. `PersonChip` is the choosable sibling of `PeerChip`.',
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof AgentChip>;

export const Playground: Story = {};

export const AgentStates: Story = {
  name: 'One badge: online, asleep, waking, offline',
  render: () => (
    <Showcase>
      {(['online', 'asleep', 'waking', 'offline'] as AgentState[]).map((s) => (
        <AgentChip key={s} name="Claude" where="MacBook Pro" state={s} onWake={() => {}} />
      ))}
    </Showcase>
  ),
};

function WakeDemo() {
  const [state, setState] = useState<AgentState>('asleep');
  return (
    <AgentChip
      name="Claude"
      where="MacBook Pro"
      state={state}
      onWake={() => {
        setState('waking');
        setTimeout(() => setState('online'), 600);
      }}
    />
  );
}

export const Wake: Story = {
  name: 'Asleep: press zz to wake it',
  render: () => <WakeDemo />,
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    await userEvent.click(c.getByLabelText('Asleep: wake it'));
    await expect(await c.findByLabelText('online', {}, { timeout: 2000 })).toBeInTheDocument();
  },
};

function PickDemo() {
  const [agent, setAgent] = useState('claude');
  const [people, setPeople] = useState<string[]>(['Jeffrey']);
  const toggle = (n: string) => setPeople(people.includes(n) ? people.filter((x) => x !== n) : [...people, n]);
  return (
    <Column width={360}>
      <View className="flex-row flex-wrap" style={{ gap: 6 }}>
        <AgentChip
          name="Claude"
          where="MacBook Pro"
          state="online"
          selected={agent === 'claude'}
          onPress={() => setAgent('claude')}
        />
        <AgentChip
          name="PPQ"
          where="any device"
          state="online"
          selected={agent === 'ppq'}
          onPress={() => setAgent('ppq')}
        />
        <AgentChip
          name="OpenRouter"
          where="any device"
          state="online"
          selected={agent === 'or'}
          onPress={() => setAgent('or')}
        />
      </View>
      <View className="flex-row flex-wrap" style={{ gap: 6 }}>
        {['Amir', 'Jeffrey', 'April'].map((n, i) => (
          <PersonChip key={n} name={n} online={i !== 2} selected={people.includes(n)} onPress={() => toggle(n)} />
        ))}
      </View>
    </Column>
  );
}

export const Choosing: Story = {
  name: 'Choosing the peers of a new project',
  render: () => <PickDemo />,
};
