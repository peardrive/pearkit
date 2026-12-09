import React, { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { AccessibilityInfo, Modal, Platform, Pressable, View, type ViewStyle } from 'react-native';
import { vars } from 'nativewind';
import { useTheme } from '@/theme/ThemeProvider';
import { themeToCssVariables } from '@/theme/createTheme';
import { renderIcon } from '@/icons/Icon';
import { addTint, itemForKey, type AddAnchor, type AddItem } from './addMenuLogic';

/** An item's icon on its coloured square (dashed and clear for a source connected from a space). */
export function AddTile({ item, size = 30, glyph = 18 }: { item: AddItem; size?: number; glyph?: number }) {
  const theme = useTheme();
  const t = addTint(item.kind, theme.scheme);
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: Math.round(size * 0.3),
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: t.bg,
        borderWidth: t.dashed ? 1.5 : 0,
        borderStyle: t.dashed ? 'dashed' : 'solid',
        borderColor: t.dashed ? t.fg + '66' : 'transparent',
      }}
    >
      {renderIcon(item.icon, { size: t.dashed ? glyph - 2 : glyph, color: t.fg })}
    </View>
  );
}

/** Where a view is in the window, measured when asked. */
export interface Anchored {
  ref: React.RefObject<React.ComponentRef<typeof View> | null>;
  anchor: AddAnchor | null;
  measure: () => Promise<AddAnchor | null>;
}

export function useAnchor(): Anchored {
  const ref = useRef<React.ComponentRef<typeof View>>(null);
  const [anchor, setAnchor] = useState<AddAnchor | null>(null);
  const measure = useCallback(
    () =>
      new Promise<AddAnchor | null>((resolve) => {
        const node = ref.current as unknown as {
          measureInWindow?: (cb: (x: number, y: number, w: number, h: number) => void) => void;
        };
        if (!node?.measureInWindow) return resolve(null);
        node.measureInWindow((x, y, width, height) => {
          const a = { x, y, width, height };
          setAnchor(a);
          resolve(a);
        });
      }),
    [],
  );
  return { ref, anchor, measure };
}

export function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    let on = true;
    AccessibilityInfo.isReduceMotionEnabled?.()
      .then((v) => on && setReduced(!!v))
      .catch(() => {});
    const sub = AccessibilityInfo.addEventListener?.('reduceMotionChanged', (v) => setReduced(!!v));
    return () => {
      on = false;
      sub?.remove?.();
    };
  }, []);
  return reduced;
}

/**
 * The layer the open menu sits in: a pop-up window over everything (so nothing clips it), the theme re-applied,
 * a press outside closes it, Escape closes it and a letter picks an item (web).
 */
export function AddLayer({
  open,
  onClose,
  items,
  pick,
  children,
}: {
  open: boolean;
  onClose: () => void;
  items: AddItem[];
  pick: (item: AddItem) => void;
  children: ReactNode;
}) {
  const theme = useTheme();
  const themeVars = useMemo(() => vars(themeToCssVariables(theme)), [theme]);
  useEffect(() => {
    if (!open || Platform.OS !== 'web' || typeof window === 'undefined') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const it = itemForKey(items, e.key);
      if (it) {
        e.preventDefault();
        pick(it);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose, items, pick]);
  return (
    <Modal visible={open} transparent animationType="none" statusBarTranslucent onRequestClose={onClose}>
      <View className="flex-1" style={themeVars as ViewStyle}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Close"
          className="absolute inset-0"
          onPress={onClose}
          focusable={false}
        />
        {children}
      </View>
    </Modal>
  );
}
