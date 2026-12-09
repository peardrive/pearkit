import React from 'react';
import { ActivityIndicator, View, type StyleProp, type ViewStyle } from 'react-native';
import { cn } from '@/utils/cn';
import { formatClock } from '@/utils/format';
import { useTheme } from '@/theme/ThemeProvider';
import { IconButton, type IconButtonSize } from '@/components/buttons/IconButton/IconButton';
import { Text } from '@/components/foundations/Text/Text';
import { LevelMeter } from '@/components/media/LevelMeter/LevelMeter';
import { useVoiceInput, type VoiceInput, type VoiceInputOptions } from './useVoiceInput';
import { voiceButtonLabel } from './voiceLogic';

export interface VoiceButtonProps extends VoiceInputOptions {
  /** Default `md` (the composer's Send size). */
  size?: IconButtonSize;
  /** Say a failure in a small bubble above the button. Default true. */
  showError?: boolean;
  className?: string;
  style?: StyleProp<ViewStyle>;
}

/**
 * A microphone that writes: press to record (a red dot, the clock and the level show), press again and the words
 * are written into the field. Nothing is sent and no audio is attached. Esc cancels. A failure is said in words,
 * and if only the writing failed, pressing again tries it again with the same recording.
 */
export function VoiceButton({ size = 'md', showError = true, className, style, ...options }: VoiceButtonProps) {
  const voice = useVoiceInput(options);
  return <VoiceButtonView voice={voice} size={size} showError={showError} className={className} style={style} />;
}

export interface VoiceButtonViewProps {
  /** From `useVoiceInput`, for an app that holds the state itself. */
  voice: VoiceInput;
  size?: IconButtonSize;
  showError?: boolean;
  className?: string;
  style?: StyleProp<ViewStyle>;
}

/** The look of `VoiceButton`, for a `useVoiceInput` the app holds itself. */
export function VoiceButtonView({ voice, size = 'md', showError = true, className, style }: VoiceButtonViewProps) {
  const theme = useTheme();
  const { state, seconds, level, error, canRetry } = voice;
  const recording = state === 'recording';
  const writing = state === 'writing';
  const label = voiceButtonLabel(state, canRetry);
  return (
    <View className={cn('relative flex-row items-center gap-1.5', className)} style={style}>
      {recording ? (
        <View
          className="h-8 flex-row items-center gap-1.5 rounded-full bg-overlay/[0.06] px-2.5"
          accessibilityLiveRegion="polite"
          accessibilityLabel={`Recording, ${formatClock(seconds)}`}
        >
          <View className="h-2 w-2 rounded-full bg-rec" />
          <Text variant="label" tone="foreground" style={{ fontVariant: ['tabular-nums'], minWidth: 30 }}>
            {formatClock(seconds)}
          </Text>
          <LevelMeter level={level} length={26} thickness={3} accessibilityLabel="Microphone level" />
        </View>
      ) : null}
      {writing ? (
        <View className="h-8 flex-row items-center gap-1.5 px-1" accessibilityLiveRegion="polite">
          <ActivityIndicator size="small" color={theme.colors.muted} />
          <Text variant="label" tone="muted">
            Writing it down…
          </Text>
        </View>
      ) : null}
      <IconButton
        icon={recording ? 'stop-circle' : 'microphone'}
        size={size}
        variant={recording ? 'subtle' : 'ghost'}
        tone={recording ? 'rec' : state === 'error' ? 'danger' : undefined}
        accessibilityLabel={label}
        accessibilityState={{ busy: writing || state === 'starting', disabled: writing || state === 'starting' }}
        disabled={writing || state === 'starting'}
        tooltip={recording ? { label, shortcut: 'Esc cancels' } : label}
        onPress={voice.toggle}
      />
      {showError && state === 'error' && error ? (
        <View
          className="absolute bottom-full right-0 mb-2 flex-row items-start gap-2 rounded-lg border border-danger/40 bg-background px-3 py-2"
          style={{ width: 260, boxShadow: '0px 4px 14px rgba(0,0,0,0.35)' } as ViewStyle}
          accessibilityRole="alert"
          accessibilityLiveRegion="assertive"
        >
          <Text variant="caption" tone="foreground" style={{ flex: 1 }}>
            {error}
          </Text>
          <IconButton icon="close" size="xs" accessibilityLabel="Dismiss" onPress={voice.cancel} />
        </View>
      ) : null}
    </View>
  );
}
