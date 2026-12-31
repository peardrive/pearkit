---
'pearkit': patch
---

The Details page of a held message no longer starts under the phone's status bar.

- `insetTop` on `HeldMessage` and `MessageDetails`: the safe-area inset over the page (px; on the web a CSS length). An app that knows its insets passes the top one.
- Without it, a phone no longer gets 20 px alone: Android's status bar height is added, on an iPhone the tallest status area (`HELD_TOP`, 59). The web is as before. A `MessageDetails` an app has already placed under the status area passes `insetTop={0}`.
- `detailsTop` (the rule, with its test) and `HELD_TOP` are exported with the held view's other pieces.
