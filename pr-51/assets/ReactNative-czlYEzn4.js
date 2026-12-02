import{n as e}from"./rolldown-runtime-BCiCTKAo.js";import{O as t}from"./iframe-DW_FvzvY.js";import{i as n,r}from"./react-BfaX7MxJ.js";import{a as i,o as a,s as o}from"./blocks-pKMsuxl4.js";var s;function c(){return(c=e((()=>{s=`# React Native

pearkit components are React Native components. On iOS and Android there is no web layer at all, so the pieces render as native views. You need NativeWind configured so that \`className\` works, \`react-native-svg\` for the icons, and the Plus Jakarta Sans fonts that the default theme expects.

## Start from the boilerplate

The official starting point for a React Native app is [peardrive/react-native-app-boilerplate](https://github.com/peardrive/react-native-app-boilerplate). It already contains the NativeWind configuration, the fonts and the pearkit preset described here, so use it for a new app. The rest of this guide explains what that setup does, and it is also the path to follow if you are adding pearkit to an existing React Native app.

## NativeWind

Follow the [NativeWind v4 installation guide](https://www.nativewind.dev/getting-started/installation) for the version you use. The important parts are the Babel preset, the Metro wrapper and the global stylesheet.

\`\`\`js
// babel.config.js
module.exports = function (api) {
  api.cache(true);
  return {
    presets: [['babel-preset-expo', { jsxImportSource: 'nativewind' }], 'nativewind/babel'],
  };
};
\`\`\`

\`\`\`js
// metro.config.js
const { getDefaultConfig } = require('expo/metro-config');
const { withNativeWind } = require('nativewind/metro');

module.exports = withNativeWind(getDefaultConfig(__dirname), { input: './global.css' });
\`\`\`

\`\`\`css
/* global.css */
@import 'pearkit/global.css';
\`\`\`

\`\`\`js
// tailwind.config.js
module.exports = {
  content: ['./app/**/*.{ts,tsx}', './node_modules/pearkit/src/**/*.{ts,tsx}'],
  presets: [require('nativewind/preset'), require('pearkit/tailwind-preset')],
};
\`\`\`

Metro resolves pearkit through its \`react-native\` field to the TypeScript sources, so the same Babel configuration that handles your app also compiles the library.

## Fonts

The default theme uses the family names exported by Expo Google Fonts. Load the four weights before the app renders:

\`\`\`tsx
import {
  useFonts,
  PlusJakartaSans_400Regular,
  PlusJakartaSans_500Medium,
  PlusJakartaSans_600SemiBold,
  PlusJakartaSans_700Bold,
} from '@expo-google-fonts/plus-jakarta-sans';

const [loaded] = useFonts({
  PlusJakartaSans_400Regular,
  PlusJakartaSans_500Medium,
  PlusJakartaSans_600SemiBold,
  PlusJakartaSans_700Bold,
});
\`\`\`

If you use different names or a different family, set \`theme.fonts.native\` as described in the theming guide. Without the fonts, text falls back to the system font with the right weights, which is usable but not the intended look.

## Clipboard

React Native has no built-in clipboard. Register the app's own once, at start-up; every component that copies
(\`LinkField\`, \`ShareLinkCard\`, the chat's \`MessageRow\`) then uses it:

\`\`\`tsx
import * as Clipboard from 'expo-clipboard';
import { setClipboardWriter } from 'pearkit';

setClipboardWriter((text) => Clipboard.setStringAsync(text));
\`\`\`

Their \`onCopy(text, ok)\` prop is only a notification after the copy (show a toast, count it); it never replaces
the copy. On the web nothing needs registering: the browser clipboard is used, with an \`execCommand\` fallback for
WebViews over plain http.

## What changes on a phone

Hover is the biggest difference. Tooltips open on a long press, and \`hover:\` classes are ignored on touch devices. If a tooltip is the only place an action is explained, that explanation needs to exist somewhere else on a phone.

The window pieces are desktop-only. \`WindowControls\`, \`DragRegion\` and the \`app-region-*\` utilities have nothing to act on in a phone app, so do not render the controls there. The utilities become no-ops, but the controls would still take up space.

Sidebar resizing works with touch, but most phone layouts use a screen stack instead of a sidebar. Shadows use \`boxShadow\`, which is supported on the New Architecture in React Native 0.76 and later.

## Mobile layouts

The mobile layout story shows the same pieces rearranged for a phone: a display-size pane header with a back button, a vertical file header, a vertical share link card and a vertical danger zone. The [React Native app boilerplate](https://github.com/peardrive/react-native-app-boilerplate) puts the pieces together in an Expo app. If you are unsure how a component should behave on a phone, that story is the best place to look before inventing a mobile-only version.
`})))()}function l(e){return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(a,{title:`Docs/React Native`}),`
`,(0,d.jsx)(i,{children:s})]})}function u(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),r(),o(),c()})))()}f();export{u as default};