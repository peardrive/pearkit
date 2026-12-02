# FileViews

The same files shown three ways, with one small switcher to choose between them: a tight list, a roomier expanded list and a grid. It was made for PearDrop first, and shaped so that PearDrive, pearcast, GenBuddy, MediaMeta and later apps can use the same piece.

See it in Storybook: `npm run storybook`, then open the Files category.

## What is in the folder

The switcher comes in two shapes. `ViewSwitcher` is the row of icon buttons, or a single button that steps through the views. `ViewMenu` is the compact version for a toolbar with less room: one button shows the current view, and a press opens a short list under it. The list opens in the app's own pop-up window, which is passed in as `cover`.

The three views are `FileListRow`, `FileExpandedRow` and `FileGridCell`. The list row is a forty-point line, like a folder in Finder, with a small picture, the name and the state at the right. The expanded row gives the picture more room and adds a second line. The grid cell shows four pictures across, with two small lines underneath. `FileThumb` is the square picture itself, including the tinted kind icon, the download pie and the selection tick. `DownloadPie` is the pie that sits over a picture while a file is arriving.

`FileViews` is the ready-made scrolling list that lays the three shapes out for an app with no list of its own. `useFileItems` keeps a list of files from a place, such as a folder or a network key, up to date. `FileViewIcon` holds the view and file-kind icons. `fileViewLogic.ts` contains every rule that has no screen in it: the views, the status words, the grid sizes and the pie. Those rules are tested in `fileViewLogic.test.ts`.

## The rules it holds

- **One file record, three views.** Every view draws from `FileViewItem` (`id`, `name`, `kind`,
  `status`, `tone`, `download`, `detail`, `thumbnail`, `dim`, `selected`, `here`, and the app's own
  record in `extra`). Switching views never changes what is known about a file.
- **Here is a tick, not a word.** `here: true` draws a small tick in the text's colour where the
  state is said (the end of a list line, before the detail of an expanded row, under a grid
  tile), and a screen reader hears "on this device". Off by default. It is for an app where a
  shared file is always shared, so "Active" tells nothing: a file is here, or its `status` says
  it is not ("Not downloaded").
- **The status is one state, never a chain.** `transferStatus()` speaks the universal words of
  `ShareState`: "Sharing 12%" or "Downloading 12%" while it moves, then "Active". Nothing like
  "Saved · Sharing · 12%". `transferTone()` and `transferBar()` give the colour and the bar.
- **The pie is for downloads only.** `downloadPie()` gives a file its `download` (0 to 1) while it
  is arriving and nothing otherwise. An upload shows how far it is in its status line.
- **Four across, in three sizes.** `gridMetrics(width)` fits four square tiles to any width; the
  two lines of text under a tile grow with it (`gridText`). `GRID_SIZES` are the three a person
  chooses between: Large (3 across), Medium (4), Small (5).
- **The view icons share one gap**, so each reads as separate things: four thin lines, three
  solid blocks, four solid squares. They are drawn by `scripts/draw-own-icons.mjs`.

## Using it

An app with a list of its own, such as PearDrop with its pull-to-refresh and swipe-to-delete, uses the shapes inside that list:

```tsx
<ViewSwitcher value={mode} onChange={setMode} accent={theme.primary} />
// or the compact version, opening in the app's own pop-up window:
<ViewMenu value={mode} onChange={setMode} cover={AppModal} accent={theme.primary} base={theme.bg} />

// list:     <FileListRow item={item} index={index} onPress={open} onLongPress={menu} />
// grid:     <FileGridCell item={item} tile={gridMetrics(width).tile} onPress={open} onLongPress={menu} />
// expanded: the app's own row, or <FileExpandedRow item={item} onPress={open} onMore={menu} />
```

An app with no list of its own uses the whole thing:

```tsx
<FileViews items={items} mode={mode} onOpen={open} onMore={menu} />
```

Colours come from the app through `colors` and `FileViewColors`; the dark defaults are only a starting point. The app's own picture for a file, such as a video frame or a cover, goes in through `renderThumb`.

## Where the files come from

The views never read a disk or a network. An app writes one reader for each kind of place it can list, and the views draw what the reader returns:

```ts
type FileSource =
  | { from: 'disk'; folder: string }
  | { from: 'key'; key: string; network: 'hyperdrive' | 'pearcore' };

const reader: FileReader = {
  list: async (source) => /* the files of that place, as FileViewItem[] */,
  watch: (source, onChange) => /* call onChange when it changes; return a function that stops */,
};

const { items, loading, error, reload } = useFileItems(reader, source);
```

A folder on a phone, a Hyperdrive key and a pearcore space are shown by the same views. A new kind of place is a new reader, never a change to a view. PearDrop does not need a reader yet because it already holds its list of shares and hands them over as `FileViewItem`s.

## How it grows without disturbing an app

This piece is scaffolding for every app, so the rule is fixed now. Anything new is optional and off by default: a new ability is a new optional prop or a new optional field on `FileViewItem`, and an app that does not pass it looks and behaves exactly as it did. A new view is a new name in `FileViewMode` with its own row shape; an app only shows the views it lists in `modes`, so a view built for one app does not appear in another by itself. Looks are shared on purpose, so a change to a row, a tile, an icon or the pie reaches every app the next time it takes a copy. Words and sizes live in `fileViewLogic.ts` and are tested there, so a change to them shows up in a failing test before it shows up in an app.

Not here yet, and where each would go: a social view and a wall view would be new modes; sorting and column headers would be optional props on the list row; choosing several files by dragging would be an optional prop on `FileViews`; readers for Hyperdrive and pearcore belong in the apps, or in a `FileViews/readers/` folder once two apps share one.

## A note on styling

Like `MediaPlayer`, this piece uses plain `StyleSheet` styles rather than class names. That is deliberate: the phone apps can take the folder as it is without setting up NativeWind.
