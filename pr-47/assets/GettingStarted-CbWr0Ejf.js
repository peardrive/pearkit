import{n as e}from"./rolldown-runtime-BCiCTKAo.js";import{O as t}from"./iframe-BZGpycK6.js";import{i as n,r}from"./react-BfaX7MxJ.js";import{a as i,o as a,s as o}from"./blocks-kDuCfZfg.js";var s;function c(){return(c=e((()=>{s=`# Getting started

pearkit is a React component library that runs unchanged in React Native and in Electron. On a phone it renders with native views; in an Electron window it renders through \`react-native-web\`. The same components, the same props and the same theme work in both places.

The library is styled with Tailwind through NativeWind, and it is themed at runtime. That means you can switch a theme, nest a theme or derive a new one without rebuilding Tailwind. Getting set up is mostly a matter of teaching your app where pearkit's classes and styles live.

## Install

pearkit is installed from its GitHub repository, pinned to a release:

\`\`\`bash
npm install "github:peardrive/pearkit"
\`\`\`

## Start from a boilerplate

The official setup for a new app lives in two repositories, and they are the recommended starting point after the install above. Each one already contains the platform wiring described in the rest of this guide.

- **Electron:** [peardrive/electron-app-boilerplate](https://github.com/peardrive/electron-app-boilerplate)
- **React Native:** [peardrive/react-native-app-boilerplate](https://github.com/peardrive/react-native-app-boilerplate)

Start from the boilerplate for your platform, then add pearkit and the peer dependencies it needs.

## Adding it to an existing app

If the app already exists, install the peer dependencies your platform needs. The boilerplates above already include them.

\`\`\`bash
# everywhere
npm install react nativewind@^4.1 tailwindcss@^3.4 react-native-svg

# Electron / web
npm install react-dom react-native-web @vitejs/plugin-react vite

# React Native
npm install react-native react-native-reanimated
\`\`\`

The sections below explain what those dependencies are for and how the app is wired. The boilerplates already contain all of it, so they are the quickest way to start; the rest of the guide is here for an existing app or for understanding the setup.

## Teach Tailwind about pearkit

pearkit ships a Tailwind preset. Add it next to NativeWind's preset, and make sure the content globs include pearkit's source so Tailwind can see the class names the components use.

\`\`\`js
// tailwind.config.js
module.exports = {
  content: ['./src/**/*.{ts,tsx}', './node_modules/pearkit/src/**/*.{ts,tsx}'],
  presets: [require('nativewind/preset'), require('pearkit/tailwind-preset')],
};
\`\`\`

The preset brings the colour tokens, the PearDrop type scale, the radii and the Electron drag-region utilities. Once it is in place, a class such as \`bg-primary\` or \`text-muted\` follows the active theme.

## Load the global stylesheet

Import the stylesheet once, near the entry point of the app:

\`\`\`ts
import 'pearkit/global.css';
\`\`\`

## Put a theme around the app

The provider turns the active theme into the variables that the Tailwind classes read. Give it one of the built-in themes by name, or pass a theme object of your own.

\`\`\`tsx
import { ThemeProvider, Button } from 'pearkit';

export default function App() {
  return (
    <ThemeProvider theme="dark">
      <Button variant="primary" icon="arrow-up" label="Send" />
    </ThemeProvider>
  );
}
\`\`\`

\`theme\` accepts \`'dark'\`, \`'light'\`, \`'system'\` or any theme object. The theming guide explains how to make one.

## Platform setup

Electron needs a small Vite plugin and an Electron bridge for the window controls. React Native needs NativeWind's Babel and Metro configuration, plus the fonts that the default theme expects. Both are covered in their own guides:

- [Electron](./electron.md)
- [React Native](./react-native.md)

## How components behave

Every component is designed to fit into an app rather than take it over. They all accept \`className\` and \`style\` on the root, and your classes win because the result is merged with \`tailwind-merge\`. Colours come from theme tokens rather than fixed hex values, so a tone such as \`primary\` or \`accent\` follows the theme. Icons can be passed by name or as an element. Accessibility is part of the piece: roles, labels, states and keyboard behaviour are handled where they apply.

Here is a small example that uses several of those ideas at once:

\`\`\`tsx
<ShareRow
  name="photo_2.mp4"
  meta={['Video', '1.2 GB', '3 peers']}
  thumbnail={{ source: { uri: thumbUrl }, kind: 'video' }}
  status="sharing"
  progress={0.98}
  timestamp="now"
  selected
  onPress={() => select(id)}
  className="mb-1"
/>
\`\`\`

The best place to see the rest is Storybook. Run \`npm run storybook\` in the pearkit repository and open the category you are interested in. Each story has a playground with live controls, and the category overview explains the thinking behind the pieces rather than repeating their names.
`})))()}function l(e){return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(a,{title:`Docs/Getting started`}),`
`,(0,d.jsx)(i,{children:s})]})}function u(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),r(),o(),c()})))()}f();export{u as default};