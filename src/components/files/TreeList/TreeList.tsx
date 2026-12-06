import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AccessibilityInfo,
  Animated,
  PanResponder,
  Platform,
  Pressable,
  ScrollView,
  View,
  type GestureResponderEvent,
  type PanResponderGestureState,
  type ScrollViewProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { cn } from '@/utils/cn';
import { useTheme } from '@/theme/ThemeProvider';
import { Icon } from '@/icons/Icon';
import { Text } from '@/components/foundations/Text/Text';
import {
  planTreeDrop,
  treeHitAt,
  treeRange,
  treeTops,
  treeWithout,
  type TreeDrop,
  type TreeHit,
  type TreeRow,
} from './treeLogic';

const HOLD_MS = 350;
/** One breath of a busy row: in and out, slow enough to be felt rather than watched. */
const BREATH_MS = 1600;
const SLOP = 6;
const SWIPE = 56;
const web = Platform.OS === 'web';

export interface TreeListProps {
  /** The rows as shown, top to bottom: a closed container's rows are left out. */
  rows: TreeRow[];
  /** The `parent` of the top-level rows. Default `root`. */
  rootKey?: string;
  onOpen?: (row: TreeRow) => void;
  onToggle?: (row: TreeRow) => void;
  /** A drop that is allowed and changes something. Without it nothing can be dragged. */
  onDrop?: (drop: TreeDrop) => void;
  /** Refuse a place: letting go there does nothing. */
  canDrop?: (drop: TreeDrop) => boolean;
  /** Asked for a row's menu: a hold, a right-click, or the three dots. `at` is in window coordinates. */
  onMenu?: (row: TreeRow, at: { x: number; y: number }) => void;
  /** The row now on screen (the page that is open): lit the way a sidebar's chosen row is, with no checkboxes. */
  current?: string | null;
  /** Select mode: the picked keys. Every row shows a checkbox and a tap picks it. */
  selected?: string[] | null;
  /** Also called by cmd/ctrl-click and shift-click, which start select mode with a mouse. */
  onSelect?: (keys: string[]) => void;
  renderIcon?: (row: TreeRow, color: string) => React.ReactNode;
  /** Drawn at the right end in place of the row's `trailing` text (a CountBadge, say). Wins over `trailing`. */
  renderTrailing?: (row: TreeRow) => React.ReactNode;
  /** Row height in px. Default 40. */
  rowHeight?: number;
  /** Indent per level in px. Default 18. */
  indent?: number;
  header?: React.ReactNode;
  footer?: React.ReactNode;
  refreshControl?: ScrollViewProps['refreshControl'];
  className?: string;
  style?: StyleProp<ViewStyle>;
}

type Drag = { row: TreeRow; keys: string[]; y: number; hit: TreeHit | null; drop: TreeDrop | null };

/**
 * A compact, indented list of things and the containers that hold them: a file list, a sidebar. Drag to reorder or to
 * move into a container, hold or right-click for a menu, slide left for the three dots, pick several with checkboxes.
 * Touch: hold, then drag. Mouse: just drag. It keeps no data: `onDrop` says what to change.
 */
export function TreeList(props: TreeListProps) {
  const {
    rows,
    rootKey = 'root',
    renderIcon,
    rowHeight = 40,
    indent = 18,
    header,
    footer,
    refreshControl,
    selected,
    current,
    className,
    style,
  } = props;
  const { colors } = useTheme();
  // a gesture outlives many redraws: everything it reads comes through this
  const live = useRef({ ...props, rootKey, rowHeight });
  live.current = { ...props, rootKey, rowHeight };
  const box = useRef<React.ComponentRef<typeof View>>(null),
    list = useRef<React.ComponentRef<typeof View>>(null),
    scroll = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const [drag, setDragState] = useState<Drag | null>(null);
  const dragRef = useRef<Drag | null>(null);
  const setDrag = (d: Drag | null) => {
    dragRef.current = d;
    setDragState(d);
  };
  const [swiped, setSwipedState] = useState<string | null>(null);
  const swipedRef = useRef<string | null>(null);
  const setSwiped = (k: string | null) => {
    swipedRef.current = k;
    setSwipedState(k);
  };
  const anchor = useRef<string | null>(null);
  const g = useRef({
    key: '',
    mouse: false,
    mode: 'idle' as 'idle' | 'press' | 'held' | 'drag' | 'swipe' | 'off',
    x: 0,
    y: 0,
    mod: false,
    shift: false,
    top: 0,
    boxTop: 0,
    boxH: 0,
    at: 0,
    contentH: 0,
    hold: null as any,
    auto: null as any,
  }).current;

  const stop = () => {
    clearTimeout(g.hold);
    clearInterval(g.auto);
  };
  useEffect(() => stop, []);
  const rowOf = (key: string) => live.current.rows.find((r) => r.key === key);

  const place = useCallback((y: number) => {
    const d = dragRef.current;
    if (!d) return;
    const L = live.current;
    g.y = y;
    let { hit, drop } = d;
    const next = treeHitAt(treeWithout(L.rows, d.keys), y - g.top, L.rowHeight, hit?.gapAt ?? -1, L.rootKey);
    if (next) {
      const plan = planTreeDrop(L.rows, d.keys, next, L.rootKey);
      // where nothing would change or it may not go: letting go there does nothing
      if (!plan) {
        hit = next.zone === 'into' && next.gapAt < 0 ? null : next;
        drop = null;
      } else if (!L.canDrop || L.canDrop(plan)) {
        hit = next;
        drop = plan;
      } else {
        hit = null;
        drop = null;
      }
    }
    setDrag({ ...d, y: y - g.boxTop, hit, drop });
  }, []);

  const startDrag = useCallback((y: number) => {
    const L = live.current,
      row = rowOf(g.key);
    if (!row || row.locked || !L.onDrop) {
      g.mode = 'off';
      return;
    }
    const picked = L.selected?.includes(row.key) ? L.selected : [row.key];
    g.mode = 'drag';
    setSwiped(null);
    setDrag({ row, keys: treeTops(L.rows, picked), y: y - g.boxTop, hit: null, drop: null });
    g.auto = setInterval(() => {
      // near an edge the list scrolls by itself, also while the finger rests
      const inY = g.y - g.boxTop,
        dy = inY < 48 ? -10 : inY > g.boxH - 48 ? 10 : 0;
      const to = Math.max(0, Math.min(Math.max(0, g.contentH - g.boxH), g.at + dy));
      if (!dy || to === g.at) return;
      g.top -= to - g.at;
      g.at = to;
      scroll.current?.scrollTo({ y: to, animated: false });
      place(g.y);
    }, 16);
    place(y);
  }, []);

  const press = useCallback((key: string) => {
    const L = live.current,
      row = rowOf(key);
    if (!row) return;
    if (swipedRef.current) {
      setSwiped(null);
      return;
    }
    if (L.onSelect && g.shift) {
      L.onSelect([...new Set([...(L.selected ?? []), ...treeRange(L.rows, anchor.current ?? key, key)])]);
      return;
    }
    anchor.current = key;
    if (L.onSelect && (L.selected || g.mod)) {
      const s = L.selected ?? [];
      L.onSelect(s.includes(key) ? s.filter((k) => k !== key) : [...s, key]);
      return;
    }
    if (row.container) L.onToggle?.(row);
    else L.onOpen?.(row);
  }, []);

  const finish = (done: boolean) => {
    stop();
    const d = dragRef.current,
      mode = g.mode,
      key = g.key;
    g.mode = 'idle';
    setDrag(null);
    if (!done) return; // interrupted: nothing moves
    if (mode === 'drag') {
      if (d?.drop) live.current.onDrop?.(d.drop);
    } else if (mode === 'held') {
      const row = rowOf(key);
      if (row) live.current.onMenu?.(row, { x: g.x, y: g.y });
    } else if (mode === 'press') press(key);
  };
  const finishRef = useRef(finish);
  finishRef.current = finish;

  const pan = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => g.key !== '',
      onPanResponderGrant: (e: GestureResponderEvent) => {
        stop();
        const n: any = e.nativeEvent;
        g.mode = 'press';
        g.x = n.pageX;
        g.y = n.pageY;
        list.current?.measureInWindow((_x, y) => {
          g.top = y;
        });
        box.current?.measureInWindow((_x, y, _w, h) => {
          g.boxTop = y;
          g.boxH = h;
        });
        if (!g.mouse)
          g.hold = setTimeout(() => {
            if (g.mode === 'press') {
              g.mode = 'held';
              setHeld(true);
            }
          }, HOLD_MS);
      },
      onPanResponderMove: (_e, s: PanResponderGestureState) => {
        const far = Math.hypot(s.dx, s.dy) > SLOP;
        if (g.mode === 'press' && far) {
          clearTimeout(g.hold);
          if (g.mouse) startDrag(s.moveY);
          else if (s.dx < 0 && Math.abs(s.dx) > Math.abs(s.dy) * 1.5 && live.current.onMenu) g.mode = 'swipe';
          else g.mode = 'off'; // a scroll
        } else if (g.mode === 'held' && far) startDrag(s.moveY);
        else if (g.mode === 'drag') place(s.moveY);
        if (g.mode === 'swipe') {
          const k = s.dx < -SWIPE / 2 ? g.key : null;
          if (k !== swipedRef.current) setSwiped(k);
        }
      },
      // the ScrollView may take a press that turned out to be a scroll, never a held or dragged row
      onPanResponderTerminationRequest: () => g.mode === 'press' || g.mode === 'off',
      onShouldBlockNativeResponder: () => false,
      onPanResponderRelease: () => {
        setHeld(false);
        finishRef.current(true);
      },
      onPanResponderTerminate: () => {
        setHeld(false);
        finishRef.current(false);
      },
    }),
  ).current;
  const [held, setHeld] = useState(false);

  useEffect(() => {
    // Escape drops nothing
    if (!web || !drag || typeof window === 'undefined') return;
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        finishRef.current(false);
        g.mode = 'off';
      }
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [!drag]);

  const shown = drag ? treeWithout(rows, drag.keys) : rows;
  const at = new Map(shown.map((r, i) => [r.key, i]));
  const gapAt = drag?.hit?.gapAt ?? -1;
  const into = drag?.hit?.zone === 'into' && drag.drop ? drag.hit.key : null;
  const icon = (r: TreeRow) =>
    renderIcon?.(r, colors.primary) ?? (
      <Svg width={18} height={18} viewBox="0 0 24 24">
        <Path
          fill={colors.primary}
          d={
            r.container
              ? 'M3 6.5A2.5 2.5 0 0 1 5.5 4h3.6c.6 0 1.2.24 1.6.66L12.2 6.2H18.5A2.5 2.5 0 0 1 21 8.7v8.8a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5v-11Z'
              : 'M6.5 2.5h7.3c.53 0 1.04.21 1.41.59l4.2 4.2c.38.37.59.88.59 1.41V19a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 19V5a2.5 2.5 0 0 1 2.5-2.5Z'
          }
        />
      </Svg>
    );

  return (
    <View ref={box} className={cn('flex-1', className)} style={style}>
      <ScrollView
        ref={scroll}
        scrollEnabled={!held && !drag}
        scrollEventThrottle={16}
        keyboardShouldPersistTaps="handled"
        refreshControl={refreshControl}
        onScroll={(e) => {
          if (g.mode !== 'drag') g.at = e.nativeEvent.contentOffset.y;
        }}
        onContentSizeChange={(_w, h) => {
          g.contentH = h;
        }}
      >
        {header}
        <View ref={list} accessibilityRole="list" {...pan.panHandlers} style={{ minHeight: rows.length * rowHeight }}>
          {rows.map((r) => {
            const n = at.get(r.key),
              gone = n === undefined;
            const on = !!selected?.includes(r.key);
            // In select mode the checkboxes say what is picked; the open page is lit only outside it.
            const here = !selected && current === r.key;
            const start = {
              onTouchStart: () => {
                g.key = r.key;
                g.mouse = false;
              },
            };
            const mouse: object = web
              ? {
                  onPointerDown: (e: any) => {
                    g.key = e.button === 0 || e.nativeEvent?.button === 0 ? r.key : '';
                    g.mouse = (e.pointerType ?? e.nativeEvent?.pointerType) === 'mouse';
                    const k = e.nativeEvent ?? e;
                    g.mod = !!(k.metaKey || k.ctrlKey);
                    g.shift = !!k.shiftKey;
                  },
                  onContextMenu: (e: any) => {
                    if (!live.current.onMenu) return;
                    e.preventDefault?.();
                    stop();
                    if (g.mode !== 'held')
                      live.current.onMenu(r, {
                        x: e.clientX ?? e.nativeEvent?.clientX,
                        y: e.clientY ?? e.nativeEvent?.clientY,
                      });
                  },
                }
              : {};
            return (
              <View
                key={r.key}
                {...start}
                {...mouse}
                testID={`tree-row-${r.key}`}
                accessible
                accessibilityRole="button"
                accessibilityLabel={r.label}
                aria-selected={on}
                aria-current={here ? 'page' : undefined}
                aria-expanded={r.container ? !!r.open : undefined}
                accessibilityActions={[
                  { name: 'activate' },
                  ...(props.onMenu ? [{ name: 'menu', label: 'More' }] : []),
                ]}
                onAccessibilityAction={(e) => {
                  if (e.nativeEvent.actionName === 'menu') props.onMenu?.(r, { x: 0, y: 0 });
                  else press(r.key);
                }}
                className={cn(
                  'flex-row items-center overflow-hidden pr-3',
                  web && 'cursor-pointer select-none',
                  into === r.key && 'rounded-lg bg-primary/20',
                  (on || (held && g.key === r.key)) && 'bg-overlay/[0.08]',
                  here && 'rounded-lg bg-selected',
                )}
                style={{
                  height: gone ? 0 : rowHeight,
                  opacity: gone ? 0 : 1,
                  paddingLeft: 12 + r.depth * indent,
                  transform: [{ translateY: !gone && gapAt >= 0 && n >= gapAt ? rowHeight : 0 }],
                }}
              >
                {r.busy ? <Breath /> : null}
                {selected ? (
                  <View
                    className={cn(
                      'mr-2 h-5 w-5 items-center justify-center rounded-md border',
                      on ? 'border-primary bg-primary' : 'border-overlay/30',
                    )}
                  >
                    {on ? <Icon name="tick" size={14} tone="primary-foreground" /> : null}
                  </View>
                ) : null}
                <View className="w-4 items-center" style={{ transform: [{ rotate: r.open ? '90deg' : '0deg' }] }}>
                  {r.container ? <Icon name="chevron-right" size={12} tone="muted" /> : null}
                </View>
                <View className="mx-2">{icon(r)}</View>
                <View className="flex-1">
                  <Text variant="body" weight={r.container || here ? 'semibold' : 'regular'} truncate>
                    {r.label}
                  </Text>
                  {r.detail ? (
                    <Text variant="micro" tone="muted" truncate>
                      {r.detail}
                    </Text>
                  ) : null}
                </View>
                {props.renderTrailing ? (
                  props.renderTrailing(r)
                ) : r.trailing ? (
                  <Text variant="caption" tone="muted">
                    {r.trailing}
                  </Text>
                ) : null}
                {swiped === r.key && props.onMenu ? (
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={`More for ${r.label}`}
                    className="ml-2 items-center justify-center bg-overlay/[0.12]"
                    style={{ width: SWIPE, height: rowHeight }}
                    onPress={(e) => {
                      setSwiped(null);
                      props.onMenu?.(r, { x: e.nativeEvent.pageX, y: e.nativeEvent.pageY });
                    }}
                  >
                    <Icon name="more" size={18} tone="foreground" />
                  </Pressable>
                ) : null}
              </View>
            );
          })}
        </View>
        {footer}
      </ScrollView>
      {drag ? (
        <View
          pointerEvents="none"
          className="absolute left-2 right-2 flex-row items-center rounded-lg border border-primary bg-pane px-3"
          style={{ top: drag.y - rowHeight / 2, height: rowHeight, opacity: 0.72 }}
        >
          {icon(drag.row)}
          <View className="ml-2 flex-1">
            <Text variant="body" weight="semibold" truncate>
              {drag.row.label}
            </Text>
          </View>
          {drag.keys.length > 1 ? (
            <Text variant="caption" tone="muted">
              {String(drag.keys.length)}
            </Text>
          ) : null}
        </View>
      ) : null}
    </View>
  );
}

/**
 * The busy row's breath: a faint primary tint behind the row that swells and fades. Under reduced motion it
 * holds still at half strength, so the row is still marked.
 */
function Breath() {
  const { colors } = useTheme();
  const level = useRef(new Animated.Value(0.5)).current;
  const [still, setStill] = useState(false);
  useEffect(() => {
    let on = true;
    AccessibilityInfo.isReduceMotionEnabled?.()
      .then((v) => on && setStill(!!v))
      .catch(() => {});
    const sub = AccessibilityInfo.addEventListener?.('reduceMotionChanged', (v) => setStill(!!v));
    return () => {
      on = false;
      sub?.remove?.();
    };
  }, []);
  useEffect(() => {
    if (still) {
      level.setValue(0.5);
      return;
    }
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(level, { toValue: 1, duration: BREATH_MS / 2, useNativeDriver: !web }),
        Animated.timing(level, { toValue: 0, duration: BREATH_MS / 2, useNativeDriver: !web }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [still, level]);
  return (
    <Animated.View
      pointerEvents="none"
      style={{
        position: 'absolute',
        top: 2,
        bottom: 2,
        left: 4,
        right: 4,
        borderRadius: 8,
        backgroundColor: colors.primary,
        opacity: level.interpolate({ inputRange: [0, 1], outputRange: [0.04, 0.14] }),
      }}
    />
  );
}
