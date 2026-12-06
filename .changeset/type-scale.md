---
'pearkit': minor
---

**Every type size is one point up.** The scale in `tailwind.preset.js` (lifted from the PearDrop Figma file) moved as a whole — `overline` 10.5→11, `micro` 11→12, `caption` 11.5→12.5, `label` 12→13, `body-sm` 12.5→13.5, `body` 13→14, `body-lg` 13.5→14.5, `title` 18→19, `display` 21→22 — after the owner read the Figma sizes as cramped on a phone ("all the font a little bigger", 2026-11-23). A piece that asks for a variant gets the new size with no change of its own; an app that pinned a size in its own styles should look at its screens once. The media bar's sizes moved too: `Scrubber` is `sm` 10 px, `md` 14 px, `lg` 26 px (was 12 / 26).
