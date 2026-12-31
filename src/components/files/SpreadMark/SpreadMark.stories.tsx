import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { View } from 'react-native';
import { SpreadMark } from './SpreadMark';
import { SpreadList } from './SpreadList';

const meta: Meta<typeof SpreadMark> = {
  title: 'SpreadMark',
  tags: ['use/files/transfer', 'use/feedback/status', 'project/peardrive'],
  component: SpreadMark,
  parameters: { layout: 'centered' },
};
export default meta;
type Story = StoryObj<typeof SpreadMark>;

const me = { key8: 'aaaaaaaa', name: 'iPhone', me: true };
export const States: Story = {
  render: () => (
    <View style={{ flexDirection: 'row', gap: 24, alignItems: 'center', padding: 24, backgroundColor: '#111' }}>
      <SpreadMark spread={{ holders: [me] }} holdPlace />
      <SpreadMark spread={{ holders: [me], sending: [{ key8: 'b', name: 'Linux', fraction: 0.35 }] }} />
      <SpreadMark spread={{ holders: [me, { key8: 'b', name: 'Linux' }] }} />
      <SpreadMark
        spread={{
          holders: [me, { key8: 'b', name: 'Linux' }, { key8: 'c', name: 'Mac' }, { key8: 'd', name: 'Jeff' }],
        }}
      />
    </View>
  ),
};

/** The list a press opens (`SpreadList`): announced hosts first with their crown, the phone that only has it last. */
export const DeviceList: Story = {
  render: () => (
    <View style={{ padding: 24, backgroundColor: '#111', width: 340 }}>
      <SpreadList
        spread={{
          holders: [
            { key8: 'p', name: 'localhost', online: false },
            { key8: 'j', name: "Jeff's MacBook", online: true },
            { key8: 'z', name: 'Zorin', online: true, host: true },
            { key8: 'f', name: 'Fedora', online: true, host: true },
            { key8: 'm', name: 'MacBook Pro', me: true },
          ],
          sending: [{ key8: 'w', name: 'Mac mini', fraction: 0.42 }],
        }}
      />
    </View>
  ),
};
