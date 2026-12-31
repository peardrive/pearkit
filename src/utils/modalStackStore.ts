/**
 * The one live copy of the pop-up queue (`modalStack` has the rule and why iPhone needs it). One copy for Pearkit and the
 * app together: an app that opens pop-ups of its own uses `AppModal` from Pearkit too, never a queue of its own, or two
 * queues each think the screen is free and the iPhone freezes all the same.
 */
import { Platform } from 'react-native';
import { EMPTY_MODAL_STACK, dismissed, isSettled, type ModalStackState } from './modalStack';

/** How long to wait for iOS to say a pop-up closed before taking it as closed. */
export const MODAL_DISMISS_FALLBACK_MS = 900;

let state: ModalStackState = EMPTY_MODAL_STACK;
let nextId = 1;
let fallback: ReturnType<typeof setTimeout> | null = null;
const listeners = new Set<() => void>();

export function newModalId(): string {
  return `modal-${nextId++}`;
}

export function getModalStack(): ModalStackState {
  return state;
}

export function subscribeModalStack(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** Apply a change from `modalStack` to the live queue. */
export function updateModalStack(change: (s: ModalStackState) => ModalStackState): void {
  const next = change(state);
  if (next === state) return;
  state = next;
  if (fallback) {
    clearTimeout(fallback);
    fallback = null;
  }
  if (state.hiding && state.shown !== null) {
    // The close report may never come (unmounted, or never really shown): free the screen anyway.
    const waitingFor = state.shown;
    fallback = setTimeout(() => {
      fallback = null;
      updateModalStack((s) => dismissed(s, waitingFor));
    }, MODAL_DISMISS_FALLBACK_MS);
  }
  for (const l of Array.from(listeners)) l();
}

/**
 * Resolves once no pop-up is closing. Await it before opening anything iOS presents itself (the share sheet, a file or
 * photo picker) right after closing a pop-up: iOS drops a screen asked for while another is still leaving. At once
 * everywhere but iPhone.
 */
export function whenModalsSettled(timeoutMs = 1500): Promise<void> {
  if (Platform.OS !== 'ios') return Promise.resolve();
  return new Promise((resolve) => {
    let done = false;
    let unsubscribe: () => void = () => {};
    const finish = () => {
      if (done) return;
      done = true;
      unsubscribe();
      clearTimeout(giveUp);
      resolve();
    };
    const giveUp = setTimeout(finish, timeoutMs);
    // The close that led here has usually not reached the queue yet (React commits it after the press), so look a
    // frame or two later.
    setTimeout(() => {
      if (done) return;
      if (isSettled(state)) return finish();
      unsubscribe = subscribeModalStack(() => {
        if (isSettled(state)) finish();
      });
    }, 80);
  });
}
