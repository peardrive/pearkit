---
'pearkit': minor
---

The chat's add icon, pin and pinned panel.

- `AddFanIcon`: the add button's icon, "the fan, with a plus": a small plus and three fanned cards (microphone, picture, player), wide (36 × 24). `tinted` is the colour version. It is now the default icon of `AddStack` and `AddMenu`.
- `PinButton`: one solid pin, dim and flat when resting ("Pin"), full ink on a raised, lit button when pinned ("Pinned"). `PIN_WORDS` holds the words, including "Pinned. Stays as you move."
- `PinnablePanel`: any side panel can be pinned. Following, it sits set into the page (darker, an inner shadow, flush); pinned, it lifts and floats (a 12 px margin, rounded corners, a drop shadow, 3 px higher, lighter). It springs, or is immediate under reduced motion, and its box keeps its size.
