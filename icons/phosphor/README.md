# Solid icons (Phosphor, "fill" weight)

The same family as the media player's icons (`MediaPlayer/PlayerIcon.tsx`): bold, filled shapes. They are for the
places where an icon stands alone with no word beside it: the dock, the folder tabs, a bar's buttons.

Each file is copied as it is from [Phosphor Icons](https://phosphoricons.com) (`@phosphor-icons/core`, MIT licence,
`LICENSE` beside this file) and keeps Phosphor's 256 square; `npm run icons` reads the square from the file.

| here             | Phosphor                                           |
| ---------------- | -------------------------------------------------- |
| `house-solid`    | `house-fill`                                       |
| `chat-solid`     | `chat-circle-fill`                                 |
| `files-solid`    | `files-fill`                                       |
| `sliders-solid`  | `sliders-horizontal-fill` (the player's `options`) |
| `bell-solid`     | `bell-fill`                                        |
| `folder-solid`   | `folder-fill`                                      |
| `gear-solid`     | `gear-six-fill`                                    |
| `download-solid` | `download-simple-fill`                             |

To add one: copy `assets/fill/<name>-fill.svg` here as `<name>-solid.svg`, add its line above, run `npm run icons`.
