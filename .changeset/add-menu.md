---
'pearkit': minor
---

The chat's add menu, in two versions for the app's builder to pick: `AddMenu`, the familiar popover (one row per thing: its icon, its name and a line that explains it), and `AddStack`, the cards that fan up out of the button like a Dock stack, a grid where there is room and a straight list on a phone or when something sits above (`stackPlace`, tested). Both take the same items: `standardAddItems({ files, media, voice, video, gif })` for the standard things in the standard words, plus sources connected from a space (`kind: 'space'`, a dashed tile). The button's icon is a prop. A letter picks an item while it is open; Escape closes it; reduced motion skips the fan. `Composer` takes either as `add`, inside the field at its right end (in the paperclip's place). New icon `gif-solid`. AGENTS.md: asked for "the add menu" without being told which, an agent asks which one.
