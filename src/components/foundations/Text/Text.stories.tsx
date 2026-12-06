import type { Meta, StoryObj } from '@storybook/react-vite';
import { View } from 'react-native';
import { Text, type TextVariant } from './Text';
import { Column, Showcase } from '@/stories/helpers';

const meta: Meta<typeof Text> = {
  title: 'Text',
  tags: ['use/look'],
  component: Text,
  parameters: {
    docs: {
      description: {
        component:
          'The one way to set words in pearkit. `Text` carries the family, the scale, the weight and the tone, so a screen never names a size or a colour itself: pick a `variant` and, when it differs, a `weight` or a `tone`. Nine variants cover a screen from the hero title down to a section label, and `truncate` keeps one line with an ellipsis. On the web it writes the theme’s CSS family and weight; on a phone it uses the family registered for each weight (`theme.fonts.native`).',
      },
    },
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['display', 'title', 'body-lg', 'body', 'body-sm', 'label', 'caption', 'micro', 'overline'],
    },
    weight: { control: 'inline-radio', options: [undefined, 'regular', 'medium', 'semibold', 'bold'] },
    tone: {
      control: 'select',
      options: [undefined, 'foreground', 'muted', 'subtle', 'primary-text', 'danger', 'warning', 'success', 'info'],
    },
    truncate: { control: 'boolean' },
  },
  args: { children: 'Share files peer-to-peer', variant: 'body' },
};
export default meta;

export const Playground: StoryObj<typeof Text> = {};

/** Every variant with the size and weight it carries, so a screen can be built without naming a pixel. */
const scale: [TextVariant, string, string][] = [
  ['display', '22 / Bold', 'photo_2.mp4'],
  ['title', '19 / Bold', 'All Shares'],
  ['body-lg', '14.5 / SemiBold', 'Sharing with 3 peers'],
  ['body', '14 / Medium', 'Sharing now'],
  ['body-sm', '13.5 / Medium', 'Search shares'],
  ['label', '13 / Medium', 'Video · 1.2 GB · Added Jul 01, 2026'],
  ['caption', '12.5 / Medium', '12 items · 2 transferring'],
  ['micro', '12 / Medium', 'Yesterday'],
  ['overline', '11 / SemiBold / +0.84', 'Library'],
];

export const Scale: StoryObj<typeof Text> = {
  render: () => (
    <View className="gap-4">
      {scale.map(([v, spec, sample]) => (
        <View key={v} className="flex-row items-baseline gap-6">
          <View className="w-[170px] gap-0.5">
            <Text variant="label" weight="semibold">
              {v}
            </Text>
            <Text variant="micro">{spec}</Text>
          </View>
          <Text variant={v}>{sample}</Text>
        </View>
      ))}
    </View>
  ),
};

/** The tone tokens, each on the pane. `caption` and `overline` pick a quiet tone by default. */
export const Tones: StoryObj<typeof Text> = {
  render: () => (
    <View className="gap-2">
      {(['foreground', 'muted', 'subtle', 'primary-text', 'success', 'warning', 'danger', 'info'] as const).map((t) => (
        <Text key={t} tone={t} variant="body">
          {t}
        </Text>
      ))}
    </View>
  ),
};

/** A variant's weight can be changed without leaving the scale: a quiet title, a loud caption. */
export const Weights: StoryObj<typeof Text> = {
  render: () => (
    <Column>
      {(['regular', 'medium', 'semibold', 'bold'] as const).map((w) => (
        <Text key={w} variant="body" weight={w}>
          {w} — Sharing now with 3 peers
        </Text>
      ))}
    </Column>
  ),
};

/** `truncate` is the one-line ellipsis; `numberOfLines` is the same idea at another count. */
export const Truncate: StoryObj<typeof Text> = {
  render: () => (
    <Column width={260}>
      <Showcase title="truncate">
        <Text variant="body" truncate>
          A very long file name that cannot fit on one line of a narrow list row.mp4
        </Text>
      </Showcase>
      <Showcase title="numberOfLines={2}">
        <Text variant="body" numberOfLines={2}>
          A very long file name that gets two lines in a row, and then ends with an ellipsis instead of running on.
        </Text>
      </Showcase>
    </Column>
  ),
};

/** Words that are read rather than skimmed: a paragraph keeps the line height it was given. */
export const Paragraph: StoryObj<typeof Text> = {
  render: () => (
    <Column width={420}>
      <Text variant="body">
        Pearkit is the one shared library of interface pieces for every PearDrive app. Text is where the type scale
        lives, so a screen asks for a variant and the theme decides what that means.
      </Text>
      <Text variant="caption">
        Captions are quiet by default. A caption that needs to be read should say so with `tone`.
      </Text>
    </Column>
  ),
};
