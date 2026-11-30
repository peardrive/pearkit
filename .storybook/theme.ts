import { create } from 'storybook/theming/create';
import { withAlpha } from '../src/theme/createTheme';
import { darkTheme } from '../src/theme/themes';

const { colors, fonts } = darkTheme;

/**
 * Storybook's own chrome, painted with the Pear Dark tokens.
 *
 * The manager (sidebar, toolbar, menus) and the docs pages both read this. It is derived from
 * `src/theme/themes.ts` rather than copied, so a token change reaches the documentation too.
 */
export const pearkitStorybookTheme = create({
  base: 'dark',

  colorPrimary: colors.primary,
  colorSecondary: colors['primary-strong'],

  appBg: colors.sidebar,
  appContentBg: colors.background,
  appPreviewBg: colors.background,
  appHoverBg: withAlpha(colors.overlay, 0.06),
  appBorderColor: withAlpha(colors.overlay, 0.08),
  appBorderRadius: 8,

  fontBase: fonts.web,
  fontCode: '"SFMono-Regular", "SF Mono", Menlo, Consolas, monospace',

  textColor: colors.foreground,
  textInverseColor: colors['primary-foreground'],
  textMutedColor: colors.muted,

  barTextColor: colors.muted,
  barHoverColor: colors.foreground,
  barSelectedColor: colors.primary,
  barBg: colors.pane,

  buttonBg: colors.sidebar,
  buttonBorder: withAlpha(colors.overlay, 0.1),
  booleanBg: colors.sidebar,
  booleanSelectedBg: colors.selected,

  inputBg: colors.inset,
  inputBorder: withAlpha(colors.overlay, 0.12),
  inputTextColor: colors.foreground,
  inputBorderRadius: 8,

  brandTitle: 'pearkit',
  brandUrl: 'https://github.com/peardrive/pearkit',
  brandImage: './assets/icon.png',
  brandTarget: '_blank',
});
