---
'pearkit': minor
---

The light: one look for the chosen thing in every app (from PearPlay, 2026-12-13). No outline: light that starts where a line would be and fades out, a small lift and a lit top edge. `lit(theme, { on, hover })` styles anything an app draws itself, `litLayer` keeps a chosen card's light behind its neighbours, `<LitEdge on>` lays the lit edge over a picture, and `<FocusLight />` lights every focusable kit piece on the web through the `--pk-light` variables the `ThemeProvider` now sets. The numbers live in `defaultLight`, and a theme can change them (`createTheme(base, { light: { reach: 40 } })`). `setKeysInUse(true)` keeps the focus lit while a remote or keyboard is in use, where Safari would not show `:focus-visible`.

Icons: the sheen finish (`<IconLook solid emboss sheen>` or `<Icon emboss sheen>`): the emboss plus a thin rim of the glyph's own colour, a sheen over its top half and a soft shadow, softer than the gilded look (`sheenFinish` holds the numbers). New bold solid chevrons (`chevron-{right,left,up,down}-solid`) are now the solid form of the chevrons, and the player's skip icons are filled, with the 10 inside.
