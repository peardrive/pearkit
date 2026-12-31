import React, { type ReactNode } from 'react';
import { View, type StyleProp, type ViewStyle } from 'react-native';
import type { ChatRef } from './refsLogic';

export interface RefDragProps {
  reference: ChatRef;
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
}

export interface RefDropProps {
  onRef: (ref: ChatRef) => void;
  /** Files dragged in from the desktop (web and Electron). */
  onFiles?: (files: File[]) => void;
  children: ReactNode;
  /** What shows while something is over it: `'ref'`, `'files'`, or false. */
  hint?: (over: 'ref' | 'files' | false) => ReactNode;
}

/**
 * Dragging a thing into a chat. On a phone there is nothing to drag (the right-click's long press sends it instead),
 * so these only draw their children; `RefDrag.web.tsx` is the web's and Electron's.
 */
export function RefDrag({ children }: RefDragProps) {
  return <>{children}</>;
}

export function RefDrop({ children, hint }: RefDropProps) {
  return (
    <View style={{ flex: 1 }}>
      {children}
      {hint ? hint(false) : null}
    </View>
  );
}
