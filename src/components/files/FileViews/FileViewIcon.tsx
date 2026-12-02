import React from 'react';

import { Icon } from '@/icons/Icon';
import { iconNames, type IconName } from '@/icons/registry';

/**
 * The icons of the file views: bold, filled shapes, drawn the same on iPhone, Android and the web.
 *
 * The three view icons share one gap, so each reads as separate things laid out the way the files themselves
 * are: four thin lines for the list, three solid blocks for the expanded list, four solid squares for the grid.
 * The `kind-` icons stand in for a file that has no picture.
 *
 * They live in the one icon set with every other Pearkit icon, under `file-…` (`icons/files/`). This keeps the
 * file views' own short names (`view-list`, `kind-image`, `tick`).
 */

type Unprefixed<N, P extends string> = N extends `${P}${infer R}` ? R : never;

export type FileViewIconName = Unprefixed<IconName, 'file-'>;

export const fileViewIconNames = iconNames
  .filter((n) => n.startsWith('file-'))
  .map((n) => n.slice('file-'.length)) as FileViewIconName[];

export type FileViewIconProps = { name: FileViewIconName; size?: number; color?: string };

export function FileViewIcon({ name, size = 24, color = '#fff' }: FileViewIconProps) {
  return <Icon name={`file-${name}` as IconName} size={size} color={color} />;
}
