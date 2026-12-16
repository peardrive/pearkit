/**
 * The rule that keeps an iPhone from freezing when one pop-up opens from another, with no screen (tested without React
 * Native). PearDrop's lesson, 2026-11-12 ("Opening one pop-up window from another froze the whole iPhone app").
 *
 * iPhone shows one top-level pop-up window at a time. React Native's `<Modal>` asks the screen to present it; if a
 * pop-up is already up, or still on its way out, iOS refuses ("already presenting"), React Native goes on believing it
 * is open, and an invisible window then swallows every tap. Android and the web give each pop-up its own layer, so it
 * never shows there.
 *
 * So: at most ONE top-level pop-up is on screen, and the next is presented only after the previous one has finished
 * closing. The one on top is shown; the one beneath steps aside and comes back when the top one closes. `AppModal`
 * wires this to the real `<Modal>`; `modalStackStore` holds the one live copy.
 */

export interface ModalStackState {
  /** Pop-ups that want to be open, oldest first. The last is the one the person should see. */
  stack: readonly string[];
  /** The pop-up that holds the screen now, also while it is closing. */
  shown: string | null;
  /** `shown` is on its way out: nothing else may be presented until it has gone. */
  hiding: boolean;
}

export const EMPTY_MODAL_STACK: ModalStackState = { stack: [], shown: null, hiding: false };

function top(state: ModalStackState): string | null {
  return state.stack[state.stack.length - 1] ?? null;
}

/** Apply the rule: a pop-up that is not on top starts closing; a free screen goes to the top one. */
function settle(state: ModalStackState): ModalStackState {
  const want = top(state);
  if (state.shown === null) return want === null ? state : { ...state, shown: want, hiding: false };
  if (!state.hiding && state.shown !== want) return { ...state, hiding: true };
  return state;
}

/** A pop-up asks to be open. Asking again while asked changes nothing. */
export function requestOpen(state: ModalStackState, id: string): ModalStackState {
  if (state.stack.includes(id)) return state;
  return settle({ ...state, stack: [...state.stack, id] });
}

/** A pop-up no longer wants to be open (closed, or unmounted). */
export function requestClose(state: ModalStackState, id: string): ModalStackState {
  if (!state.stack.includes(id)) return state;
  return settle({ ...state, stack: state.stack.filter((x) => x !== id) });
}

/** iOS says `id` has finished closing (or the safety timer stopped waiting). */
export function dismissed(state: ModalStackState, id: string): ModalStackState {
  if (state.shown !== id || !state.hiding) return state;
  return settle({ ...state, shown: null, hiding: false });
}

/** Whether `id` is handed to the native pop-up as visible right now. */
export function isPresented(state: ModalStackState, id: string): boolean {
  return state.shown === id && !state.hiding;
}

/** Nothing is in the middle of closing, so native screens (the share sheet, a picker) are safe to open. */
export function isSettled(state: ModalStackState): boolean {
  return !state.hiding;
}
