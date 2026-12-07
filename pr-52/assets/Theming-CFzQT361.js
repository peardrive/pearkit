import{n as e}from"./rolldown-runtime-BCiCTKAo.js";import{O as t}from"./iframe-DUtjIHao.js";import{i as n,r}from"./react-BfaX7MxJ.js";import{a as i,o as a,s as o}from"./blocks-DpLn2ds5.js";var s;function c(){return(c=e((()=>{s=`# Theming

A pearkit theme is a plain object. \`ThemeProvider\` takes that object and turns its colours into CSS variables, using NativeWind's \`vars()\` so the same theme works on the web and on a phone. The Tailwind preset maps every colour class to one of those variables, which means a class such as \`bg-primary\` or \`text-muted/80\` follows the active theme without rebuilding anything.

This is the reason a pearkit app rarely needs a hard-coded colour. The component asks for a token by name, the theme supplies the value, and the same component can look right in a dark window, a light window or a custom palette.

## The two built-in themes

\`darkTheme\`, named \`pear-dark\`, is the PearDrop design and the default. \`lightTheme\`, named \`pear-light\`, is its light counterpart. The light theme is not a simple inversion: contrast is tuned separately, and a token such as \`primary-text\` becomes a darker green so it stays readable on white.

You can select a theme by name, let the app follow the operating system, or pass a theme object:

\`\`\`tsx
<ThemeProvider theme="dark" />            // built-in by name
<ThemeProvider theme="system" />          // follows the OS
<ThemeProvider theme={myTheme} />         // any Theme object
\`\`\`

## How tokens are grouped

The tokens describe jobs rather than specific colours. There are surfaces such as the window, a pane, the sidebar and a recessed field. There are text and icon tokens for the main labels, quieter copy and section labels. There is a brand group for the primary colour and the colour used on top of it. There are status colours for success, warning, danger, information and favourites, plus the window-chrome colours and the small set used by QR codes and media.

\`overlay\` is the token that needs a sentence of its own. It is white on the dark theme and black on the light one. Hover states, cards and hairlines use it at low opacity, which is why the same component can sit on different surfaces and still look right. When you need a faint edge or a quiet fill, reach for \`overlay\` rather than a fixed white or black.

## Making a theme

Most custom themes are a small set of overrides on top of one of the built-in themes. \`createTheme\` copies the base and replaces only the tokens you pass:

\`\`\`ts
import { createTheme, darkTheme } from 'pearkit';

export const blueberry = createTheme(darkTheme, {
  name: 'blueberry',
  colors: {
    primary: '#7aa2ff',
    'primary-strong': '#8b5cf6',
    'primary-text': '#93b4ff',
    selected: '#1f2a4d',
  },
});
\`\`\`

Colours must be hex strings, because pearkit turns them into the channel format that the CSS variables expect. Everything you do not pass keeps the base value, which is usually what you want: a theme should change the personality of the app, not every surface in it.

## Overrides and nesting

If you only need to change a token for one part of the screen, an override is lighter than a whole theme:

\`\`\`tsx
<ThemeProvider overrides={{ colors: { primary: '#38bdf8' } }}>…</ThemeProvider>
\`\`\`

Providers nest. A light card inside a dark app is a normal thing to do, and the inner provider only affects the subtree it wraps:

\`\`\`tsx
<ThemeProvider theme="dark">
  <Sidebar>…</Sidebar>
  <ThemeProvider theme="light" className="rounded-card p-4">
    <ShareLinkCard link={link} />
  </ThemeProvider>
</ThemeProvider>
\`\`\`

## Reading the theme in code

Tailwind covers most styling, but some things cannot see a class: an SVG fill, a native shadow or a third-party component. For those, read the resolved theme directly:

\`\`\`ts
const theme = useTheme();
const green = useThemeColor('primary');
withAlpha(theme.colors.primary, 0.28); // 'rgba(166, 206, 57, 0.28)'
\`\`\`

## Fonts

\`theme.fonts.web\` is the CSS family used on the web and in Electron; weights are applied with \`font-weight\`. Native platforms register every weight as its own font, so \`theme.fonts.native\` maps each weight to a family name:

\`\`\`ts
createTheme(darkTheme, {
  fonts: {
    web: '"Inter", sans-serif',
    native: { medium: 'Inter_500Medium', semibold: 'Inter_600SemiBold', bold: 'Inter_700Bold' },
  },
});
\`\`\`

## Beyond colour

Radii, the type scale and spacing are build-time values in the Tailwind preset, not runtime theme values. If an app needs different ones, extend its own Tailwind config:

\`\`\`js
module.exports = {
  presets: [require('nativewind/preset'), require('pearkit/tailwind-preset')],
  theme: { extend: { borderRadius: { control: '6px', card: '10px' }, fontSize: { body: '14px' } } },
};
\`\`\`

The rule of thumb is simple: if it should change while the app is running, it is a theme token. If it is part of the build, it belongs in Tailwind.
`})))()}function l(e){return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(a,{title:`Docs/Theming`}),`
`,(0,d.jsx)(i,{children:s})]})}function u(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),r(),o(),c()})))()}f();export{u as default};