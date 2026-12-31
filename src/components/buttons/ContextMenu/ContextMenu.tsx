import React, { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { Platform, Pressable, View, type GestureResponderEvent, type StyleProp, type ViewStyle } from 'react-native';
import { useTheme } from '@/theme/ThemeProvider';
import { withAlpha } from '@/theme/createTheme';
import { Menu, type MenuAnchor, type MenuItem } from '@/components/buttons/Menu/Menu';
import { isDoublePress, opensContextMenu } from './contextMenuLogic';

export * from './contextMenuLogic';

export interface ContextMenuProps {
  /** What the menu offers for this thing (`referenceItems` gives the standard ones), or a function that makes them
   *  when it opens. An empty list opens nothing. */
  items: MenuItem[] | (() => MenuItem[]);
  children: ReactNode;
  /**
   * Keep the outline on after the menu closes: the thing was sent to the chat and waits above the field ("the
   * selection stays", until the message is sent or the chip is taken out). The app knows when, so it says.
   */
  held?: boolean;
  /** A double click (a double tap on a phone): go to the thing (Show in place), as a reference does. */
  onDoublePress?: () => void;
  /** The menu opened or closed. */
  onOpenChange?: (open: boolean) => void;
  /** The outline's corner radius. Default 10. */
  radius?: number;
  /** Width of the menu. Default 220. */
  menuWidth?: number;
  disabled?: boolean;
  /** What the thing is, for a screen reader ("Icon group"). */
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
  className?: string;
}

type WebNode = {
  addEventListener: (t: string, f: (e: Event) => void) => void;
  removeEventListener: (t: string, f: (e: Event) => void) => void;
  getBoundingClientRect: () => { left: number; bottom: number };
};

/**
 * A right-click menu that fits the thing clicked. Wrap the thing: a right-click (a long press on a phone, the Menu
 * key or Shift+F10 from the keyboard) opens the app's items where it was pressed, and the thing keeps a clear outline
 * while the menu is open, and after, while `held`. A double click goes to the thing. Fill it with `referenceItems`
 * (Send to chat outside a chat, Reply inside one, Show in place, Use this only where the app has a place).
 */
export function ContextMenu({
  items,
  children,
  held = false,
  onDoublePress,
  onOpenChange,
  radius = 10,
  menuWidth,
  disabled,
  accessibilityLabel,
  style,
  className,
}: ContextMenuProps) {
  const theme = useTheme();
  const ref = useRef<React.ComponentRef<typeof View>>(null);
  const [open, setOpen] = useState<{ anchor: MenuAnchor; items: MenuItem[] } | null>(null);
  const lastPress = useRef<number | null>(null);

  // The latest props, for the listeners attached once.
  const latest = useRef({ items, onDoublePress, onOpenChange, disabled });
  latest.current = { items, onDoublePress, onOpenChange, disabled };

  const openAt = useCallback((anchor: MenuAnchor) => {
    const { items: given, disabled: off, onOpenChange: changed } = latest.current;
    if (off) return;
    const list = typeof given === 'function' ? given() : given;
    if (!list.length) return;
    setOpen({ anchor, items: list });
    changed?.(true);
  }, []);
  const close = useCallback(() => {
    setOpen(null);
    latest.current.onOpenChange?.(false);
  }, []);

  // Web: the browser's own events, so a right-click anywhere inside the thing works whatever its children are.
  useEffect(() => {
    if (Platform.OS !== 'web') return;
    const node = ref.current as unknown as WebNode | null;
    if (!node?.addEventListener) return;
    const onContext = (e: Event) => {
      if (latest.current.disabled) return;
      const m = e as MouseEvent;
      m.preventDefault();
      m.stopPropagation();
      openAt({ x: m.clientX, y: m.clientY });
    };
    const onDouble = (e: Event) => {
      if (latest.current.disabled || !latest.current.onDoublePress) return;
      e.preventDefault();
      latest.current.onDoublePress();
    };
    const onKey = (e: Event) => {
      const k = e as KeyboardEvent;
      if (latest.current.disabled || !opensContextMenu(k)) return;
      k.preventDefault();
      k.stopPropagation();
      const r = node.getBoundingClientRect();
      openAt({ x: r.left + 8, y: r.bottom + 6 });
    };
    node.addEventListener('contextmenu', onContext);
    node.addEventListener('dblclick', onDouble);
    node.addEventListener('keydown', onKey);
    return () => {
      node.removeEventListener('contextmenu', onContext);
      node.removeEventListener('dblclick', onDouble);
      node.removeEventListener('keydown', onKey);
    };
  }, [openAt]);

  const lit = !!open || held;
  const outline = {
    borderRadius: radius,
    outlineWidth: 2,
    outlineStyle: 'solid',
    outlineOffset: 2,
    outlineColor: lit ? theme.colors.primary : 'transparent',
    backgroundColor: lit ? withAlpha(theme.colors.primary, 0.14) : undefined,
  } as ViewStyle;

  const menu = open ? <Menu open onClose={close} items={open.items} anchor={open.anchor} width={menuWidth} /> : null;

  if (Platform.OS === 'web') {
    return (
      <View
        ref={ref}
        className={className}
        style={[outline, style]}
        focusable={!disabled}
        accessibilityLabel={accessibilityLabel}
        accessibilityHint={disabled ? undefined : 'Right-click or Shift+F10 for its menu'}
      >
        {children}
        {menu}
      </View>
    );
  }

  // A phone: a long press opens the menu where the finger is; two taps go to the thing.
  return (
    <Pressable
      ref={ref as React.Ref<React.ComponentRef<typeof Pressable>>}
      className={className}
      style={[outline, style]}
      disabled={disabled}
      accessibilityLabel={accessibilityLabel}
      accessibilityHint={disabled ? undefined : 'Hold for its menu'}
      accessibilityActions={[{ name: 'longpress', label: 'Menu' }]}
      onAccessibilityAction={(e) => {
        if (e.nativeEvent.actionName === 'longpress') openAt({ x: 24, y: 120 });
      }}
      onLongPress={(e: GestureResponderEvent) => openAt({ x: e.nativeEvent.pageX, y: e.nativeEvent.pageY })}
      onPress={
        onDoublePress
          ? () => {
              const now = Date.now();
              if (isDoublePress(lastPress.current, now)) {
                lastPress.current = null;
                onDoublePress();
              } else lastPress.current = now;
            }
          : undefined
      }
    >
      {children}
      {menu}
    </Pressable>
  );
}
