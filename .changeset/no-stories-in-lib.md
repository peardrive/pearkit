---
'pearkit': patch
---

Stop shipping Storybook stories. Bob's `exclude` now covers `*.stories.ts`/`*.stories.tsx`, so `lib/` holds only the pieces themselves: no compiled stories and no story maps in an app's `node_modules`.
