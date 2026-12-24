/**
 * Every pop-up window goes through AppModal (src/utils/AppModal.tsx), so iPhone never has two up at once: opening one
 * from another froze the whole app (PearDrop, 2026-11-12). A file that takes `Modal` from react-native fails here;
 * import it as `import { AppModal as Modal } from '@/utils/AppModal'`. The lessons check `one-modal-at-a-time` asks
 * the same of every app.
 */
import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const root = path.resolve(__dirname, '..');
const GATE = path.join('src', 'utils', 'AppModal.tsx');

function walk(dir: string, out: string[] = []): string[] {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const f = path.join(dir, e.name);
    if (e.isDirectory()) walk(f, out);
    else if (/\.tsx?$/.test(e.name) && !/\.test\.ts$/.test(e.name)) out.push(f);
  }
  return out;
}

/** Whether a source takes `Modal` itself from react-native (not `AppModal as Modal`). */
function takesNativeModal(src: string): boolean {
  for (const m of src.matchAll(/import\s*(?:type\s*)?\{([^}]*)\}\s*from\s*['"]react-native['"]/g)) {
    if (m[1]!.split(',').some((n) => n.trim().split(/\s+as\s+/)[0] === 'Modal')) return true;
  }
  return false;
}

describe('pop-up windows', () => {
  it("only AppModal takes React Native's Modal", () => {
    const raw = walk(path.join(root, 'src'))
      .filter((f) => path.relative(root, f) !== GATE)
      .filter((f) => takesNativeModal(fs.readFileSync(f, 'utf8')))
      .map((f) => path.relative(root, f));
    expect(raw).toEqual([]);
  });
  it('tells the two imports apart', () => {
    expect(takesNativeModal("import { Modal, View } from 'react-native';")).toBe(true);
    expect(takesNativeModal("import {\n  Animated,\n  Modal,\n} from 'react-native';")).toBe(true);
    expect(
      takesNativeModal("import { View } from 'react-native';\nimport { AppModal as Modal } from '@/utils/AppModal';"),
    ).toBe(false);
  });
});
