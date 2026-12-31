import { useCallback, useEffect, useRef, useState } from 'react';
import { Platform } from 'react-native';
import { createWebRecorder } from '@/debug/recorder';
import type { DebugRecorder, RecordingResult } from '@/debug/types';
import { levelFromSamples, voiceErrorWords, type VoiceState } from './voiceLogic';

/**
 * Turns speech into text. The app supplies it, so Pearkit never holds a key or talks to a service: Pearkit Studio
 * sends the audio to PPQ's transcription from its main process; another app may use anything else.
 */
export type Transcribe = (audio: Blob, mime: string) => Promise<string>;

/** How listening ended: stopped (the words are being written down), cancelled (Esc), or failed (no audio). */
export type VoiceStopReason = 'stopped' | 'cancelled' | 'failed';

export interface VoiceInputOptions {
  transcribe: Transcribe;
  /** The words, once written down. Put them in the field (`appendSpoken(value, text)`); nothing is sent. */
  onText: (text: string) => void;
  /** Listening began. An app can collect what is clicked meanwhile (Studio keeps clicks as chat references). */
  onStart?: () => void;
  /** Listening ended, with why. Called once per `onStart`. */
  onStop?: (reason: VoiceStopReason) => void;
  /**
   * The recorder. Default: `createWebRecorder()` (browsers and Electron). A React Native app passes its own, the
   * same shape the debug notes use.
   */
  recorder?: DebugRecorder;
  /** Esc cancels a recording (web). Default true. */
  escapeCancels?: boolean;
}

export interface VoiceInput {
  state: VoiceState;
  /** Seconds recorded so far (while recording). */
  seconds: number;
  /** The microphone's level, 0..1 (while recording, on the web; 0 elsewhere). */
  level: number;
  /** What went wrong, in words, in the `error` state. */
  error: string | null;
  /** The last recording is kept because writing it down failed: pressing again tries the writing again. */
  canRetry: boolean;
  /** The one press: record, stop and write down, or try the writing again. */
  toggle: () => void;
  start: () => Promise<void>;
  stop: () => Promise<void>;
  /** Stop and throw the recording away (Esc). Also drops a kept recording and an error. */
  cancel: () => void;
}

/** The recording as a Blob: a web recorder hands one over; a native one hands a file, read here. */
async function audioBlob(audio: RecordingResult): Promise<Blob> {
  if (audio.blob) return audio.blob;
  if (audio.uri) return (await fetch(audio.uri)).blob();
  throw new Error('nothing recorded');
}

/**
 * Voice input: press to record, press again to have it written into the field. Nothing is sent and no audio is
 * attached; the app decides what to do with the words. `VoiceButton` draws it; `Composer` takes it with `voice`.
 */
export function useVoiceInput({
  transcribe,
  onText,
  onStart,
  onStop,
  recorder: given,
  escapeCancels = true,
}: VoiceInputOptions): VoiceInput {
  const [state, setState] = useState<VoiceState>('idle');
  const [seconds, setSeconds] = useState(0);
  const [level, setLevel] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [kept, setKept] = useState<RecordingResult | null>(null);

  const recRef = useRef<DebugRecorder | null>(given ?? null);
  if (given) recRef.current = given;
  const recorder = () => (recRef.current ??= createWebRecorder());

  // The latest callbacks, so a recording started under one render finishes with the current ones.
  const cb = useRef({ transcribe, onText, onStart, onStop });
  cb.current = { transcribe, onText, onStart, onStop };
  const stateRef = useRef(state);
  stateRef.current = state;
  const run = useRef(0); // bumped by cancel: a writing that comes back after it is ignored
  const listening = useRef(false);
  const mounted = useRef(true);

  const endListening = useCallback((reason: VoiceStopReason) => {
    if (!listening.current) return;
    listening.current = false;
    try {
      cb.current.onStop?.(reason);
    } catch {
      /* the app's listener never breaks voice input */
    }
  }, []);

  const write = useCallback(async (audio: RecordingResult) => {
    const mine = ++run.current;
    setState('writing');
    setError(null);
    try {
      const text = await cb.current.transcribe(await audioBlob(audio), audio.type);
      if (!mounted.current || mine !== run.current) return;
      setKept(null);
      if ((text ?? '').trim()) {
        cb.current.onText(text.trim());
        setState('idle');
      } else {
        setError(voiceErrorWords('nothing recorded'));
        setState('error');
      }
    } catch (err) {
      if (!mounted.current || mine !== run.current) return;
      setKept(audio); // what was said is not lost: a press tries again
      setError(voiceErrorWords(err));
      setState('error');
    }
  }, []);

  const start = useCallback(async () => {
    if (stateRef.current === 'starting' || stateRef.current === 'recording' || stateRef.current === 'writing') return;
    const mine = ++run.current;
    setKept(null);
    setError(null);
    setSeconds(0);
    setLevel(0);
    setState('starting');
    const r = recorder();
    let ok = false;
    try {
      ok = await r.start();
    } catch (err) {
      if (mine === run.current && mounted.current) {
        setError(voiceErrorWords(err));
        setState('error');
      }
      return;
    }
    if (!mounted.current) {
      if (ok) void r.stop();
      return;
    }
    if (mine !== run.current) {
      if (ok) void r.stop(); // cancelled while the mic was opening
      return;
    }
    if (!ok) {
      setError(voiceErrorWords(r.error ?? 'NotAllowedError'));
      setState('error');
      return;
    }
    listening.current = true;
    try {
      cb.current.onStart?.();
    } catch {
      /* ignore */
    }
    setState('recording');
  }, []);

  const stop = useCallback(async () => {
    if (stateRef.current !== 'recording') return;
    const audio = await recorder().stop();
    endListening(audio ? 'stopped' : 'failed');
    if (!mounted.current) return;
    if (!audio || (!audio.blob?.size && !audio.uri)) {
      setError(voiceErrorWords(recorder().error ?? 'nothing recorded'));
      setState('error');
      return;
    }
    await write(audio);
  }, [endListening, write]);

  const cancel = useCallback(() => {
    run.current++;
    const was = stateRef.current;
    if (was === 'recording' || was === 'starting') void recorder().stop();
    endListening('cancelled');
    setKept(null);
    setError(null);
    setLevel(0);
    setState('idle');
  }, [endListening]);

  const toggle = useCallback(() => {
    const s = stateRef.current;
    if (s === 'recording') void stop();
    else if (s === 'error' && kept) void write(kept);
    else if (s === 'idle' || s === 'error') void start();
  }, [kept, start, stop, write]);

  // The clock.
  useEffect(() => {
    if (state !== 'recording') return;
    const t0 = Date.now();
    const id = setInterval(() => setSeconds((Date.now() - t0) / 1000), 250);
    return () => clearInterval(id);
  }, [state]);

  // The level, from the recorder's live stream (web only: an AnalyserNode).
  useEffect(() => {
    if (state !== 'recording' || Platform.OS !== 'web') return;
    const stream = recorder().stream as MediaStream | null;
    const AC =
      (globalThis as { AudioContext?: typeof AudioContext; webkitAudioContext?: typeof AudioContext }).AudioContext ??
      (globalThis as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!stream || !AC) return;
    let ctx: AudioContext | null = null;
    let frame = 0;
    let last = 0;
    try {
      ctx = new AC();
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 512;
      ctx.createMediaStreamSource(stream).connect(analyser);
      const buf = new Uint8Array(analyser.fftSize);
      const tick = (t: number) => {
        if (t - last > 50) {
          last = t;
          analyser.getByteTimeDomainData(buf);
          setLevel(levelFromSamples(buf));
        }
        frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    } catch {
      /* no level, the recording goes on */
    }
    return () => {
      cancelAnimationFrame(frame);
      void ctx?.close().catch(() => {});
      setLevel(0);
    };
  }, [state]);

  // Esc cancels.
  useEffect(() => {
    if (!escapeCancels || Platform.OS !== 'web' || (state !== 'recording' && state !== 'starting')) return;
    const target = globalThis as unknown as {
      addEventListener?: (t: string, f: (e: KeyboardEvent) => void, c?: boolean) => void;
      removeEventListener?: (t: string, f: (e: KeyboardEvent) => void, c?: boolean) => void;
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        cancel();
      }
    };
    target.addEventListener?.('keydown', onKey, true);
    return () => target.removeEventListener?.('keydown', onKey, true);
  }, [state, escapeCancels, cancel]);

  // Leaving the screen mid-recording lets the microphone go.
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      run.current++;
      if (recRef.current?.active) void recRef.current.stop();
      endListening('cancelled');
    };
  }, [endListening]);

  return { state, seconds, level, error, canRetry: state === 'error' && !!kept, toggle, start, stop, cancel };
}
