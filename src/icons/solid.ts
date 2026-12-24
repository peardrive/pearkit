import type { IconName } from './registry';

/**
 * The solid form of each icon of the kit: what `Icon` draws instead when it is asked for the solid look (the `solid`
 * prop, or `IconLook` around an app). The owner, 2026-12-05: "I want the icon to be an embossed, solid/filled style, with a
 * tiny drop shadow for depth. All of our icons should use this ... No thin lines ... with the exception of the heart
 * for when it hasn't been selected". So `heart` has no solid form: an empty heart stays an outline, `heart-bold` (a
 * like given) turns solid. The player's and the file views' sets are already filled and are left as they are.
 */
export const solidIcon: Partial<Record<IconName, IconName>> = {
  add: 'plus-solid',
  'alert-circle': 'warning-solid',
  'arrow-down': 'arrow-down-solid',
  'arrow-up': 'arrow-up-solid',
  bell: 'bell-solid',
  'bell-fill': 'bell-solid',
  bolt: 'lightning-solid',
  'chevron-down': 'chevron-down-solid',
  'chevron-left': 'chevron-left-solid',
  'chevron-right': 'chevron-right-solid',
  clock: 'clock-solid',
  close: 'x-solid',
  copy: 'copy-solid',
  document: 'document-solid',
  'document-fill': 'document-solid',
  edit: 'pencil-solid',
  emoji: 'emoji-solid',
  'emoji-add': 'emoji-add-solid',
  export: 'export-solid',
  filter: 'funnel-solid',
  folder: 'folder-solid',
  'folder-fill': 'folder-solid',
  'folder-open': 'folder-open-solid',
  globe: 'globe-solid',
  'grid-1': 'grid-solid',
  group: 'users-three-solid',
  home: 'house-solid',
  image: 'image-solid',
  import: 'download-solid',
  'info-circle': 'info-solid',
  link: 'link-solid',
  menu: 'list-solid',
  message: 'chat-solid',
  'message-fill': 'chat-solid',
  microphone: 'mic-solid',
  'microphone-slash': 'mic-off-solid',
  moon: 'moon-solid',
  more: 'dots-solid',
  'more-fill': 'dots-solid',
  music: 'music-solid',
  paperclip: 'paperclip-solid',
  pause: 'pause-solid',
  people: 'users-solid',
  play: 'play-solid',
  refresh: 'refresh-solid',
  reply: 'reply-solid',
  robot: 'robot-solid',
  'scan-barcode': 'qr-solid',
  screen: 'monitor-solid',
  'search-normal': 'search-solid',
  settings: 'gear-solid',
  'setting-2-bold': 'gear-solid',
  share: 'send-solid',
  'sidebar-left': 'sidebar-solid',
  sort: 'sort-solid',
  star: 'star-solid',
  'star-bold': 'star-solid',
  'stop-circle': 'stop-solid',
  sun: 'sun-solid',
  tick: 'check-solid',
  video: 'video-solid',
  'wifi-slash': 'wifi-off-solid',
  'heart-bold': 'heart-solid',
  crown: 'crown-solid',
};

/** The name to draw: the solid form when there is one and the solid look is asked for. */
export function iconFor(name: IconName, solid: boolean | undefined): IconName {
  return (solid && solidIcon[name]) || name;
}
