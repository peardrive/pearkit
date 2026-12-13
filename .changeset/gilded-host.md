---
'pearkit': minor
---

Gilded marks and the host's crown.

- `Icon gilded="gold" | "grey"` (or any colour): a vertical gradient fill, a thin darker rim, a sheen over the top half and a short drop shadow. It draws the icon's solid form. A colour it cannot read draws the icon plain; it never throws (`gildedPaint`, tested).
- New icons `crown` and `crown-solid`; `crown` maps to `crown-solid` in `solidIcon`. New theme colour `gold` (`#f0b93a`, the desktop's favourite gold).
- The favourites star is `star-solid`, gilded: gold when favourited, grey when not (`ShareRow`, `MediaTile` and the stories).
- `HostMark`: the crown on an avatar's top-right corner, about half its size, gold when the host is online and grey when offline, clear of the online dot. `Avatar mark="host" | "host-offline"` puts it there; `hostMarkLayout` gives the size and place (tested, including an avatar with no size).
- `HostBadge`: a gold pill with a small black crown and the word HOST, which never wraps.
- `SettingsRow` `revealWhen` (the row opens and folds with its parent switch, about 280 ms, still under reduced motion) and `mark` (a small sign just left of the control). `Toggle tone="gold"`.
