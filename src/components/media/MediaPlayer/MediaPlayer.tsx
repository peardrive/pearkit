import React, { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import {
  Animated,
  PanResponder,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
  type GestureResponderEvent,
  type PanResponderGestureState,
  type ViewStyle,
} from 'react-native';

import { PlayerIcon } from './PlayerIcon';
import { PlayerMenu, type PlayerGlass } from './PlayerMenu';
import {
  applyPlayback,
  barPercent,
  barTarget,
  clockText,
  CONTROLS_HIDE_MS,
  controlsAfterTap,
  controlsMayHide,
  controlsPinned,
  EMPTY_READING,
  engineAudioChoices,
  engineCaptionChoices,
  engineHasAudioTracks,
  JUMP_SECONDS,
  menuBox,
  menuLines,
  type MenuLine,
  NORMAL_SPEED,
  playerEdges,
  pressJump,
  pressPlayPause,
  readEngine,
  safely,
  swipeAction,
  swipeAxis,
  swipeOffset,
  type AudioChoice,
  type CaptionChoice,
  type Edges,
  type EngineReading,
  type MediaEngine,
  type PlayerKind,
  type PlayerSettings,
  type SwipeAction,
  type SwipeAxis,
} from './playerLogic';
import {
  canStep,
  doubleTapView,
  dragView,
  fittedSize,
  isDoubleTap,
  isZoomed,
  nextTurn,
  pinchView,
  restView,
  stepView,
  turnedSize,
  wheelView,
  ZOOM_FIT,
  zoomLabel,
  zoomTakesTouch,
  type ZoomPoint,
  type ZoomSize,
  type ZoomView,
} from './zoomLogic';

/**
 * The media player: one set of controls for video, sound and pictures, the same on iPhone,
 * Android and the web.
 *
 * It draws the controls and decides what every touch does; it does not play anything itself.
 * The app hands it an `engine` (a few calls onto whatever plays the file there) and, for a
 * video or a picture, the picture itself as `children`. Every button goes through
 * `playerLogic.ts`, which is where the rules are tested.
 *
 * It fills the space it is given and never opens a window of its own: the options menu is a
 * layer inside it. Turning the screen is the app's job, because the window that holds the
 * player has to allow it; the player only reports the choice through `onSettingsChange`.
 *
 * A picture can be looked at closely: two fingers pinch it bigger and smaller, a double tap goes close and back, a
 * finger (or the mouse) drags it around while it is close, the wheel and a trackpad pinch grow it about the pointer,
 * and a row at the bottom has the minus, the plus and a quarter turn. While it is close the swipes are the picture's.
 *
 * Swipes: up puts the player away (`onClose`); left and right ask the app for the next or the
 * previous file (`onNext`, `onPrevious`). The app answers by showing a new player for that file.
 */
export type MediaPlayerProps = {
  kind: PlayerKind;
  title: string;
  /** What plays the file. A picture has none. */
  engine?: MediaEngine | null;
  /** The picture: the app's video view, or an image. Sound has none. */
  children?: ReactNode;
  /** Loop and Orientation: the two choices kept for every file. The app stores them. */
  settings: PlayerSettings;
  onSettingsChange: (change: Partial<PlayerSettings>) => void;
  onClose: () => void;
  /** The button beside the options: hand the file to another app. Left out, there is no such button. */
  onShare?: () => void;
  /** Give these when there is a file that way. `playing` says whether this one was playing. */
  onNext?: (state: { playing: boolean }) => void;
  onPrevious?: (state: { playing: boolean }) => void;
  /** Start playing as soon as it opens (a file reached by swiping from one that was playing). */
  autoPlay?: boolean;
  /** The side this player arrives from, when it was reached by a swipe. */
  enterFrom?: 'left' | 'right' | null;
  /** The parts of the screen to keep clear of, as read with the device upright. */
  insets?: Edges;
  /** An extra row under the bar. */
  footer?: ReactNode;
  /** The colour of a switch that is on. */
  accent?: string;
  /** Frosted glass for the menu (a blur view on iPhone). Without it the menu is a dark panel. */
  glass?: PlayerGlass;
  /** What to say when the file cannot be shown, whatever kind of file it is. */
  failedText?: string;
  /** The words on, and spoken for, the share button. */
  shareLabel?: string;
  /**
   * Lines the options box leaves out here. A film shown to a room at one time has no Loop (`['loop']`); an app on a
   * platform that cannot turn the screen leaves out `'orientation'`. A choice left out is not applied either.
   */
  hideLines?: readonly MenuLine[];
  /** Open with the menu showing. For previews. */
  defaultMenuOpen?: boolean;
  /**
   * The picture's own size, when the app knows it. With it a close picture stops at its real edges; without it the
   * whole stage is taken for the picture.
   */
  pictureSize?: ZoomSize | null;
  /** `false`: a picture is only shown fitted, with no pinch, no double tap and no row of zoom buttons. */
  zoomable?: boolean;
};

// Animations run on the device's own thread where there is one; a browser has none.
const NATIVE = Platform.OS !== 'web';
const WEB = !NATIVE;
const NO_INSETS: Edges = { top: 0, bottom: 0, left: 0, right: 0 };
/** How far to the side a player starts when it arrives by a swipe. */
const ARRIVE_FROM = 72;

function sameReading(a: EngineReading, b: EngineReading): boolean {
  return (
    a.playing === b.playing &&
    a.failed === b.failed &&
    a.duration === b.duration &&
    Math.abs(a.position - b.position) < 0.05
  );
}

function sameCaptions(
  a: readonly (CaptionChoice | AudioChoice)[],
  b: readonly (CaptionChoice | AudioChoice)[],
): boolean {
  return a.length === b.length && a.every((c, i) => c.key === b[i]?.key && c.selected === b[i]?.selected);
}

export function MediaPlayer({
  kind,
  title,
  engine = null,
  children,
  settings,
  onSettingsChange,
  onClose,
  onShare,
  onNext,
  onPrevious,
  autoPlay = false,
  enterFrom = null,
  insets = NO_INSETS,
  footer,
  accent = '#a6ce39',
  glass,
  failedText = 'Cannot display this file.',
  shareLabel = 'Open in another app',
  hideLines,
  defaultMenuOpen = false,
  pictureSize = null,
  zoomable = true,
}: MediaPlayerProps) {
  const [size, setSize] = useState({ width: 0, height: 0 });
  const sideways = size.width > size.height && size.height > 0;
  // A phone on its side moves its cut-out to a side, so the upright insets are turned with it. A wide window is not
  // a turned phone: on the web (a desktop window, a WebView whose env() insets already follow the turn) the insets
  // are kept as given, or the Mac's title bar inset vanished under the traffic lights (rKeyChat, 2026-11-25).
  const edges = playerEdges(insets, sideways && !WEB);

  const [reading, setReading] = useState<EngineReading>(EMPTY_READING);
  const [speed, setSpeed] = useState(NORMAL_SPEED);
  const lines = menuLines(kind, { audioTracks: engineHasAudioTracks(engine) }, hideLines);
  const noLoop = !!hideLines?.includes('loop');
  const [menuOpen, setMenuOpen] = useState(defaultMenuOpen && lines.length > 0);
  const menuRise = useRef(new Animated.Value(defaultMenuOpen ? 1 : 0)).current;
  const [captions, setCaptions] = useState<CaptionChoice[]>([]);
  /** The caption track last shown for this file, so off and on again returns to it. */
  const [captionMemory, setCaptionMemory] = useState(-1);
  const [audioTracks, setAudioTracks] = useState<AudioChoice[]>([]);
  const [barWidth, setBarWidth] = useState(0);
  /** Where the finger is on the bar, in seconds, while it is down. */
  const [scrub, setScrub] = useState<number | null>(null);
  const barLeft = useRef(0);
  const lastScrubSeek = useRef(0);

  const [controlsShown, setControlsShown] = useState(true);
  const controlsOpacity = useRef(new Animated.Value(1)).current;
  /** Counts touches on the controls, so each one restarts the wait before they hide. */
  const [touches, setTouches] = useState(0);

  // The engine does not announce its position; read it four times a second.
  useEffect(() => {
    if (!engine) return;
    const tick = () => {
      const next = readEngine(engine);
      setReading((prev) => (sameReading(prev, next) ? prev : next));
    };
    tick();
    const id = setInterval(tick, 250);
    return () => clearInterval(id);
  }, [engine]);

  // A file may list its captions and sound tracks a moment after it opens; keep the open menu up to date.
  useEffect(() => {
    if (!engine || !menuOpen) return;
    const look = () => {
      const next = engineCaptionChoices(engine);
      setCaptions((prev) => (sameCaptions(prev, next) ? prev : next));
      const sound = engineAudioChoices(engine);
      setAudioTracks((prev) => (sameCaptions(prev, sound) ? prev : sound));
    };
    look();
    const id = setInterval(look, 500);
    return () => clearInterval(id);
  }, [engine, menuOpen]);

  // Loop is the user's standing choice; speed belongs to this file. Both go onto every engine.
  useEffect(() => {
    applyPlayback(engine, { loop: noLoop ? false : settings.loop, speed });
  }, [engine, settings.loop, noLoop, speed]);

  // A file reached by swiping from one that was playing carries on playing.
  useEffect(() => {
    if (autoPlay && engine) safely(() => engine.play(), undefined);
    // Only when the player opens: a later change of `autoPlay` is not a press on Play.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [engine]);

  // Stop the sound the moment the player goes away.
  useEffect(() => () => safely(() => engine?.pause(), undefined), [engine]);

  const showControls = useCallback(() => {
    setControlsShown(true);
    setTouches((n) => n + 1);
    Animated.timing(controlsOpacity, { toValue: 1, duration: 150, useNativeDriver: NATIVE }).start();
  }, [controlsOpacity]);

  const hideControls = useCallback(() => {
    Animated.timing(controlsOpacity, { toValue: 0, duration: 250, useNativeDriver: NATIVE }).start(({ finished }) => {
      if (finished) setControlsShown(false);
    });
  }, [controlsOpacity]);

  const state = { kind, playing: reading.playing, menuOpen, scrubbing: scrub !== null, failed: reading.failed };
  const mayHide = controlsMayHide(state);
  const pinned = controlsPinned(state);

  useEffect(() => {
    if (pinned) {
      // Paused, ended, failed or the menu is open: the controls belong on screen.
      if (!controlsShown) showControls();
      return;
    }
    if (!mayHide || !controlsShown) return;
    const id = setTimeout(hideControls, CONTROLS_HIDE_MS);
    return () => clearTimeout(id);
  }, [pinned, mayHide, controlsShown, touches, showControls, hideControls]);

  // ---- A close look at a picture ------------------------------------------------------------

  const zooms = kind === 'image' && zoomable;
  /** Quarter turns to the right. */
  const [turns, setTurns] = useState(0);
  /** The view at rest, for the words and the buttons; `view` is the view right now, under the fingers. */
  const [zoom, setZoom] = useState<ZoomView>(ZOOM_FIT);
  const view = useRef<ZoomView>(ZOOM_FIT);
  const zoomScale = useRef(new Animated.Value(1)).current;
  const zoomPan = useRef(new Animated.ValueXY({ x: 0, y: 0 })).current;
  const rootRef = useRef<React.ElementRef<typeof View>>(null);
  /** Where the player's top left corner is on the page, so a touch can be placed inside it. */
  const origin = useRef<ZoomPoint>({ x: 0, y: 0 });
  const lastTap = useRef<{ at: number; point: ZoomPoint } | null>(null);
  const fitted = fittedSize(size, pictureSize, turns);

  const showView = useCallback(
    (next: ZoomView, glide: boolean) => {
      view.current = next;
      if (!glide) {
        zoomScale.setValue(next.scale);
        zoomPan.setValue({ x: next.x, y: next.y });
        return;
      }
      Animated.parallel([
        Animated.spring(zoomScale, { toValue: next.scale, bounciness: 0, speed: 22, useNativeDriver: NATIVE }),
        Animated.spring(zoomPan, {
          toValue: { x: next.x, y: next.y },
          bounciness: 0,
          speed: 22,
          useNativeDriver: NATIVE,
        }),
      ]).start();
    },
    [zoomScale, zoomPan],
  );

  /** The picture comes to rest: the words and the buttons follow. */
  const restAt = useCallback(
    (next: ZoomView, glide = true) => {
      showView(next, glide);
      setZoom((prev) => (prev.scale === next.scale && prev.x === next.x && prev.y === next.y ? prev : next));
    },
    [showView],
  );

  const onZoomStep = useCallback(
    (direction: 1 | -1) => {
      restAt(stepView(view.current, direction, size, fitted));
      showControls();
    },
    [restAt, size, fitted, showControls],
  );

  const onTurn = useCallback(() => {
    setTurns(nextTurn);
    restAt(ZOOM_FIT, false);
    showControls();
  }, [restAt, showControls]);

  // The wheel and a trackpad pinch, in a browser: grow about the pointer.
  useEffect(() => {
    if (!WEB || !zooms) return;
    const node = rootRef.current as unknown as HTMLElement | null;
    if (!node?.addEventListener) return;
    const onWheel = (e: WheelEvent) => {
      const now = live.current;
      if (now.busy) return;
      e.preventDefault();
      const box = node.getBoundingClientRect();
      const point = { x: e.clientX - box.left, y: e.clientY - box.top };
      // a pinch on a trackpad arrives as a wheel with Control held, in small steps
      const delta = e.ctrlKey ? e.deltaY * 4 : e.deltaY;
      restAt(wheelView(view.current, point, delta, now.size, now.fitted), false);
    };
    node.addEventListener('wheel', onWheel, { passive: false });
    return () => node.removeEventListener('wheel', onWheel);
  }, [zooms, restAt]);

  const onPictureTap = useCallback(
    (e?: GestureResponderEvent) => {
      if (controlsAfterTap(controlsShown, reading.playing, kind)) showControls();
      else hideControls();
      if (!zooms) return;
      // The second of two quick taps on one spot: close in on it, or back to the fit. The controls were shown or
      // hidden by the first and are put back by the second, so a double tap leaves them as they were.
      const n = e?.nativeEvent;
      const point = n ? { x: n.pageX - origin.current.x, y: n.pageY - origin.current.y } : null;
      if (!point || !Number.isFinite(point.x) || !Number.isFinite(point.y)) return;
      const tap = { at: Date.now(), point };
      if (isDoubleTap(lastTap.current, tap)) {
        lastTap.current = null;
        restAt(doubleTapView(view.current, point, size, fitted));
      } else {
        lastTap.current = tap;
      }
    },
    [controlsShown, reading.playing, kind, showControls, hideControls, zooms, restAt, size, fitted],
  );

  const refresh = useCallback(() => setReading(readEngine(engine)), [engine]);

  const onPlayPause = useCallback(() => {
    pressPlayPause(engine);
    refresh();
    showControls();
  }, [engine, refresh, showControls]);

  const onJump = useCallback(
    (delta: number) => {
      const landed = pressJump(engine, delta);
      setReading((prev) => ({ ...prev, position: landed }));
      showControls();
    },
    [engine, showControls],
  );

  // The bar follows the finger; the engine is moved a few times a second while it drags and
  // once more, exactly, when it lifts.
  const scrubTo = useCallback(
    (e: GestureResponderEvent, final: boolean) => {
      const target = barTarget(e.nativeEvent.pageX - barLeft.current, barWidth, reading.duration);
      if (target === null) {
        setScrub(null);
        return;
      }
      const now = Date.now();
      if (final || now - lastScrubSeek.current > 200) {
        lastScrubSeek.current = now;
        safely(() => engine?.seekTo(target), undefined);
      }
      if (final) {
        setReading((prev) => ({ ...prev, position: target }));
        setScrub(null);
        showControls();
      } else {
        setScrub(target);
      }
    },
    [barWidth, reading.duration, engine, showControls],
  );

  const openMenu = useCallback(() => {
    setCaptions(engineCaptionChoices(engine));
    setAudioTracks(engineAudioChoices(engine));
    setMenuOpen(true);
    showControls();
    menuRise.setValue(0);
    Animated.timing(menuRise, { toValue: 1, duration: 130, useNativeDriver: NATIVE }).start();
  }, [engine, showControls, menuRise]);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    showControls();
  }, [showControls]);

  const onCaption = useCallback(
    (index: number) => {
      safely(() => engine?.chooseCaption(index), undefined);
      if (index >= 0) setCaptionMemory(index);
      setCaptions(engineCaptionChoices(engine));
    },
    [engine],
  );

  const onAudioTrack = useCallback(
    (index: number) => {
      safely(() => engine?.chooseAudioTrack?.(index), undefined);
      setAudioTracks(engineAudioChoices(engine));
    },
    [engine],
  );

  // ---- Swipes -------------------------------------------------------------------------------

  const slide = useRef(
    new Animated.ValueXY({ x: enterFrom === 'right' ? ARRIVE_FROM : enterFrom === 'left' ? -ARRIVE_FROM : 0, y: 0 }),
  ).current;
  const arrive = useRef(new Animated.Value(enterFrom ? 0 : 1)).current;
  const axis = useRef<SwipeAxis | null>(null);
  const leaving = useRef(false);
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    if (enterFrom) {
      Animated.parallel([
        Animated.timing(slide, { toValue: { x: 0, y: 0 }, duration: 190, useNativeDriver: NATIVE }),
        Animated.timing(arrive, { toValue: 1, duration: 190, useNativeDriver: NATIVE }),
      ]).start();
    }
    return () => {
      mounted.current = false;
    };
    // Once, as the player opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // The swipe handlers are made once; this is how they see the present.
  const live = useRef({
    busy: false,
    size,
    fitted,
    zooms,
    playing: false,
    onClose,
    onNext,
    onPrevious,
  });
  live.current = {
    busy: menuOpen || scrub !== null,
    size,
    fitted,
    zooms,
    playing: reading.playing,
    onClose,
    onNext,
    onPrevious,
  };

  /** The fingers and the view as a pinch or a drag began; begun again whenever a finger lands or lifts. */
  const hold = useRef<{ fingers: number; view: ZoomView; a: ZoomPoint; b: ZoomPoint } | null>(null);
  /** This touch is a look around the picture, not a swipe. */
  const looking = useRef(false);

  function fingersOf(e: GestureResponderEvent): ZoomPoint[] {
    const n = e.nativeEvent;
    const list = n.touches && n.touches.length ? n.touches : [n];
    return Array.from(list, (t) => ({ x: t.pageX - origin.current.x, y: t.pageY - origin.current.y }));
  }

  function look(e: GestureResponderEvent) {
    const now = live.current;
    const fingers = fingersOf(e);
    const a = fingers[0];
    if (!a) return;
    const b = fingers[1] ?? a;
    const count = Math.min(2, fingers.length);
    if (!hold.current || hold.current.fingers !== count) {
      hold.current = { fingers: count, view: view.current, a, b };
      return;
    }
    const from = hold.current;
    showView(
      count === 2
        ? pinchView(from, { a, b }, now.size)
        : dragView(from.view, { dx: a.x - from.a.x, dy: a.y - from.a.y }, now.size, now.fitted),
      false,
    );
  }

  function lookEnds() {
    const now = live.current;
    looking.current = false;
    hold.current = null;
    restAt(restView(view.current, now.size, now.fitted));
  }

  const swipes = useRef(
    PanResponder.create({
      // Asked only once a finger moves, so a tap still reaches the button under it.
      onMoveShouldSetPanResponder: (_e, g) => {
        if (live.current.busy || leaving.current) return false;
        if (live.current.zooms && zoomTakesTouch(view.current, g.numberActiveTouches)) {
          // one finger has to travel a little, or a tap on a close picture would never be a tap
          if (g.numberActiveTouches < 2 && Math.hypot(g.dx, g.dy) < 4) return false;
          looking.current = true;
          hold.current = null;
          return true;
        }
        const found = swipeAxis(g.dx, g.dy);
        if (!found) return false;
        axis.current = found;
        return true;
      },
      onPanResponderTerminationRequest: () => false,
      onPanResponderMove: (e, g) => {
        // a second finger landing on a swipe turns it into a pinch
        if (!looking.current && live.current.zooms && g.numberActiveTouches >= 2) {
          looking.current = true;
          hold.current = null;
          settle();
        }
        if (looking.current) look(e);
        else slide.setValue(swipeOffset({ axis: axis.current, dx: g.dx, dy: g.dy }, room()));
      },
      onPanResponderRelease: (_e, g) => (looking.current ? lookEnds() : finish(g)),
      onPanResponderTerminate: () => (looking.current ? lookEnds() : settle()),
    }),
  ).current;

  function room() {
    const now = live.current;
    return { ...now.size, hasNext: !!now.onNext, hasPrevious: !!now.onPrevious };
  }

  function settle() {
    axis.current = null;
    Animated.spring(slide, { toValue: { x: 0, y: 0 }, bounciness: 0, speed: 20, useNativeDriver: NATIVE }).start();
  }

  function finish(g: PanResponderGestureState) {
    const action = swipeAction({ axis: axis.current, dx: g.dx, dy: g.dy, vx: g.vx, vy: g.vy }, room());
    if (!action) {
      settle();
      return;
    }
    leave(action);
  }

  function leave(action: SwipeAction) {
    leaving.current = true;
    axis.current = null;
    const { width, height } = live.current.size;
    const to =
      action === 'close'
        ? { x: 0, y: -Math.max(height, 320) }
        : { x: action === 'next' ? -Math.max(width, 320) : Math.max(width, 320), y: 0 };
    Animated.timing(slide, { toValue: to, duration: 170, useNativeDriver: NATIVE }).start(() => {
      const now = live.current;
      const state = { playing: now.playing };
      if (action === 'close') now.onClose();
      else if (action === 'next') now.onNext?.(state);
      else now.onPrevious?.(state);
      // The app answers by taking this player away. If it could not (the next file has gone),
      // come back rather than leave an empty screen.
      setTimeout(
        () => {
          if (!mounted.current) return;
          leaving.current = false;
          settle();
        },
        action === 'close' ? 1500 : 700,
      );
    });
  }

  // Pulled up, the player fades as it goes.
  const fade = Animated.multiply(
    arrive,
    slide.y.interpolate({ inputRange: [-320, 0], outputRange: [0.35, 1], extrapolate: 'clamp' }),
  );

  // ---- Drawing ------------------------------------------------------------------------------

  const position = scrub ?? reading.position;
  const percent = barPercent(position, reading.duration);
  const sidePad = { paddingLeft: edges.left + 12, paddingRight: edges.right + 12 };
  const failedVideo = kind === 'video' && reading.failed;
  const menuTop = edges.top + 54;
  const menu = menuBox(size, lines.length);

  const jumpRow = (
    <View style={styles.jumpRow}>
      <JumpButton direction="back" onPress={() => onJump(-JUMP_SECONDS)} />
      <Pressable
        style={styles.bigPlay}
        onPress={onPlayPause}
        accessibilityRole="button"
        accessibilityLabel={reading.playing ? 'Pause' : 'Play'}
        hitSlop={8}
      >
        <PlayerIcon name={reading.playing ? 'pause' : 'play'} size={34} />
      </Pressable>
      <JumpButton direction="forward" onPress={() => onJump(JUMP_SECONDS)} />
    </View>
  );

  return (
    <View
      ref={rootRef}
      style={[styles.root, WEB_ROOT, zooms && WEB_NO_BROWSER_ZOOM]}
      onLayout={(e) => {
        const { width, height } = e.nativeEvent.layout;
        setSize((prev) => (prev.width === width && prev.height === height ? prev : { width, height }));
        rootRef.current?.measureInWindow?.((x: number, y: number) => {
          if (Number.isFinite(x) && Number.isFinite(y)) origin.current = { x, y };
        });
      }}
      {...swipes.panHandlers}
    >
      <Animated.View style={[styles.fill, { opacity: fade, transform: slide.getTranslateTransform() }]}>
        {kind === 'audio' ? (
          <View
            style={[styles.audioStage, sidePad, { paddingTop: edges.top + 56, paddingBottom: edges.bottom + 120 }]}
            // The empty part of the stage has to take the touch itself. On an iPhone a swipe that
            // starts where nothing is listening is never offered to the player around it.
            onStartShouldSetResponder={() => true}
          >
            {!sideways && (
              <View style={styles.audioCover}>
                <PlayerIcon name="music" size={76} color="rgba(255,255,255,0.5)" />
              </View>
            )}
            <Text style={styles.audioTitle} numberOfLines={2}>
              {title}
            </Text>
            {jumpRow}
          </View>
        ) : (
          <>
            {/* A file that failed is not drawn at all: iPhone paints its own crossed-out play mark
                over a picture it cannot play, on top of the message below. */}
            {!reading.failed &&
              (zooms ? (
                <Animated.View
                  style={[
                    styles.fill,
                    styles.noTouches,
                    { transform: [...zoomPan.getTranslateTransform(), { scale: zoomScale }] },
                  ]}
                >
                  <View style={[styles.turned, turnedBox(size, turns)]}>{children}</View>
                </Animated.View>
              ) : (
                children
              ))}
            <Pressable
              style={StyleSheet.absoluteFill}
              onPress={onPictureTap}
              accessibilityRole="button"
              accessibilityLabel={controlsShown ? 'Hide controls' : 'Show controls'}
            />
          </>
        )}

        {/* The player gave up on this file: say so and offer the other apps, never a blank screen. */}
        {failedVideo && (
          <View style={[styles.centre, styles.passTouches]}>
            <Text style={styles.failText}>{failedText}</Text>
            {onShare ? (
              <Pressable
                style={styles.pillBtn}
                onPress={onShare}
                accessibilityRole="button"
                accessibilityLabel={shareLabel}
              >
                <PlayerIcon name="share" size={16} />
                <Text style={styles.pillBtnText}>{shareLabel}</Text>
              </Pressable>
            ) : null}
          </View>
        )}

        <Animated.View
          style={[styles.fill, controlsShown ? styles.passTouches : styles.noTouches, { opacity: controlsOpacity }]}
        >
          {kind === 'video' && !reading.failed && <View style={[styles.centre, styles.passTouches]}>{jumpRow}</View>}

          <View style={[styles.topBar, sidePad, { paddingTop: edges.top + 4 }]}>
            <Pressable
              style={styles.topBtn}
              onPress={onClose}
              accessibilityRole="button"
              accessibilityLabel="Back"
              hitSlop={12}
            >
              <PlayerIcon name="back" size={24} />
            </Pressable>
            <Text style={styles.topTitle} numberOfLines={1}>
              {kind === 'audio' ? '' : title}
            </Text>
            {onShare ? (
              <Pressable
                style={styles.topBtn}
                onPress={onShare}
                accessibilityRole="button"
                accessibilityLabel={shareLabel}
                hitSlop={8}
              >
                <PlayerIcon name="share" size={23} />
              </Pressable>
            ) : null}
            {lines.length > 0 && !failedVideo && (
              <Pressable
                style={[styles.topBtn, menuOpen && styles.topBtnOn]}
                onPress={openMenu}
                accessibilityRole="button"
                accessibilityLabel="Player options"
                accessibilityState={{ expanded: menuOpen }}
                hitSlop={8}
              >
                <PlayerIcon name="options" size={23} />
              </Pressable>
            )}
          </View>

          {(kind !== 'image' || zooms || !!footer) && (
            <View style={[styles.bottomBar, sidePad, { paddingBottom: edges.bottom + (sideways ? 8 : 16) }]}>
              {zooms && (
                <View style={styles.zoomRow}>
                  <ZoomButton
                    icon="minus"
                    label="Zoom out"
                    disabled={!canStep(zoom, -1)}
                    onPress={() => onZoomStep(-1)}
                  />
                  <Pressable
                    style={styles.zoomWords}
                    onPress={() => {
                      restAt(ZOOM_FIT);
                      showControls();
                    }}
                    disabled={!isZoomed(zoom)}
                    accessibilityRole="button"
                    accessibilityLabel={
                      isZoomed(zoom) ? `${zoomLabel(zoom)}. Fit the picture` : 'The picture is fitted'
                    }
                    hitSlop={6}
                  >
                    <Text style={styles.timeText}>{zoomLabel(zoom)}</Text>
                  </Pressable>
                  <ZoomButton icon="plus" label="Zoom in" disabled={!canStep(zoom, 1)} onPress={() => onZoomStep(1)} />
                  <View style={styles.zoomGap} />
                  <ZoomButton icon="turn-auto" label="Turn the picture" onPress={onTurn} />
                </View>
              )}
              {/* Nothing to play, so no play button or bar: Back and the other apps are what is left. */}
              {!failedVideo && kind !== 'image' && (
                <View style={styles.barRow}>
                  <Pressable
                    style={styles.smallPlay}
                    onPress={onPlayPause}
                    accessibilityRole="button"
                    accessibilityLabel={reading.playing ? 'Pause playback' : 'Start playback'}
                    hitSlop={10}
                  >
                    <PlayerIcon name={reading.playing ? 'pause' : 'play'} size={22} />
                  </Pressable>
                  <Text style={styles.timeText}>{clockText(position)}</Text>
                  <View
                    style={styles.bar}
                    onLayout={(e) => setBarWidth(e.nativeEvent.layout.width)}
                    onStartShouldSetResponder={() => true}
                    onMoveShouldSetResponder={() => true}
                    onResponderTerminationRequest={() => false}
                    onResponderGrant={(e) => {
                      barLeft.current = e.nativeEvent.pageX - e.nativeEvent.locationX;
                      scrubTo(e, false);
                    }}
                    onResponderMove={(e) => scrubTo(e, false)}
                    onResponderRelease={(e) => scrubTo(e, true)}
                    onResponderTerminate={() => setScrub(null)}
                    accessible
                    accessibilityRole="adjustable"
                    accessibilityLabel="Progress"
                    accessibilityValue={{ min: 0, max: 100, now: Math.round(percent) }}
                    accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
                    onAccessibilityAction={(e) =>
                      onJump(e.nativeEvent.actionName === 'increment' ? JUMP_SECONDS : -JUMP_SECONDS)
                    }
                  >
                    <View style={[styles.barTrack, styles.noTouches]}>
                      <View style={[styles.barFill, { width: `${percent}%` }]} />
                    </View>
                    <View
                      style={[
                        styles.barKnob,
                        styles.noTouches,
                        scrub !== null && styles.barKnobHeld,
                        { left: `${percent}%` },
                      ]}
                    />
                  </View>
                  <Text style={styles.timeText}>{reading.duration > 0 ? clockText(reading.duration) : '—:—'}</Text>
                </View>
              )}
              {footer}
            </View>
          )}
        </Animated.View>

        {menuOpen && (
          <View style={[styles.fill, styles.menuLayer]}>
            {/* Nothing is dimmed: a touch anywhere outside the menu puts it away. */}
            <Pressable
              style={StyleSheet.absoluteFill}
              onPress={closeMenu}
              accessibilityRole="button"
              accessibilityLabel="Close options"
            />
            <Animated.View
              style={[
                styles.menuPlace,
                {
                  top: menuTop,
                  right: edges.right + 12,
                  opacity: menuRise,
                  transform: [{ translateY: menuRise.interpolate({ inputRange: [0, 1], outputRange: [-8, 0] }) }],
                },
              ]}
            >
              <PlayerMenu
                lines={lines}
                width={menu.width}
                maxHeight={Math.max(120, size.height - menuTop - edges.bottom - 10)}
                speed={speed}
                onSpeed={setSpeed}
                loop={settings.loop}
                onLoop={(loop) => onSettingsChange({ loop })}
                rotation={settings.rotation}
                onRotation={(rotation) => onSettingsChange({ rotation })}
                captions={captions}
                captionMemory={captionMemory}
                onCaption={onCaption}
                audioTracks={audioTracks}
                onAudioTrack={onAudioTrack}
                accent={accent}
                glass={glass}
              />
            </Animated.View>
          </View>
        )}
      </Animated.View>
    </View>
  );
}

function JumpButton({ direction, onPress }: { direction: 'back' | 'forward'; onPress: () => void }) {
  const back = direction === 'back';
  return (
    <Pressable
      style={styles.jumpBtn}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={back ? `Back ${JUMP_SECONDS} seconds` : `Forward ${JUMP_SECONDS} seconds`}
      hitSlop={8}
    >
      {/* The ring sits exactly in the middle of its square, so a number in the middle of the
          button is in the middle of the ring. */}
      <PlayerIcon name={back ? 'skip-back' : 'skip-forward'} size={48} />
      <View style={[styles.jumpNumberBox, styles.noTouches]}>
        <Text style={styles.jumpNumber} allowFontScaling={false}>
          {JUMP_SECONDS}
        </Text>
      </View>
    </Pressable>
  );
}

function ZoomButton({
  icon,
  label,
  disabled = false,
  onPress,
}: {
  icon: 'minus' | 'plus' | 'turn-auto';
  label: string;
  disabled?: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      style={[styles.zoomBtn, disabled && styles.zoomBtnOff]}
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled }}
      hitSlop={6}
    >
      <PlayerIcon name={icon} size={20} />
    </Pressable>
  );
}

/** The box a turned picture is fitted in: the stage, on its side for a quarter turn, about the same middle. */
function turnedBox(stage: ZoomSize, turns: number): ViewStyle {
  const box = turnedSize(stage, turns);
  return {
    width: box.width,
    height: box.height,
    left: (stage.width - box.width) / 2,
    top: (stage.height - box.height) / 2,
    transform: [{ rotate: `${turns * 90}deg` }],
  };
}

// A mouse dragging across the player must not select its words.
const WEB_ROOT = (Platform.OS === 'web' ? { userSelect: 'none' } : null) as ViewStyle | null;
// Two fingers on a picture are the player's pinch, not the browser's zoom of the whole page.
const WEB_NO_BROWSER_ZOOM = (Platform.OS === 'web' ? { touchAction: 'none' } : null) as ViewStyle | null;

// Newer React Native has no `absoluteFillObject`; this is the same thing on every version.
const COVER = { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 } as const;

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#000', overflow: 'hidden' },
  fill: { ...COVER },
  centre: { ...COVER, alignItems: 'center', justifyContent: 'center' },
  passTouches: { pointerEvents: 'box-none' },
  noTouches: { pointerEvents: 'none' },

  audioStage: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 20 },
  audioCover: {
    width: '56%',
    aspectRatio: 1,
    maxWidth: 300,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  audioTitle: {
    color: 'rgba(255,255,255,0.92)',
    fontSize: 15,
    fontWeight: '600',
    textAlign: 'center',
    paddingHorizontal: 12,
  },

  jumpRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 34 },
  jumpBtn: { width: 56, height: 56, alignItems: 'center', justifyContent: 'center' },
  jumpNumberBox: { ...COVER, alignItems: 'center', justifyContent: 'center' },
  jumpNumber: {
    color: '#fff',
    fontSize: 12,
    lineHeight: 14,
    fontWeight: '700',
    textAlign: 'center',
    includeFontPadding: false,
    fontVariant: ['tabular-nums'],
  },
  bigPlay: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: 'rgba(0,0,0,0.45)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.35)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  topBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    paddingBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.45)',
  },
  topBtn: { width: 46, height: 46, borderRadius: 23, alignItems: 'center', justifyContent: 'center' },
  topBtnOn: { backgroundColor: 'rgba(255,255,255,0.18)' },
  topTitle: {
    flex: 1,
    color: 'rgba(255,255,255,0.9)',
    fontSize: 14,
    fontWeight: '600',
    paddingHorizontal: 6,
  },

  bottomBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingTop: 8,
    backgroundColor: 'rgba(0,0,0,0.45)',
  },
  turned: { position: 'absolute' },
  zoomRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 },
  zoomBtn: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  zoomBtnOff: { opacity: 0.35 },
  zoomWords: { minWidth: 52, height: 44, alignItems: 'center', justifyContent: 'center' },
  zoomGap: { width: 14 },
  barRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  smallPlay: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  timeText: {
    color: 'rgba(255,255,255,0.88)',
    fontSize: 12,
    fontVariant: ['tabular-nums'],
    minWidth: 34,
    textAlign: 'center',
  },
  bar: { flex: 1, height: 40, justifyContent: 'center' },
  barTrack: {
    height: 4,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.28)',
    overflow: 'hidden',
  },
  barFill: { height: '100%', backgroundColor: '#fff' },
  barKnob: {
    position: 'absolute',
    width: 12,
    height: 12,
    borderRadius: 6,
    marginLeft: -6,
    backgroundColor: '#fff',
  },
  barKnobHeld: { width: 18, height: 18, borderRadius: 9, marginLeft: -9 },

  failText: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 15,
    marginBottom: 14,
    textAlign: 'center',
  },
  pillBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 11,
    paddingHorizontal: 22,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.10)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.20)',
  },
  pillBtnText: { color: '#fff', fontSize: 13, fontWeight: '600' },

  menuLayer: { zIndex: 20 },
  menuPlace: { position: 'absolute' },
});
