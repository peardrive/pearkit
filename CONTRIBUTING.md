# Contributing

pearkit is the shared UI layer for the PearDrive apps, so a change here reaches more than one product. The goal of this guide is to make that responsibility feel manageable: start small, keep the pieces reusable, and leave the library easier to understand than you found it.

## How work flows

Every change starts as a GitHub issue. There are templates for a new component, a design change and a bug report, and the issue is where the problem and the proposal are written down. When an issue is ready to be worked on it gets the `status: ready` label and a milestone for the release it should ship in.

From there, create a short-lived branch from `develop` and build the change with a story. When it is ready, run `npx changeset` and commit the generated file. Open a pull request into `develop` with a Conventional Commit title, put `Closes #42` in the body, and squash-merge it once CI is green.

The branch type describes the work: `feat/` for a new component or API, `design/` for a visual, token, theme or icon change, and `fix/` for a bug. `docs/`, `refactor/` and `chore/` cover the rest. `main` only receives releases, so all normal work lands on `develop` first.

Releases, hotfixes and the one-time GitHub setup have their own guide in [stories/docs/releasing.md](stories/docs/releasing.md).

## Setup

Clone the repository and install the dependencies. The `prepare` script builds the package with react-native-builder-bob, so the first install can take a little longer than you expect.

```bash
npm install
npm run storybook
npm run format
npm run typecheck
npm run build-storybook
npm run prepare
```

Storybook is the main development surface. A component without a story is hard to review, and a story without a playground is hard to use.

## Where things live

Which category a piece belongs to, and the rules about names, are in [AGENTS.md](AGENTS.md). The short version is that the folder a component lives in is its category, and Storybook takes the sidebar section from that folder. Moving a piece between categories is a folder move, not a rename.

The guides and the category overviews live under `stories/docs/`. They are markdown files first and Storybook pages second: the MDX wrappers in the same folder render them, so the same words are readable in the repository and in the published documentation. The category overviews explain what belongs in a category and how to think about the boundary; they deliberately do not repeat the component list, because Storybook already has that.

## Making a piece

A piece starts with a question about the person using it: what are they making when they reach for this? If an existing piece is close, change it in place rather than copying it into the app. A copy drifts, and the library stops being the shared source of truth.

Components are built from React Native primitives only. No DOM elements and no `react-dom`; if something truly needs the web, use a `.web.tsx` file or a platform check. Styling goes through `className`, and colours come from theme tokens rather than fixed hex values. Every component accepts `className` and `style` on its root and merges them with `cn()` so the app's classes win.

Every component gets a story next to it, titled with just the piece's name. The folder supplies the category. The story should have a `Playground` with args and controls, plus at least one story that shows the real variants. Layout stories use only exported components; if a layout needs custom markup, that is a sign a component is missing.

Public API changes need a changeset. Renaming or removing a prop, a token or a component is breaking, and the changeset should include a short migration note.

## Imports

There are two forms, and nothing else:

```ts
import { cn } from '@/utils/cn'; // crossing folders
import { Scrubber } from './Scrubber'; // inside the same folder
```

`@/` means `src/` and is configured once in `tsconfig.json`. Babel rewrites it when the package is built, and `scripts/fix-alias-declarations.mjs` does the same for the generated type declarations. An app that installs pearkit never sees `@/`, because the entry points point at `lib/`. That keeps the alias from colliding with an app's own `@/`.

## Icons

The icon set is generated from SVG sources. Drop a 24×24 SVG into `icons/pearkit/`, using 1.5px strokes to match the existing set, and run `npm run icons`. Colours inside the file are ignored: every stroke and fill takes the icon's `tone` or `color`.

## Documentation and Storybook

The docs are part of the product. A category overview should help someone decide where a new piece belongs, and a guide should explain the reasoning behind a setup rather than only listing commands. Avoid tables that copy information already available in Storybook or in the code; those tables go stale quietly, and the source of truth is usually better.

When a public API changes, update the relevant guide and the story beside the piece. The Storybook build is part of CI, so a broken MDX import or a missing story is a failing build rather than a review comment.

## Formatting

Prettier decides the layout; nobody argues about it in review. Run `npm run format` before pushing. CI runs `npm run format:check`, and the settings live in `.prettierrc.json`. The built output, the lockfile and the generated icon registry are excluded through `.prettierignore`.

## License

By contributing, you agree that your contributions are licensed under the [MIT License](LICENSE.md).
