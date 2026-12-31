/**
 * The set guides (`USING.md` in a family's folder, AGENTS.md "Sets of pieces"), checked so they cannot drift from the
 * code they teach:
 *
 *   1. Every guide is listed in AGENTS.md, where an agent looks first.
 *   2. Every name a guide tells you to use (a component, a function, a prop, a constant: a backticked word with a
 *   capital or an underscore in it) is still a word in Pearkit's source. A rename that forgets the guide fails here.
 *   The section "Ways it has been got wrong" is not checked: it names things in apps, not in Pearkit.
 */
import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const root = path.resolve(__dirname, '..');

function walk(dir: string, keep: (f: string) => boolean, out: string[] = []): string[] {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const f = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (e.name !== 'node_modules' && e.name !== '_archive') walk(f, keep, out);
    } else if (keep(f)) out.push(f);
  }
  return out;
}

const guides = walk(path.join(root, 'src/components'), (f) => path.basename(f) === 'USING.md');
const source = walk(path.join(root, 'src'), (f) => /\.(ts|tsx)$/.test(f) && !/\.test\.ts$/.test(f))
  .map((f) => fs.readFileSync(f, 'utf8'))
  .join('\n');
const words = new Set(source.match(/[A-Za-z_][A-Za-z0-9_]*/g));

/** The names a guide tells you to use, outside its "Ways it has been got wrong". */
function namesInGuide(text: string): string[] {
  const kept = text.replace(/## Ways it has been got wrong[\s\S]*?(?=\n## |$)/, '');
  const names = new Set<string>();
  for (const m of kept.matchAll(/`([^`\n]+)`/g)) {
    for (const part of m[1]!.split('.')) {
      if (/^[A-Za-z_][A-Za-z0-9_]{3,}$/.test(part) && /[A-Z_]/.test(part)) names.add(part);
    }
  }
  return [...names];
}

describe('set guides', () => {
  it('there are some', () => {
    expect(guides.length).toBeGreaterThan(0);
  });

  const agents = fs.readFileSync(path.join(root, 'AGENTS.md'), 'utf8');
  for (const g of guides) {
    const rel = path.relative(root, g);
    it(`${rel} is listed in AGENTS.md`, () => {
      expect(agents).toContain(rel);
    });
    it(`${rel} names only what exists`, () => {
      const missing = namesInGuide(fs.readFileSync(g, 'utf8')).filter((n) => !words.has(n));
      expect(missing).toEqual([]);
    });
  }
});
