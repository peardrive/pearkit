import type { DebugRecorder } from '@/debug/types';

/** Said when the system refused the microphone. */
export const MICROPHONE_REFUSED =
  'The microphone is off for this app: turn it on in System Settings → Privacy & Security → Microphone.';

/**
 * A recorder that asks the system for the microphone before each start, and says so in words when it was refused.
 * On a Mac an Electron app must ask (`systemPreferences.askForMediaAccess('microphone')`, from its main process):
 * without it the stream opens but records silence. Pass what asks; it resolves true when the microphone may be used.
 */
export function askMicrophoneFirst(
  recorder: DebugRecorder,
  ask: () => Promise<boolean>,
  refused: string = MICROPHONE_REFUSED,
): DebugRecorder {
  let no = false;
  return {
    async start(options) {
      no = !(await ask().catch(() => false));
      return no ? false : recorder.start(options);
    },
    stop: () => recorder.stop(),
    ...(recorder.mics ? { mics: () => recorder.mics!() } : null),
    ...(recorder.probe
      ? {
          probe: async () => {
            no = !(await ask().catch(() => false));
            return no ? refused : recorder.probe!();
          },
        }
      : null),
    get type() {
      return recorder.type;
    },
    get active() {
      return recorder.active;
    },
    get stream() {
      return recorder.stream;
    },
    get error() {
      return no ? refused : recorder.error;
    },
  };
}
