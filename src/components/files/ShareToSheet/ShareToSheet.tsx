import React, { useEffect, useMemo, useState } from 'react';
import { Pressable, View } from 'react-native';

import { Button } from '@/components/buttons/Button/Button';
import { KeyboardSheet } from '@/components/feedback/KeyboardSheet/KeyboardSheet';
import { Text } from '@/components/foundations/Text/Text';
import { SearchField } from '@/components/input/SearchField/SearchField';
import { TextField } from '@/components/input/TextField/TextField';
import { Icon } from '@/icons/Icon';
import { cn } from '@/utils/cn';
import {
  filesWords,
  groupPlaces,
  isTarget,
  openInside,
  opensOnPress,
  placeOpen,
  pressTarget,
  searchPlaces,
  targetWords,
  type SharePlace,
  type ShareTarget,
} from './shareToLogic';

export interface ShareToSheetProps {
  open: boolean;
  onClose: () => void;
  /** The names of what is being shared: one file, or several. */
  files: readonly string[];
  /**
   * Everywhere it can go: the app's spaces, projects or rooms, with the conversations inside them. A place this
   * device may not share to is given all the same, with `closed` saying why.
   */
  places: readonly SharePlace[];
  /**
   * Share it there; resolve when done (the window closes), throw to keep it open (the error's words are shown).
   * `note` is what the person wrote to go with it, or ''.
   */
  onShare: (target: ShareTarget, note: string) => Promise<void>;
  title?: string;
  /** No field for words to go with the file. */
  noNote?: boolean;
  /** Said when the app has no places at all. */
  emptyText?: string;
  testID?: string;
}

/**
 * Share a file that is already in one space into another (the owner, 2026-12-25: "files from one space should be
 * easy to share in another space. And only if the space is gated or has a particular policy or permissions should
 * that be restricted"). The window lists every place the app knows, under its headings, with a search; a press
 * picks one (a place with several conversations opens to show them); a place that is closed to this device is shown
 * dimmed with its reason. Then a line of words, if wanted, and one button.
 *
 * It only gathers the choice: what sharing means (the same file offered in the other space, a message that carries
 * it) is the app's, in `onShare`. Its rules are in `shareToLogic.ts`.
 */
export function ShareToSheet({
  open,
  onClose,
  files,
  places,
  onShare,
  title = 'Share to',
  noNote = false,
  emptyText = 'There is nowhere else to share to yet.',
  testID = 'share-to',
}: ShareToSheetProps) {
  const [query, setQuery] = useState('');
  const [target, setTarget] = useState<ShareTarget | null>(null);
  const [opened, setOpened] = useState<string | null>(null);
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  // a new window starts with nothing chosen
  useEffect(() => {
    if (!open) return;
    setQuery('');
    setTarget(null);
    setOpened(null);
    setNote('');
    setBusy(false);
    setError('');
  }, [open]);

  const groups = useMemo(() => groupPlaces(searchPlaces(places, query)), [places, query]);
  const searching = query.trim() !== '';

  const press = (place: SharePlace) => {
    setError('');
    if (opensOnPress(place)) {
      setOpened((id) => (id === place.id && !searching ? null : place.id));
      return;
    }
    const picked = pressTarget(place);
    if (picked) setTarget(picked);
  };

  const share = async () => {
    if (!target || busy) return;
    setBusy(true);
    setError('');
    try {
      await onShare(target, note.trim());
      onClose();
    } catch (e) {
      setError((e as Error)?.message || 'It could not be shared.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <KeyboardSheet open={open} onClose={onClose} title={title} testID={testID} width={480}>
      <View style={{ gap: 12 }}>
        {files.length ? (
          <View className="flex-row items-center gap-2 px-1">
            <Icon name="document-solid" size={16} tone="icon" />
            <Text variant="body-sm" numberOfLines={1} className="min-w-0 flex-1">
              {filesWords(files)}
            </Text>
          </View>
        ) : null}
        {places.length > 6 ? (
          <SearchField value={query} onChangeText={setQuery} placeholder="Find a place" testID={`${testID}-search`} />
        ) : null}
        <View style={{ gap: 10 }}>
          {places.length === 0 ? (
            <Text variant="body-sm" tone="muted" className="px-1 py-4 text-center">
              {emptyText}
            </Text>
          ) : groups.length === 0 ? (
            <Text variant="body-sm" tone="muted" className="px-1 py-4 text-center">
              Nothing by that name.
            </Text>
          ) : null}
          {groups.map((g) => (
            <View key={g.group} style={{ gap: 2 }}>
              {g.group ? (
                <Text variant="micro" weight="semibold" tone="subtle" className="px-2 pb-1 uppercase">
                  {g.group}
                </Text>
              ) : null}
              {g.places.map((place) => {
                const many = opensOnPress(place);
                const showInside = many && (searching || opened === place.id);
                const picked = !many && isTarget(target, place, pressTarget(place)?.inside ?? null);
                const one = !many ? pressTarget(place)?.inside : null;
                return (
                  <View key={place.id}>
                    <PlaceRow
                      name={place.name}
                      detail={place.closed ?? (one ? one.name : place.detail)}
                      closed={!placeOpen(place)}
                      picked={picked}
                      mark={
                        many
                          ? showInside
                            ? 'chevron-down-solid'
                            : 'chevron-right-solid'
                          : picked
                            ? 'check-solid'
                            : null
                      }
                      onPress={() => press(place)}
                      testID={`${testID}-place-${place.id}`}
                    />
                    {showInside
                      ? (place.places ?? []).map((inside) => {
                          const chosen = isTarget(target, place, inside);
                          return (
                            <PlaceRow
                              key={inside.id}
                              inside
                              name={inside.name}
                              detail={inside.closed ?? inside.detail}
                              closed={!placeOpen(inside)}
                              picked={chosen}
                              mark={chosen ? 'check-solid' : null}
                              onPress={() => {
                                setError('');
                                if (openInside(place).includes(inside)) setTarget({ place, inside });
                              }}
                              testID={`${testID}-place-${place.id}-${inside.id}`}
                            />
                          );
                        })
                      : null}
                  </View>
                );
              })}
            </View>
          ))}
        </View>
        {noNote ? null : (
          <TextField
            value={note}
            onChangeText={setNote}
            placeholder="Say something about it (optional)"
            testID={`${testID}-note`}
          />
        )}
        {error ? (
          <Text variant="caption" tone="danger" className="px-1" testID={`${testID}-error`}>
            {error}
          </Text>
        ) : null}
        <Button
          label={target ? `Share to ${targetWords(target)}` : 'Choose where'}
          variant="primary"
          size="lg"
          disabled={!target}
          loading={busy}
          onPress={() => void share()}
          className="self-stretch"
          testID={`${testID}-done`}
        />
      </View>
    </KeyboardSheet>
  );
}

function PlaceRow({
  name,
  detail,
  closed,
  picked,
  inside = false,
  mark,
  onPress,
  testID,
}: {
  name: string;
  detail?: string;
  closed: boolean;
  picked: boolean;
  inside?: boolean;
  mark: 'chevron-right-solid' | 'chevron-down-solid' | 'check-solid' | null;
  onPress: () => void;
  testID?: string;
}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={closed}
      accessibilityRole="button"
      accessibilityLabel={detail ? `${name}, ${detail}` : name}
      accessibilityState={{ disabled: closed, selected: picked }}
      testID={testID}
      className={cn(
        'min-h-[44px] flex-row items-center gap-2 rounded-xl px-3 py-2',
        inside && 'ml-5',
        picked ? 'bg-primary/15' : 'active:bg-overlay/[0.06]',
        closed && 'opacity-45',
      )}
    >
      <View className="min-w-0 flex-1">
        <Text variant="body-sm" weight={picked ? 'semibold' : 'medium'} numberOfLines={1}>
          {name}
        </Text>
        {detail ? (
          <Text variant="caption" tone="muted" numberOfLines={closed ? 2 : 1}>
            {detail}
          </Text>
        ) : null}
      </View>
      {mark ? <Icon name={mark} size={16} tone={mark === 'check-solid' ? 'primary' : 'icon'} /> : null}
    </Pressable>
  );
}
