---
'pearkit': minor
---

Add `TreeList`: a compact indented list with drag to reorder or move into a container, a hold or right-click menu, the three dots on a slide left, and checkboxes for picking several, for touch and mouse. Its drop rules are exported without a screen: `treeDropZone`, `treeRowAt`, `treePlace`, `planTreeDrop`. `current` lights the row whose page is open, the way a sidebar marks its chosen row, without select mode. A row with `busy` breathes (a slow, faint pulse; held still under reduced motion), and `renderTrailing` draws an app's own end of the row, a CountBadge say, in place of `trailing`.
