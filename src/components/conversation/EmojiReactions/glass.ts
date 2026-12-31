/**
 * The glass of the dock (`Dock`), for the emoji pill, the whole emoji list and what a held message shows under them:
 * the page shows through it, blurred, on the web; a plain pane elsewhere. Internal: not exported from the package.
 */
import { Platform, type ViewStyle } from 'react-native';
import { withAlpha } from '@/theme/createTheme';
import type { Theme } from '@/theme/tokens';

export function pillGlass(theme: Theme): ViewStyle {
  if (Platform.OS !== 'web') return { backgroundColor: theme.colors.pane };
  const dark = theme.scheme !== 'light';
  return {
    backgroundColor: withAlpha(theme.colors.pane, dark ? 0.78 : 0.9),
    backdropFilter: 'blur(22px) saturate(1.5)',
    WebkitBackdropFilter: 'blur(22px) saturate(1.5)',
    boxShadow: dark
      ? 'inset 0px 1px 0px rgba(255,255,255,0.1), 0px 14px 34px rgba(0,0,0,0.5)'
      : '0px 10px 28px rgba(0,0,0,0.16)',
  } as unknown as ViewStyle;
}
