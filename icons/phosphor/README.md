# Solid icons (Phosphor, "fill" weight, and "bold" for plain line glyphs)

The same family as the media player's icons (`MediaPlayer/PlayerIcon.tsx`): bold, filled shapes. They are for the
places where an icon stands alone with no word beside it: the dock, the folder tabs, a bar's buttons.

Each file is copied as it is from [Phosphor Icons](https://phosphoricons.com) (`@phosphor-icons/core`, MIT licence,
`LICENSE` beside this file) and keeps Phosphor's 256 square; `npm run icons` reads the square from the file.

| here                  | Phosphor                                           |
| --------------------- | -------------------------------------------------- |
| `house-solid`         | `house-fill`                                       |
| `chat-solid`          | `chat-circle-fill`                                 |
| `files-solid`         | `files-fill`                                       |
| `sliders-solid`       | `sliders-horizontal-fill` (the player's `options`) |
| `bell-solid`          | `bell-fill`                                        |
| `folder-solid`        | `folder-fill`                                      |
| `gear-solid`          | `gear-six-fill`                                    |
| `download-solid`      | `download-simple-fill`                             |
| `plus-solid`          | `plus-bold` (bold weight)                          |
| `x-solid`             | `x-bold` (bold weight)                             |
| `check-solid`         | `check-bold` (bold weight)                         |
| `caret-down-solid`    | `caret-down-bold` (bold weight)                    |
| `caret-up-solid`      | `caret-up-bold` (bold weight)                      |
| `caret-left-solid`    | `caret-left-bold` (bold weight)                    |
| `caret-right-solid`   | `caret-right-bold` (bold weight)                   |
| `dots-solid`          | `dots-three-outline-fill` (fill weight)            |
| `list-solid`          | `list-bold` (bold weight)                          |
| `rows-solid`          | `rows-fill` (fill weight)                          |
| `grid-solid`          | `squares-four-fill` (fill weight)                  |
| `sort-solid`          | `sort-ascending-bold` (bold weight)                |
| `sort-desc-solid`     | `sort-descending-bold` (bold weight)               |
| `users-solid`         | `users-fill` (fill weight)                         |
| `users-three-solid`   | `users-three-fill` (fill weight)                   |
| `user-plus-solid`     | `user-plus-fill` (fill weight)                     |
| `user-solid`          | `user-circle-fill` (fill weight)                   |
| `info-solid`          | `info-fill` (fill weight)                          |
| `send-solid`          | `paper-plane-tilt-fill` (fill weight)              |
| `open-solid`          | `arrow-square-out-bold` (bold weight)              |
| `trash-solid`         | `trash-fill` (fill weight)                         |
| `eye-solid`           | `eye-fill` (fill weight)                           |
| `eye-off-solid`       | `eye-slash-fill` (fill weight)                     |
| `folder-plus-solid`   | `folder-plus-fill` (fill weight)                   |
| `folder-open-solid`   | `folder-open-fill` (fill weight)                   |
| `key-solid`           | `key-fill` (fill weight)                           |
| `warning-solid`       | `warning-circle-fill` (fill weight)                |
| `arrow-down-solid`    | `arrow-down-bold` (bold weight)                    |
| `arrow-up-solid`      | `arrow-up-bold` (bold weight)                      |
| `clock-solid`         | `clock-fill` (fill weight)                         |
| `copy-solid`          | `copy-fill` (fill weight)                          |
| `export-solid`        | `export-fill` (fill weight)                        |
| `funnel-solid`        | `funnel-fill` (fill weight)                        |
| `globe-solid`         | `globe-fill` (fill weight)                         |
| `image-solid`         | `image-fill` (fill weight)                         |
| `link-solid`          | `link-bold` (bold weight)                          |
| `mic-solid`           | `microphone-fill` (fill weight)                    |
| `mic-off-solid`       | `microphone-slash-fill` (fill weight)              |
| `moon-solid`          | `moon-fill` (fill weight)                          |
| `music-solid`         | `music-notes-fill` (fill weight)                   |
| `paperclip-solid`     | `paperclip-bold` (bold weight)                     |
| `pause-solid`         | `pause-fill` (fill weight)                         |
| `play-solid`          | `play-fill` (fill weight)                          |
| `refresh-solid`       | `arrow-clockwise-bold` (bold weight)               |
| `reply-solid`         | `arrow-bend-up-left-fill` (fill weight)            |
| `robot-solid`         | `robot-fill` (fill weight)                         |
| `qr-solid`            | `qr-code-fill` (fill weight)                       |
| `monitor-solid`       | `monitor-fill` (fill weight)                       |
| `search-solid`        | `magnifying-glass-bold` (bold weight)              |
| `sidebar-solid`       | `sidebar-simple-fill` (fill weight)                |
| `star-solid`          | `star-fill` (fill weight)                          |
| `stop-solid`          | `stop-circle-fill` (fill weight)                   |
| `sun-solid`           | `sun-fill` (fill weight)                           |
| `video-solid`         | `video-camera-fill` (fill weight)                  |
| `wifi-off-solid`      | `wifi-slash-fill` (fill weight)                    |
| `heart-solid`         | `heart-fill` (fill weight)                         |
| `pencil-solid`        | `pencil-simple-fill` (fill weight)                 |
| `document-solid`      | `file-text-fill` (fill weight)                     |
| `lightning-solid`     | `lightning-fill` (fill weight)                     |
| `upload-solid`        | `upload-simple-bold` (bold weight)                 |
| `sign-out-solid`      | `sign-out-fill` (fill weight)                      |
| `pin-solid`           | `push-pin-fill` (fill weight)                      |
| `camera-solid`        | `camera-fill` (fill weight)                        |
| `devices-solid`       | `devices-fill` (fill weight)                       |
| `phone-solid`         | `device-mobile-fill` (fill weight)                 |
| `laptop-solid`        | `laptop-fill` (fill weight)                        |
| `server-solid`        | `hard-drives-fill` (fill weight)                   |
| `check-circle-solid`  | `check-circle-fill` (fill weight)                  |
| `download-bold-solid` | `download-simple-bold` (bold weight)               |

A glyph that is only lines (plus, x, check, carets, arrows) comes from Phosphor's "bold" weight: its "fill" form is
the glyph cut out of a filled square, a badge rather than the icon (the owner, 2026-12-05: solid, filled, never thin lines).

To add one: copy `assets/fill/<name>-fill.svg` here as `<name>-solid.svg`, add its line above, run `npm run icons`.
