import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { QRScanner } from './QRScanner';
import { Text } from '@/components/foundations/Text/Text';
import { Icon } from '@/icons/Icon';

/** Stands in for the app's camera (`expo-camera`): a dark stage with a button that reads a code. */
function FakeCamera({ active, onScan }: { active: boolean; onScan: (data: string) => void }) {
  return (
    <Pressable
      disabled={!active}
      onPress={() => onScan('pear://space/9e7c55e0b2a811ad')}
      accessibilityRole="button"
      accessibilityLabel="Pretend the camera read a code"
      className="flex-1 items-center justify-center gap-2 bg-[#0d1216]"
    >
      <Icon name="scan-barcode" size={40} color="#ffffff" />
      <Text variant="caption" tone="muted">
        {active ? 'Tap to read a code' : 'Paused'}
      </Text>
    </Pressable>
  );
}

const meta: Meta<typeof QRScanner> = {
  title: 'QRScanner',
  tags: ['use/connect', 'project/peardrop'],
  component: QRScanner,
  parameters: {
    docs: {
      description: {
        component:
          'The camera as a QR reader, the counterpart of `QRCode`: a framed viewfinder with a close button, a title and description under it, and a paste alternative. The camera itself is the app’s own module, handed in through `renderCamera` (`expo-camera` on a phone, a fake in a story), with its `permission`; pearkit never imports it, so the module stays optional. Without `renderCamera` the frame says there is no camera and offers the paste button, so the screen around it is the same screen everywhere.',
      },
    },
  },
  args: {
    title: 'Scan the project code',
    description: 'From the Project panel on the Mac.',
    pasteLabel: 'Paste the code instead',
  },
  decorators: [
    (Story) => (
      <View style={{ width: 320 }}>
        <Story />
      </View>
    ),
  ],
};
export default meta;
export const Playground: StoryObj<typeof QRScanner> = {
  args: { onScan: () => {}, onPaste: () => {}, onClose: () => {} },
};
export const NoPaste: StoryObj<typeof QRScanner> = {
  args: { onScan: () => {}, onPaste: undefined, onClose: () => {} },
};
export const Wide: StoryObj<typeof QRScanner> = { args: { onScan: () => {}, onPaste: () => {}, aspectRatio: 16 / 10 } };

/** The app's camera inside pearkit's frame, and the one-code-per-run rule. */
export const WithACamera: StoryObj<typeof QRScanner> = {
  args: {
    onPaste: () => {},
    onClose: () => {},
    renderCamera: (camera) => <FakeCamera {...camera} />,
    permission: { granted: true, ask: () => {} },
  },
  render: function Render(args) {
    const [code, setCode] = useState<string | null>(null);
    return (
      <View className="gap-3">
        <QRScanner
          {...args}
          active={code === null}
          onScan={(data) => setCode(data)}
          description={code ? `Read ${code}` : args.description}
        />
        {code ? (
          <Pressable onPress={() => setCode(null)} accessibilityRole="button" className="self-center py-2">
            <Text variant="label" tone="primary-text">
              Scan again
            </Text>
          </Pressable>
        ) : null}
      </View>
    );
  },
};

/** The permission the person refused: the frame says where to change it. */
export const CameraOff: StoryObj<typeof QRScanner> = {
  args: {
    onScan: () => {},
    onPaste: () => {},
    renderCamera: (camera) => <FakeCamera {...camera} />,
    permission: { granted: false, canAskAgain: false, ask: () => {} },
  },
};
