import { addons } from 'storybook/manager-api';
import { darkTheme } from '../src/theme/themes';
import { pearkitStorybookTheme } from './theme';

/**
 * The chrome gets the theme the components use, and the same tokens as CSS variables so
 * `manager-head.html` can paint the parts Storybook's theme object has no word for (the sidebar
 * gradient, the brand lockup, the accent under the toolbar) without copying a single hex value.
 */
if (typeof document !== 'undefined') {
  const root = document.documentElement;
  for (const [token, value] of Object.entries(darkTheme.colors)) {
    root.style.setProperty(`--pk-${token}`, value);
  }
}

addons.setConfig({
  theme: pearkitStorybookTheme,
  ui: {
    name: 'pearkit',
    url: 'https://github.com/peardrive/pearkit',
  },
});
