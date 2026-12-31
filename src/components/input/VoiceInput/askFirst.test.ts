import { describe, expect, it, vi } from 'vitest';
import type { DebugRecorder } from '@/debug/types';
import { askMicrophoneFirst, MICROPHONE_REFUSED } from './askFirst';

function fake(): DebugRecorder & { started: number } {
  return {
    started: 0,
    async start() {
      this.started++;
      return true;
    },
    stop: async () => null,
    type: 'audio/webm',
    active: false,
    stream: null,
    error: null,
  } as DebugRecorder & { started: number };
}

describe('askMicrophoneFirst', () => {
  it('starts once the system says yes', async () => {
    const r = fake();
    const ask = vi.fn(async () => true);
    const w = askMicrophoneFirst(r, ask);
    expect(await w.start()).toBe(true);
    expect(ask).toHaveBeenCalledOnce();
    expect(r.started).toBe(1);
    expect(w.error).toBeNull();
  });

  it('does not start, and says why, when the system says no or the ask fails', async () => {
    for (const ask of [async () => false, async () => Promise.reject(new Error('no'))]) {
      const r = fake();
      const w = askMicrophoneFirst(r, ask, 'Turn it on.');
      expect(await w.start()).toBe(false);
      expect(r.started).toBe(0);
      expect(w.error).toBe('Turn it on.');
    }
    expect(MICROPHONE_REFUSED).toMatch(/System Settings/);
  });
});
