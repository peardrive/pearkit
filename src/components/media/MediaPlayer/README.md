# MediaPlayer

One player for video, sound and pictures, the same on iPhone, Android and the web.

See it in Storybook: `npm run storybook`, then open the Media category. Use the mouse as if it were a finger.

## What it does

The player plays and pauses, moves fifteen seconds back and forward, and has a bar you can drag. An options box drops down from the button in the top right, with one line per setting: speed, loop, orientation, audio track and captions. Sound shows speed and loop; a picture has no options. An app leaves out a line that does not apply where it shows the player with `hideLines`: `hideLines={['loop']}` for a film shown to a room at one time, `'orientation'` on a platform that cannot turn the screen. A line left out is not applied either.

A swipe up puts the player away. A swipe left or right moves to the next or previous file. A file that cannot be shown says “Cannot display this file.” and offers the share button rather than leaving a blank screen.

## How it is put together

The rules live in `playerLogic.ts` as plain functions with no screen attached: what a button does, how far a swipe must go, how a caption track is named, how big the menu is. Those rules are tested in `playerLogic.test.ts`.

`MediaPlayer.tsx` draws the controls and turns touches into calls on those rules. `PlayerMenu.tsx` draws the options box. `PlayerIcon.tsx` holds the player's own filled icons, with shapes from Phosphor Icons and a few drawn for the player. `web/WebMedia.tsx` is the engine for a browser, using a `<video>` or `<audio>` element, and is what Storybook and the desktop apps use.

The player does not play anything itself. The app gives it an engine: eight small calls for `play`, `pause`, `seekTo`, `setRate`, `setLoop`, `read`, `captions` and `chooseCaption`, plus two optional ones for `audioTracks` and `chooseAudioTrack`. The engine is whatever plays files in that environment, such as expo-video on a phone or a `<video>` element in a browser. That is what lets one player run everywhere, and it is also what lets the rules be tested without a device.

```tsx
const { engine, attach } = useWebMedia();

<MediaPlayer
  kind="video"
  title="Holiday.mp4"
  engine={engine}
  settings={settings} // { loop, rotation }: the app stores these
  onSettingsChange={(change) => save(change)}
  onClose={close}
  onShare={share}
  onNext={next ? (state) => open(next, state.playing) : undefined}
  onPrevious={previous ? (state) => open(previous, state.playing) : undefined}
>
  <WebVideo src={url} attach={attach} />
</MediaPlayer>;
```

Three things stay with the app because only the app can do them. Turning the screen is one: the window that holds the player has to allow it, and `screenRotationFor` and `windowOrientationsFor` help decide. Remembering loop and orientation is another: the player reports changes, and the app saves them. The list of files is the third: give `onNext` and `onPrevious` only when there is a file in that direction, and answer by showing a new player with a new `key` and `enterFrom` set to the side it arrives from.

## One exception to the library's rules

Everything else in pearkit is styled with class names through NativeWind. This folder uses plain React Native styles and imports only `react`, `react-native` and `react-native-svg`. That is on purpose: an app can take a copy of the folder without setting up NativeWind first.

## Using it in an app today

Until pearkit is published as a package, an app keeps a copy made by a script rather than by hand. PearDrop mobile uses `npm run pearkit:sync`, and `npm run pearkit:check` proves that the copy is untouched and current. Change the player here, look at it in Storybook, then sync the apps.

## Not yet proven

Android on a real device is unproven: it compiles, but nobody has held it. Tablets are also untested.

## Audio tracks

A film may carry several sound tracks: another language, a commentary or a second mix. An engine that can list them adds two calls, and the menu then has an audio-track line. An engine without them is unchanged: there is no line and nothing to update.

```ts
audioTracks: () => ({ tracks: player.availableAudioTracks ?? [], current: player.audioTrack ?? null }),
chooseAudioTrack: (index) => { player.audioTrack = player.availableAudioTracks[index] ?? null; },
```

That is expo-video on a phone. Each track is `{ id?, language?, label? }`, and the line is dimmed when the file has only one track.

In a browser, the engine from `useWebMedia()` has the two calls when the browser lists sound tracks through `webListsAudioTracks()`. Safari does; Chrome and Electron only with the feature switched on. In an Electron app, enable it on the window that shows the player:

```ts
new BrowserWindow({ webPreferences: { enableBlinkFeatures: 'AudioVideoTracks' } });
```

## A close look at a picture

A picture (`kind="image"`) can be pinched, double tapped, dragged, grown with the wheel or a trackpad pinch, stepped
with the minus and the plus, put back with "Fit" and given a quarter turn. The app does nothing for it; it may pass
`pictureSize` (the picture's own width and height) so a close picture stops at its real edges, or `zoomable={false}`
to keep a picture fitted. While a picture is close, a moving finger looks around it and never turns the page or puts
the player away. The rules are in `zoomLogic.ts` and tested in `zoomLogic.test.ts`.
