---
'pearkit': minor
---

The theme takes `tones`: app-wide tone choices, patched like colors (`createTheme(base, { tones: { badge: 'info' } })` or `ThemeProvider overrides={{ tones }}`). The first is `tones.badge`, the count on a dock item, `warning` (light orange) by default instead of the old fixed red. `badgeTone` on a `DockItem` or `DockButton` still picks a tone for one item.
