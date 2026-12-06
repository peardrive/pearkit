---
'pearkit': minor
---

`QRScanner`: the camera as a QR reader, the counterpart of `QRCode`. A framed viewfinder with a close button, `accept` to say which codes count and `onScan` for the one that does, a title and description under the frame and a paste alternative. The camera module is the app's own, handed in through `renderCamera` (the way `MediaViewer` takes `renderMedia` for its engine) with its `permission` — `expo-camera` on a phone, a fake in a story; pearkit never imports it, so the module stays optional for the apps that do not scan. Without `renderCamera` the frame says there is no camera and offers the paste button, so a join screen is one screen on every platform.
