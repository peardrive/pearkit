import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { defineConfig } from 'vitest/config';

import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';

import { playwright } from '@vitest/browser-playwright';

const dirname = typeof __dirname !== 'undefined' ? __dirname : path.dirname(fileURLToPath(import.meta.url));

// More info at: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon
export default defineConfig({
  // `@/…` is the repo's shorthand for `src/…` (tsconfig paths). Bundlers need it too.
  // `@/stories/…` points at the dev-only Storybook material at the repo root; it goes first
  // because Vite applies alias entries in order.
  resolve: {
    alias: [
      { find: /^@\/stories\//, replacement: `${path.resolve(dirname, 'stories').replace(/\\/g, '/')}/` },
      { find: /^@\//, replacement: `${path.resolve(dirname, 'src').replace(/\\/g, '/')}/` },
    ],
  },
  test: {
    projects: [
      // The rules that need no screen: plain files, run in Node.
      { extends: true, test: { name: 'unit', environment: 'node', include: ['src/**/*.test.ts'] } },
      {
        extends: true,
        plugins: [
          // The plugin will run tests for the stories defined in your Storybook config
          // See options at: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon#storybooktest
          storybookTest({ configDir: path.join(dirname, '.storybook') }),
        ],
        test: {
          name: 'storybook',
          browser: {
            enabled: true,
            headless: true,
            provider: playwright({}),
            instances: [{ browser: 'chromium' }],
          },
        },
      },
    ],
  },
});
