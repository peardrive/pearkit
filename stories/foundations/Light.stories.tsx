import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { useState } from 'react';
import { Pressable, View } from 'react-native';
import { FocusLight, Icon, IconLook, LitEdge, Text, defaultLight, lit, litLayer, useTheme } from '@/index';

const meta: Meta = {
  title: 'Foundations/Light',
  tags: ['use/look'],
  parameters: {
    docs: {
      description: {
        component:
          'How the chosen thing shows itself, in every app: no outline, light that starts where a line would be and fades out behind its neighbours, a small lift and a lit top edge. `lit(theme, { on, hover })` for anything an app draws, `litLayer` on each thing in a row, `<LitEdge on>` over a picture, and `<FocusLight />` once for every focusable kit piece. The numbers are `defaultLight`; a theme changes them with `createTheme(base, { light: { … } })`.',
      },
    },
  },
};
export default meta;

function Card({ label, hue }: { label: string; hue: number }) {
  const theme = useTheme();
  const [on, setOn] = useState(false);
  const [hover, setHover] = useState(false);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onFocus={() => setOn(true)}
      onBlur={() => setOn(false)}
      onHoverIn={() => setHover(true)}
      onHoverOut={() => setHover(false)}
      // @ts-expect-error react-native-web's data attributes: this card draws its own light
      dataSet={{ lightOwn: '1' }}
      style={[litLayer(on), { outlineStyle: 'none' } as object]}
    >
      <View
        style={[
          { width: 120, height: 170, borderRadius: 12, backgroundColor: `hsl(${hue} 45% 35%)` },
          lit(theme, { on, hover }),
        ]}
      >
        <LitEdge on={on} />
        <Text variant="label" weight="bold" style={{ color: '#fff', position: 'absolute', left: 10, bottom: 10 }}>
          {label}
        </Text>
      </View>
    </Pressable>
  );
}

/** Tab through the cards: the chosen one is lit, its light behind the cards beside it. */
export const Cards: StoryObj = {
  render: () => (
    <View style={{ flexDirection: 'row', gap: 14, padding: 48 }}>
      <FocusLight />
      {['Drama', 'Family', 'Comedy', 'Thriller'].map((g, i) => (
        <Card key={g} label={g} hue={20 + i * 70} />
      ))}
    </View>
  ),
};

/** The numbers every light is drawn from. */
export const Numbers: StoryObj = {
  render: () => (
    <View style={{ padding: 24, gap: 4 }}>
      {Object.entries(defaultLight).map(([k, v]) => (
        <Text key={k} variant="body" tone="foreground">
          {k}: {String(v)}
        </Text>
      ))}
    </View>
  ),
};

/** The icons' finishes: flat, embossed, embossed with the sheen. */
export const IconFinish: StoryObj = {
  render: () => (
    <View style={{ padding: 24, gap: 18 }}>
      {[
        { label: 'Flat', look: {} },
        { label: 'Emboss', look: { solid: true, emboss: true } },
        { label: 'Emboss + sheen', look: { solid: true, emboss: true, sheen: true } },
      ].map(({ label, look }) => (
        <IconLook key={label} {...look}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
            <Text variant="label" tone="muted" style={{ width: 120 }}>
              {label}
            </Text>
            {(
              ['home', 'play', 'settings', 'folder', 'player-skip-back', 'player-captions', 'chevron-right'] as const
            ).map((n) => (
              <Icon key={n} name={n} size={40} tone="primary" />
            ))}
          </View>
        </IconLook>
      ))}
    </View>
  ),
};
