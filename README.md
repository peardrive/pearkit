<p align="center"><img src="stories/docs/assets/icon.png" alt="The Pearkit icon" width="112" /></p>

<h1 align="center">pearkit</h1>

<p align="center">
  <b>One themeable component library for React Native and Electron.</b><br/>
  Styled with Tailwind through NativeWind, themed at runtime, and documented in Storybook.<br/>
  The UI kit behind the PearDrive apps.
</p>

<br>

pearkit is the shared interface layer for PearDrive. It gives an app one set of components that run natively on iOS and Android and render through `react-native-web` in Electron, so a screen does not have to be built twice. The components are styled with the same Tailwind classes everywhere, and a runtime theme decides what those classes actually look like.

The result is a library that stays consistent without becoming rigid. An app can use the built-in Pear Dark or Pear Light theme, derive a custom theme from either one, or nest a different theme inside part of a screen. A component asks for a token by name rather than a fixed colour, which is what lets the same piece feel at home in more than one product.

## Quick start

```bash
npm install "github:peardrive/pearkit"
```

## Start from a boilerplate

The official setup lives in two repositories, one for each platform. They are the recommended starting point for a new PearDrive app after installing pearkit, and they already contain the Tailwind, NativeWind, Vite and Electron wiring that the guides describe.

- **Electron:** [peardrive/electron-app-boilerplate](https://github.com/peardrive/electron-app-boilerplate)
- **React Native:** [peardrive/react-native-app-boilerplate](https://github.com/peardrive/react-native-app-boilerplate)

If you are adding pearkit to an app that already exists, the [getting started guide](stories/docs/getting-started.md) walks through the same setup by hand. Either way, the next step is to wrap the app in `ThemeProvider` and start using the pieces.

## Running Storybook locally

Storybook is the best way to see what pearkit can do. Clone the repository, install the dependencies, and start the development server:

```bash
git clone https://github.com/peardrive/pearkit.git
cd pearkit
npm install
npm run storybook
```

Every component has a story with a playground and its real variants. The Foundations stories show the colour tokens, the type scale, the icon set and the themes side by side. The Layouts stories show the full PearDrop desktop window and the mobile screens, built only from library components, so a broken piece shows up in a real arrangement. A theme switcher in the toolbar rerenders any story in Pear Dark, Pear Light or a custom theme.

The category overviews are worth reading before the individual stories. They explain what belongs in each part of the library and where the boundaries are, without repeating the component list that Storybook already provides.

## Scripts

The two commands you will use most are `npm run storybook` for development and `npm run typecheck` before pushing. `npm run prepare` builds the package with react-native-builder-bob. The rest, including the Storybook build and the changeset and release commands, are listed in `package.json`.

## Contributing

PRs are welcome. PearDrive is open source and non-commercial. Read [CONTRIBUTING.md](CONTRIBUTING.md) for the conventions: React Native primitives only, colour only through tokens, full Tailwind class names, and a story for every component.

Work starts from an issue, lives on a `feat/`, `design/` or `fix/` branch, and lands on `develop`. `main` only receives releases. The full workflow is in the [releasing guide](stories/docs/releasing.md), and the history is in the [CHANGELOG](CHANGELOG.md).

## License

MIT © PearDrive. See [LICENSE.md](LICENSE.md).
