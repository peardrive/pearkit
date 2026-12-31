import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { useState } from 'react';
import { expect, within } from 'storybook/test';
import { View } from 'react-native';
import { AddFanIcon, Chip, Icon, SearchField, Text, iconNames, iconRegistry, type IconName } from '@/index';
import { applyFilter, type Filter, type FilterAdapter } from '@/filter';
import { ICON_USES } from '@/stories/catalog';

const SETS = [
  { set: 'vuesax', label: 'From Figma (Vuesax)' },
  { set: 'pearkit', label: 'pearkit additions' },
  { set: 'phosphor', label: 'Solid (Phosphor fill)' },
  { set: 'player', label: "The media player's (player-…)" },
  { set: 'files', label: "The file views' (file-…)" },
] as const;

/** How the shared filter reads an icon: its name, and its `use/` tags. */
const ICON_ADAPTER: FilterAdapter<IconName> = {
  key: (n) => n,
  get: (n, field) => (field === 'tags' ? ICON_USES[n].map((u) => `use/${u}`) : undefined),
  text: (n) => `${n} ${ICON_USES[n].join(' ')}`,
};

/** The top level of every use an icon has, for the chips. */
const ICON_AREAS = [...new Set(Object.values(ICON_USES).flatMap((uses) => uses.map((u) => u.split('/')[0]!)))].sort();

const meta: Meta<typeof Icon> = {
  title: 'Foundations/Icons',
  tags: ['use/look'],
  component: Icon,
  parameters: {
    docs: {
      description: {
        component:
          "Icons are drawn with react-native-svg, so they render everywhere and take any theme `tone` or `color`. The **vuesax** glyphs were exported verbatim from the PearDrop Figma file; **pearkit** glyphs were drawn on the same 24px / 1.5px grid; the **solid** ones (`-solid`) are Phosphor's fill weight, for an icon that stands alone (dock, folder tabs); `player-…` and `file-…` are the media player's and the file views' filled sets. Every icon lives here, in one set. The chips show the icons for one use (`stories/catalog.ts`): the same icons, never a copy. Add your own SVGs to `icons/`, run `npm run icons`, and give the new icon its uses in `stories/catalog.ts`.",
      },
    },
  },
  argTypes: {
    name: { control: 'select', options: iconNames },
    tone: {
      control: 'select',
      options: [
        'icon',
        'icon-strong',
        'foreground',
        'muted',
        'primary',
        'success',
        'warning',
        'danger',
        'accent',
        'favorite',
      ],
    },
    size: { control: { type: 'range', min: 12, max: 64, step: 1 } },
  },
  args: { name: 'folder', size: 32, tone: 'icon-strong' },
};
export default meta;

export const Playground: StoryObj<typeof Icon> = {};

/** Every icon, from the one set. The chips filter by what an icon is for (`stories/catalog.ts`), with the shared filter. */
export const Gallery: StoryObj<typeof Icon> = {
  render: () => {
    const [q, setQ] = useState('');
    const [use, setUse] = useState<string | null>(null);
    const filter: Filter = { text: q, where: use ? { tags: { $under: `use/${use}` } } : undefined };
    const list = applyFilter(iconNames, filter, ICON_ADAPTER);
    return (
      <View className="gap-5">
        <View style={{ width: 280 }}>
          <SearchField placeholder={`Search ${iconNames.length} icons`} value={q} onChangeText={setQ} />
        </View>
        <View className="flex-row flex-wrap gap-2">
          <Chip label="All" selected={use === null} onPress={() => setUse(null)} />
          {ICON_AREAS.map((area) => (
            <Chip key={area} label={area} selected={use === area} onPress={() => setUse(use === area ? null : area)} />
          ))}
        </View>
        {SETS.map(({ set, label }) => {
          const here = list.filter((n) => iconRegistry[n].set === set);
          if (!here.length) return null;
          return (
            <View key={set} className="gap-3">
              <Text variant="overline">{label}</Text>
              <View className="flex-row flex-wrap gap-2">
                {here.map((n) => (
                  <View
                    key={n}
                    className="h-[86px] w-[104px] items-center justify-center gap-2 rounded-lg border border-overlay/[0.06] bg-overlay/[0.03]"
                  >
                    <Icon name={n} size={22} tone="icon-strong" />
                    <Text variant="micro" numberOfLines={1}>
                      {n}
                    </Text>
                  </View>
                ))}
              </View>
            </View>
          );
        })}
      </View>
    );
  },
};

/**
 * The gilded look (the owner, 2026-12-05), for the marks that should stand out: a gold gradient, a thin darker rim, a
 * sheen over the top half and a short drop shadow. The favourites star is gilded gold when favourited and gilded
 * grey when not, everywhere; no thin-outline star. A colour it cannot read draws the icon plain, never an error.
 */
export const Gilded: StoryObj<typeof Icon> = {
  render: () => {
    const row = (children: React.ReactNode) => <View className="flex-row items-end gap-5">{children}</View>;
    return (
      <View className="gap-6">
        <Text variant="overline">The favourites star: on, off</Text>
        {row(
          [14, 20, 32, 48].map((s) => (
            <View key={s} className="flex-row gap-2">
              <Icon name="star-solid" size={s} gilded="gold" accessibilityLabel="Favourite" />
              <Icon name="star-solid" size={s} gilded="grey" accessibilityLabel="Not a favourite" />
            </View>
          )),
        )}
        <Text variant="overline">The host crown: online, offline</Text>
        {row(
          [16, 22, 34, 48].map((s) => (
            <View key={s} className="flex-row gap-2">
              <Icon name="crown" size={s} gilded="gold" />
              <Icon name="crown" size={s} gilded="grey" />
            </View>
          )),
        )}
        <Text variant="overline">Any colour, and one it cannot read (drawn plain)</Text>
        {row(
          <>
            <Icon name="heart-solid" size={32} gilded="#e5484d" />
            <Icon name="bell-solid" size={32} gilded="#3b82f6" />
            <Icon name="star-solid" size={32} gilded="not-a-colour" color="#888888" accessibilityLabel="Plain star" />
          </>,
        )}
      </View>
    );
  },
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    await expect(c.getAllByLabelText('Favourite')).toHaveLength(4);
    await expect(c.getByLabelText('Plain star')).toBeTruthy();
  },
};

/**
 * The add button's icon, "the fan, with a plus" (A1b): wide (36 × 24), drawn with masks, so it is its own piece
 * (`AddFanIcon`) rather than one of the square icons above. `tinted` is the colour version (A1c).
 */
export const AddFan: StoryObj<typeof Icon> = {
  name: 'The add icon',
  render: () => (
    <View className="gap-5">
      {[false, true].map((tinted) => (
        <View key={String(tinted)} className="gap-2">
          <Text variant="overline">{tinted ? 'In colour (A1c)' : 'The fan, with a plus (A1b)'}</Text>
          <View className="flex-row items-end gap-5">
            {[16, 20, 24, 48].map((s) => (
              <AddFanIcon key={s} size={s} tinted={tinted} tone="foreground" accessibilityLabel={`Add, ${s}`} />
            ))}
          </View>
        </View>
      ))}
    </View>
  ),
};
