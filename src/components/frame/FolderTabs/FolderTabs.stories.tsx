import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { useState } from 'react';
import { View } from 'react-native';
import { expect, userEvent, within } from 'storybook/test';
import { FolderTabPage, FolderTabs, type FolderTab } from './FolderTabs';
import { IconButton } from '@/components/buttons/IconButton/IconButton';
import { KeyValueList } from '@/components/files/KeyValueList/KeyValueList';
import { Text } from '@/components/foundations/Text/Text';

const PAGES: FolderTab[] = [
  { value: 'video', label: 'Video', icon: 'video' },
  { value: 'audio', label: 'Audio', icon: 'music' },
  { value: 'layers', label: 'Layers', icon: 'grid-1', count: 3 },
];

const meta: Meta<typeof FolderTabs> = {
  title: 'FolderTabs',
  tags: ['use/navigation/tabs', 'project/rkeychat'],
  component: FolderTabs,
  parameters: {
    docs: {
      description: {
        component:
          'Folder tabs: the open tab is lit and opens straight into its page; the page edge runs on from the tab, across the top, round the corners and fades down the sides. Use it wherever a panel splits into pages. `FolderTabPage` is the framed page on its own.\n\nThe top edge belongs to the row, not to the page: the open tab carries the edge away from itself to both sides, what stands before and after the tabs carries it on to the corners, and the page draws the corners, the sides and the bottom. The gap in the edge is the open tab itself, so nothing is measured and nothing is left behind when the window changes size or the tabs scroll. The row has no padding at its sides (it is as wide as the page): inset `leading` and `trailing` themselves.',
      },
    },
  },
  args: { tabs: PAGES, value: 'video' },
  decorators: [
    (Story) => (
      <View style={{ width: 380 }}>
        <Story />
      </View>
    ),
  ],
};
export default meta;

function Controlled(props: Partial<React.ComponentProps<typeof FolderTabs>>) {
  const [value, setValue] = useState(props.value ?? 'video');
  return (
    <FolderTabs tabs={PAGES} {...props} value={value} onChange={setValue}>
      <View className="h-[180px] justify-center gap-1 px-2">
        <Text variant="body-lg">{PAGES.find((p) => p.value === value)?.label}</Text>
        <Text variant="caption">The page of the open tab.</Text>
      </View>
    </FolderTabs>
  );
}

export const Playground: StoryObj<typeof FolderTabs> = { render: (args) => <Controlled {...args} /> };

export const WithTrailing: StoryObj<typeof FolderTabs> = {
  name: 'With a trailing action',
  render: () => <Controlled trailing={<IconButton icon="search-normal" size="sm" accessibilityLabel="Search" />} />,
};

export const IconsAfterATitle: StoryObj<typeof FolderTabs> = {
  name: 'Icons only, after a title',
  render: () => {
    const places: FolderTab[] = [
      { value: 'chat', label: 'Chat', icon: 'chat-solid' },
      { value: 'files', label: 'Files', icon: 'files-solid' },
      { value: 'settings', label: 'Settings', icon: 'sliders-solid' },
    ];
    const [value, setValue] = useState('chat');
    return (
      <FolderTabs
        tabs={places}
        value={value}
        onChange={setValue}
        iconOnly
        leading={
          <View className="flex-1 justify-center px-1">
            <Text variant="title" numberOfLines={1}>
              Main
            </Text>
            <Text variant="caption" tone="subtle" numberOfLines={1}>
              PearDrive
            </Text>
          </View>
        }
      >
        <View className="h-[160px] justify-center px-2">
          <Text variant="caption">
            {places.find((p) => p.value === value)?.label}: a title before the tabs, the tabs as icons, and the page
            still opens under the open one.
          </Text>
        </View>
      </FolderTabs>
    );
  },
};

// The fault this structure rules out (rKeyChat, 2026-12-01): with a title before the tabs, a wider window moved the
// tabs and left the gap in the page's edge where it had been. Drag the box's lower right corner: the gap is the tab.
export const TravelsWithTheTab: StoryObj<typeof FolderTabs> = {
  name: 'The edge travels with the open tab',
  decorators: [
    (Story) => (
      <View style={{ width: 760 }}>
        <Story />
      </View>
    ),
  ],
  render: () => {
    const places: FolderTab[] = [
      { value: 'chat', label: 'Chat', icon: 'chat-solid' },
      { value: 'files', label: 'Files', icon: 'files-solid' },
      { value: 'settings', label: 'Settings', icon: 'sliders-solid' },
    ];
    const [value, setValue] = useState('chat');
    return (
      <View
        testID="folder-tabs-box"
        style={[
          { width: 420, minWidth: 260, maxWidth: 760, padding: 8 },
          { resize: 'horizontal', overflow: 'auto' } as never,
        ]}
      >
        <FolderTabs
          tabs={places}
          value={value}
          onChange={setValue}
          iconOnly
          accessibilityLabel="Places"
          leading={
            <View className="flex-1 justify-center pl-2">
              <Text variant="title" numberOfLines={1}>
                Main
              </Text>
              <Text variant="caption" tone="subtle" numberOfLines={1}>
                PearDrive
              </Text>
            </View>
          }
          trailing={<IconButton icon="search-normal" size="sm" accessibilityLabel="Search" className="mb-1 mr-1" />}
        >
          <View className="h-[140px] justify-center px-2">
            <Text variant="caption">
              Drag the lower right corner of this box. The tabs move with the box's right side, and the gap in the lit
              edge moves with the open tab.
            </Text>
          </View>
        </FolderTabs>
      </View>
    );
  },
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    const box = c.getByTestId('folder-tabs-box');
    const rect = (id: string) => c.getByTestId(id).getBoundingClientRect();
    const settle = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => r(null))));
    const near = async (a: number, b: number) => expect(Math.abs(a - b)).toBeLessThanOrEqual(1);
    const holds = async () => {
      const strip = c.getByRole('tablist', { name: 'Places' }).getBoundingClientRect();
      const tab = c.getByRole('tab', { selected: true }).getBoundingClientRect();
      const page = box.getBoundingClientRect();
      // the edge stops at the open tab's two sides
      await near(rect('pk-folder-edge-before').right, tab.left);
      await near(rect('pk-folder-edge-after').left, tab.right);
      // and runs on without a break: from the tabs to the piece before them, to the top-left corner; the same after
      await near(rect('pk-folder-edge-leading').right, strip.left);
      await near(rect('pk-folder-edge-leading').left, page.left + 8 + 13);
      await near(rect('pk-folder-edge-trailing').left, strip.right);
      await near(rect('pk-folder-edge-trailing').right, page.right - 8 - 13);
      return tab.left;
    };
    const at420 = await holds();
    for (const width of [700, 300, 420]) {
      box.style.width = `${width}px`;
      await settle();
      const left = await holds();
      // the tabs did move: this is a test of travelling, not of standing still
      if (width !== 420) await expect(Math.abs(left - at420)).toBeGreaterThan(50);
    }
    await userEvent.click(c.getByRole('tab', { name: 'Settings' }));
    await settle();
    await holds();
  },
};

export const ManyTabs: StoryObj<typeof FolderTabs> = {
  name: 'More tabs than room',
  render: () => {
    const many: FolderTab[] = ['Main', 'Favorites', 'Kit', 'Sources', 'Recorded', 'Exports'].map((l) => ({
      value: l.toLowerCase(),
      label: l,
    }));
    const [value, setValue] = useState('main');
    return (
      <FolderTabs tabs={many} value={value} onChange={setValue}>
        <View className="h-[140px]" />
      </FolderTabs>
    );
  },
};

export const PageOnItsOwn: StoryObj<typeof FolderTabPage> = {
  name: 'FolderTabPage on its own',
  render: () => (
    <FolderTabPage squareTopLeft={false}>
      <KeyValueList
        items={[
          { label: 'Format', value: '16:9' },
          { label: 'Length', value: '00:12:40' },
        ]}
      />
    </FolderTabPage>
  ),
};
