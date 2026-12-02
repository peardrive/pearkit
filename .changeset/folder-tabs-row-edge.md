---
'pearkit': patch
---

`FolderTabs`: the gap in the page's lit edge can no longer part from the open tab. The top edge is now drawn by the row of tabs, as pieces of the row's own layout (the open tab carries the edge away from itself to both sides, `leading` and `trailing` carry it on to the corners), and the page draws only the corners, the sides and the bottom (`FolderTabPage`'s new `openTop`, off by default). Nothing is measured any more: before, the gap was drawn by the page from a measurement of where the tabs were, and with `leading` a wider window moved the tabs without that measurement being taken again. The row now has no padding at its sides (it is as wide as the page): inset `leading` and `trailing` themselves. The row lies 3px over the page's top. `tabOpening` stays for a `FolderTabPage` used on its own.
