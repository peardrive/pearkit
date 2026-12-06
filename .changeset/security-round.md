---
'pearkit': minor
---

**Links in a message are data.** `MarkdownText` (and so every chat message and agent answer) opens only `http:`, `https:`, `mailto:` and `tel:` links, plus links with no scheme (relative, `//host`, `#anchor`); anything else — `javascript:`, `data:`, `file:`, `blob:`, a platform `intent:` — stays as words and is never handed to `Linking` or `onLinkPress`. New `safeHref()` and `SAFE_LINK_SCHEMES` say the same rule for hosts that draw parsed Markdown themselves; `onLinkPress` now only ever receives an accepted href.

**An update is the bytes that were signed.** `pearkit/electron`'s `installUpdate` takes the record's `sha256` and hashes the download itself (`verifyInstaller`, `fileSha256`) before anything is unpacked, so a host whose `fetch` forgot to check cannot install the wrong bytes; `updateInstaller()` is `UpdateChannel`'s `install` option ready-made, with the hash wired in. On macOS the zip is read before `ditto` touches it (`zipEntriesProblem`, `zipEntries`): one `.app`, no absolute path, nothing that climbs out with `..`. The new build is asked to load its native modules in a small environment (`preflightEnv`, `PREFLIGHT_ENV_KEYS`) — `PATH`, `HOME`, the temp folder, the locale — never the running app's tokens, keys or agent sockets.

**Windows tells the truth about updates.** New `canSwap()` / `SWAPPABLE_OS`: a Windows copy still lists a `.exe` release (`versionsFor`), but `canInstall` is false and `download()` says the new version can still be downloaded, instead of failing on the last step.
