import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { useState } from 'react';
import { View } from 'react-native';
import { KeyboardSheet } from './KeyboardSheet';
import { Button } from '@/components/buttons/Button/Button';
import { Text } from '@/components/foundations/Text/Text';
import { TextField } from '@/components/input/TextField/TextField';

const meta: Meta<typeof KeyboardSheet> = {
  title: 'KeyboardSheet',
  tags: ['use/forms/text', 'use/feedback/confirm', 'project/rkeychat'],
  component: KeyboardSheet,
  parameters: {
    docs: {
      description: {
        component:
          "A window that never hides under the on-screen keyboard. Narrow: a sheet from the bottom whose foot rests on top of the keyboard (read from the visual viewport) and whose body scrolls. Wide: a card in the middle, as Dialog. Like Dialog, it gives the theme's colours to its Modal again.",
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof KeyboardSheet>;

function Demo() {
  const [open, setOpen] = useState(true);
  const [text, setText] = useState('');
  return (
    <View>
      <Button label="Open" onPress={() => setOpen(true)} />
      <KeyboardSheet open={open} onClose={() => setOpen(false)} title="New project">
        <View style={{ gap: 10 }}>
          <TextField value={text} onChangeText={setText} placeholder="Name" autoFocus />
          <Text tone="muted">On a phone, the keyboard pushes this sheet up instead of covering it.</Text>
          <View className="flex-row justify-end">
            <Button label="Create" variant="primary" onPress={() => setOpen(false)} />
          </View>
        </View>
      </KeyboardSheet>
    </View>
  );
}

export const Playground: Story = { render: () => <Demo /> };
