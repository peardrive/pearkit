import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { useMemo, useState } from 'react';
import { View } from 'react-native';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { AddMenu } from './AddMenu';
import { AddStack } from './AddStack';
import { standardAddItems, type AddItem } from './addMenuLogic';
import { Composer } from '@/components/conversation/Chat/Composer';
import { Text } from '@/components/foundations/Text/Text';

const meta: Meta<typeof AddMenu> = {
  title: 'AddMenu',
  tags: ['use/conversation/chat', 'use/files/sharing', 'project/studio'],
  component: AddMenu,
  parameters: {
    docs: {
      description: {
        component:
          "The chat's add menu, in **two versions**: the app's builder picks one. **`AddMenu`**, the familiar one: a small menu over the button, one row per thing with its icon, its name and a line that explains it. **`AddStack`**, the fan-out: the things fan up out of the button like a Dock stack, a grid where there is room and a straight list on a small screen or when something sits above. Pearkit Studio uses the stack. **Asked for \"the add menu\" without being told which, an agent asks which one.** Both take the same `items`: `standardAddItems({ files, media, voice, video, gif })` gives the standard things in the standard words; a source connected from a space (someone's GIF collection) is one more item with `kind: 'space'`. The button's icon is a prop. In a chat, pass either as the `Composer`'s `add`: it sits inside the field at its right end, the mic right of the field, then Send. A letter picks an item while it is open; Escape closes it.",
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof AddMenu>;

function useItems(onPick: (what: string) => void): AddItem[] {
  return useMemo(
    () => [
      ...standardAddItems({
        files: () => onPick('Files'),
        media: () => onPick('Photos and video'),
        voice: () => onPick('Voice memo'),
        video: () => onPick('Video'),
        gif: () => onPick('GIF'),
      }),
      {
        key: 'space-gifs',
        label: "Sam's GIFs",
        title: "Sam's GIFs",
        description: 'Connected from a space',
        icon: 'plus-solid',
        kind: 'space',
        onSelect: () => onPick("Sam's GIFs"),
      },
    ],
    [onPick],
  );
}

function Bench({ which, width = 460, height = 400 }: { which: 'menu' | 'stack'; width?: number; height?: number }) {
  const [value, setValue] = useState('');
  const [picked, setPicked] = useState('nothing yet');
  const items = useItems(setPicked);
  const add =
    which === 'menu' ? (
      <AddMenu items={items} accessibilityLabel={`Add (${which})`} />
    ) : (
      <AddStack items={items} accessibilityLabel={`Add (${which})`} />
    );
  return (
    <View style={{ width, height, justifyContent: 'flex-end', gap: 6 }}>
      <Text variant="overline">{which === 'menu' ? 'AddMenu · familiar' : 'AddStack · fan-out'}</Text>
      <Text variant="caption" tone="muted">
        Picked: {picked}
      </Text>
      <Composer
        value={value}
        onChangeText={setValue}
        onSend={() => setValue('')}
        placeholder="What do you want to work on?"
        add={add}
        voice={{ transcribe: async () => 'spoken words' }}
      />
    </View>
  );
}

/** The two, side by side: the same things, two ways of offering them. */
export const SideBySide: Story = {
  name: 'Both, side by side',
  render: () => (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 32 }}>
      <Bench which="menu" />
      <Bench which="stack" />
    </View>
  ),
};

export const Familiar: Story = {
  name: 'AddMenu: the familiar one',
  render: () => <Bench which="menu" />,
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(c.getByRole('button', { name: 'Add (menu)' }));
    await waitFor(() => expect(body.getByRole('menuitem', { name: 'Record a voice memo' })).toBeTruthy());
    await expect(body.getByText('Talk, and it is written down')).toBeTruthy();
    await userEvent.keyboard('g');
    await waitFor(() => expect(c.getByText('Picked: GIF')).toBeTruthy());
    await userEvent.click(c.getByRole('button', { name: 'Add (menu)' }));
    await waitFor(() => expect(body.getByRole('menuitem', { name: 'Add files' })).toBeTruthy());
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(body.queryByRole('menuitem', { name: 'Add files' })).toBeNull());
  },
};

export const FanOut: Story = {
  name: 'AddStack: the fan-out',
  render: () => <Bench which="stack" />,
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(c.getByRole('button', { name: 'Add (stack)' }));
    const voice = await waitFor(() => body.getByRole('menuitem', { name: 'Record a voice memo' }));
    await expect(body.getAllByRole('menuitem')).toHaveLength(6);
    await new Promise((r) => setTimeout(r, 600)); // let the fan settle
    await userEvent.click(voice);
    await waitFor(() => expect(c.getByText('Picked: Voice memo')).toBeTruthy());
  },
};

/** On a small screen the stack is a straight list. */
export const FanOutSmallScreen: Story = {
  name: 'AddStack on a small screen: a list',
  parameters: { viewport: { defaultViewport: 'mobile1' } },
  render: () => <Bench which="stack" width={330} height={420} />,
};
