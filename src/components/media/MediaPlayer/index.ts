export { MediaPlayer, type MediaPlayerProps } from './MediaPlayer';
export { PlayerMenu, type PlayerMenuProps, type PlayerGlass } from './PlayerMenu';
export { PlayerIcon, playerIconNames, type PlayerIconName, type PlayerIconProps } from './PlayerIcon';
export {
  useWebMedia,
  webListsAudioTracks,
  WebVideo,
  WebAudio,
  type WebCaption,
  type WebVideoProps,
} from './web/WebMedia';
// The rules, under one name so their short names cannot clash with the rest of the library.
export * as playerLogic from './playerLogic';
// The rules of looking closely at a picture (pinch, double tap, drag, the wheel, a quarter turn).
export * as zoomLogic from './zoomLogic';
export type {
  CaptionTrack,
  MediaAudioTrack,
  EngineReading,
  MediaEngine,
  PlayerKind,
  PlayerSettings,
  RotationLock,
} from './playerLogic';
