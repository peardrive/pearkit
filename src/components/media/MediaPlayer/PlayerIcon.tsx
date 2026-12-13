import React from 'react';

import { Icon } from '@/icons/Icon';
import { iconNames, type IconName } from '@/icons/registry';

/**
 * The player's icons: bold, filled shapes, drawn the same on iPhone, Android and the web.
 *
 * They live in the one icon set with every other Pearkit icon, under `player-…` (`icons/player/`, see its
 * README for where each comes from). This keeps the player's own short names (`play`, `speed`, `turn-auto`).
 */

type Unprefixed<N, P extends string> = N extends `${P}${infer R}` ? R : never;

export type PlayerIconName = Unprefixed<IconName, 'player-'>;

export const playerIconNames = iconNames
  .filter((n) => n.startsWith('player-'))
  .map((n) => n.slice('player-'.length)) as PlayerIconName[];

export type PlayerIconProps = { name: PlayerIconName; size?: number; color?: string };

export function PlayerIcon({ name, size = 24, color = '#fff' }: PlayerIconProps) {
  return <Icon name={`player-${name}` as IconName} size={size} color={color} />;
}
