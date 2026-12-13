import React, { useEffect } from 'react';
import { Platform, View } from 'react-native';
import { useTheme } from './ThemeProvider';
import { FOCUS_LIGHT_CSS, lightOf, litEdgeShadow } from './light';

/**
 * The lit top edge of a chosen thing, laid over its picture (a picture covers an inset shadow drawn on the view
 * itself). Put it inside the lit view, as its first child; it follows the view's rounded corners.
 */
export function LitEdge({ on }: { on: boolean }) {
  const theme = useTheme();
  if (!on) return null;
  return (
    <View
      pointerEvents="none"
      style={
        {
          position: 'absolute',
          inset: 0,
          zIndex: 2,
          borderRadius: 'inherit',
          boxShadow: litEdgeShadow(lightOf(theme)),
        } as object
      }
    />
  );
}

let installed = false;

/**
 * Lights every focusable kit piece on the web (buttons, icon buttons, list rows), with the theme's light. Render it
 * once, anywhere under the `ThemeProvider`; it draws nothing.
 */
export function FocusLight() {
  useEffect(() => {
    if (Platform.OS !== 'web' || installed || typeof document === 'undefined') return;
    installed = true;
    const tag = document.createElement('style');
    tag.dataset.pearkit = 'focus-light';
    tag.textContent = FOCUS_LIGHT_CSS;
    document.head.appendChild(tag);
  }, []);
  return null;
}
