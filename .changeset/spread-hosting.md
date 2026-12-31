---
'pearkit': minor
---

Who has the file, quieter and in order.

- `SpreadMark` once another device holds the file: a bold white tick, the person (`people`, solid and embossed) and how many other devices hold it, always with the number. No green: it says something succeeded without standing above the comments and reactions.
- `SpreadList`: the list a press on the mark opens (the mark opens it itself, where the finger is, unless `onPress` is given or `list={false}`). "On 4 other devices", then one line per device: the online dot, the name, the host's crown when that device announced itself as a host (gold online, grey offline), and "Hosting" or "Receiving, 42%" at the right.
- `orderSpread` (tested): announced hosts first, then online before offline, then by name; devices still receiving come after the holders. `SpreadDevice` gains `host`. `spreadHeading` gives the first line.
