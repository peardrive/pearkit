import React from 'react';
import { Platform, Pressable, View, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';
import { cn } from '@/utils/cn';
import { renderIcon, type IconSource } from '@/icons/Icon';
import type { ColorToken } from '@/theme/tokens';
import { Tooltip, type TooltipPlacement } from '@/components/feedback/Tooltip/Tooltip';

export type IconButtonSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
/**
 * `glass` is the raised button of the glass bars and headers: a glassy dark grey pad (a light one on a light theme)
 * that stands out from the page, lit from above with a short shadow under it. `solid` gets the same lift in the
 * primary colour. The owner, 2026-12-05: "make all the buttons higher contrast with the background (make the black ones a
 * glassy dark grey) bolden and fill the icons".
 */
export type IconButtonVariant = 'ghost' | 'subtle' | 'solid' | 'glass';

const sizes: Record<IconButtonSize, { box: string; icon: number }> = {
  xs: { box: 'h-6 w-6 rounded-xs', icon: 14 },
  sm: { box: 'h-[30px] w-[30px] rounded-md', icon: 16 },
  md: { box: 'h-8 w-8 rounded-md', icon: 17 },
  lg: { box: 'h-9 w-9 rounded-control', icon: 18 },
  xl: { box: 'h-[50px] w-[50px] rounded-[15px]', icon: 23 }, // a dock's button: big enough for a glance and a thumb
};

const variants: Record<IconButtonVariant, string> = {
  ghost: 'bg-transparent hover:bg-overlay/[0.06] active:bg-overlay/10',
  subtle: 'bg-overlay/5 hover:bg-overlay/[0.08] active:bg-overlay/[0.12]',
  solid: 'bg-primary hover:bg-primary/90 active:bg-primary/80',
  glass: 'bg-overlay/[0.15] hover:bg-overlay/[0.19] active:bg-overlay/[0.24] border border-overlay/10',
};

/** The lift of a raised button: a soft highlight along the top edge, a soft shade along the bottom, a short shadow. */
const LIFT: ViewStyle = {
  boxShadow:
    'inset 0px 1px 1px rgba(255,255,255,0.16), inset 0px -1px 1.5px rgba(0,0,0,0.30), 0px 2px 4px -1px rgba(0,0,0,0.45)',
} as ViewStyle;

export interface IconButtonProps extends Omit<PressableProps, 'children' | 'style'> {
  icon: IconSource;
  size?: IconButtonSize;
  variant?: IconButtonVariant;
  /** Pressed/toggled look (e.g. the active tool in a toolbar). */
  active?: boolean;
  /** Icon colour token. Defaults to `icon-strong` (`primary-foreground` for `solid`). */
  tone?: ColorToken;
  /** Show a tooltip on hover. A string, or label + shortcut. Also used as the accessibility label. */
  tooltip?: string | { label: string; shortcut?: string; placement?: TooltipPlacement; defaultOpen?: boolean };
  /** Required when there is no tooltip, for screen readers. */
  accessibilityLabel?: string;
  className?: string;
  style?: StyleProp<ViewStyle>;
}

export const IconButton = React.forwardRef<React.ComponentRef<typeof View>, IconButtonProps>(function IconButton(
  {
    icon,
    size = 'md',
    variant = 'ghost',
    active,
    tone,
    tooltip,
    accessibilityLabel,
    disabled,
    className,
    style,
    ...rest
  },
  ref,
) {
  const s = sizes[size];
  const tip = typeof tooltip === 'string' ? { label: tooltip } : tooltip;
  const button = (
    <Pressable
      ref={ref}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? tip?.label}
      accessibilityState={{ disabled: !!disabled, selected: !!active }}
      disabled={disabled}
      className={cn(
        'items-center justify-center',
        Platform.OS === 'web' && 'cursor-pointer select-none',
        s.box,
        variants[variant],
        active && variant === 'ghost' && 'bg-overlay/[0.08]',
        disabled && 'opacity-40',
        className,
      )}
      style={variant === 'glass' || variant === 'solid' ? [LIFT, style] : style}
      {...rest}
    >
      {renderIcon(icon, {
        size: s.icon,
        tone:
          tone ??
          (variant === 'solid' ? 'primary-foreground' : active || variant === 'glass' ? 'foreground' : 'icon-strong'),
      })}
    </Pressable>
  );
  if (!tip) return button;
  return (
    <Tooltip
      label={tip.label}
      shortcut={tip.shortcut}
      placement={tip.placement}
      defaultOpen={tip.defaultOpen}
      disabled={disabled}
    >
      {button}
    </Tooltip>
  );
}) as React.ForwardRefExoticComponent<IconButtonProps & React.RefAttributes<React.ComponentRef<typeof View>>>;
