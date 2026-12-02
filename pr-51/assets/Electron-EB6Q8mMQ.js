import{n as e}from"./rolldown-runtime-BCiCTKAo.js";import{O as t}from"./iframe-CmBU08hH.js";import{i as n,r}from"./react-BfaX7MxJ.js";import{a as i,o as a,s as o}from"./blocks-CgidYnHQ.js";var s;function c(){return(c=e((()=>{s=`# Electron

In Electron, pearkit renders through \`react-native-web\`. The renderer is an ordinary Vite and React application, so the setup is mostly familiar. Three things make it feel like a PearDrop window rather than a website: the Vite plugin, a frameless window, and the in-app window controls.

## Start from the boilerplate

The official starting point for an Electron app is [peardrive/electron-app-boilerplate](https://github.com/peardrive/electron-app-boilerplate). It already contains the renderer, main process and preload wiring described here, so use it for a new app. The rest of this guide explains what that setup does, and it is also the path to follow if you are adding pearkit to an Electron app that already exists.

## The renderer

Start with the pearkit Vite plugin. It adds the React plugin compiled against NativeWind, aliases \`react-native\` to \`react-native-web\`, prefers \`.web.*\` files, defines the globals that React Native expects, and works around two packages that Vite cannot parse out of the box.

\`\`\`ts
// vite.config.ts
import { defineConfig } from 'vite';
import { pearkit } from 'pearkit/vite';

export default defineConfig({
  plugins: [pearkit()],
});
\`\`\`

If you already configure the React plugin yourself, pass \`pearkit({ react: false })\` and keep your own. The rest of the plugin still does its job.

Add PostCSS for Tailwind:

\`\`\`js
// postcss.config.js
module.exports = { plugins: { tailwindcss: {}, autoprefixer: {} } };
\`\`\`

The React root needs to fill the window. Give it a flex container and remove the browser's default margin. Load the Plus Jakarta Sans font next to the pearkit stylesheet; the font is bundled, so this also works offline.

\`\`\`html
<style>
  html,
  body,
  #root {
    height: 100%;
    margin: 0;
  }
  #root {
    display: flex;
    flex-direction: column;
  }
</style>
\`\`\`

\`\`\`ts
// renderer entry
import '@fontsource/plus-jakarta-sans/500.css'; // plus 400 / 600 / 700
import 'pearkit/global.css';
\`\`\`

## A frameless window with in-app traffic lights

The PearDrop design puts the macOS traffic lights inside the sidebar. Hide the native ones and let \`<WindowControls />\` draw them.

The main process attaches a small bridge. \`pearkitWindowOptions()\` supplies the frameless window settings and moves the native controls off-screen; \`attachPearkitWindowBridge\` answers the renderer when a control is pressed.

\`\`\`ts
// main.ts
import { app, BrowserWindow, ipcMain } from 'electron';
import path from 'node:path';
import { attachPearkitWindowBridge, pearkitWindowOptions } from 'pearkit/electron';

attachPearkitWindowBridge({ ipcMain, BrowserWindow, zoomAction: 'fullscreen' });

app.whenReady().then(() => {
  const win = new BrowserWindow({
    ...pearkitWindowOptions(),
    width: 1180,
    height: 760,
    minWidth: 860,
    minHeight: 560,
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true },
  });
  win.loadURL(process.env.VITE_DEV_SERVER_URL ?? \`file://\${path.join(__dirname, '../dist/index.html')}\`);
});
\`\`\`

The preload exposes the bridge to the renderer:

\`\`\`ts
// preload.ts
import { contextBridge, ipcRenderer } from 'electron';
import { exposePearkitWindowBridge } from 'pearkit/electron';

exposePearkitWindowBridge({ contextBridge, ipcRenderer });
\`\`\`

Once that is in place, \`<WindowControls />\` finds \`window.pearkit.window\` and closes, minimises and zooms the real window. It dims when the window loses focus, like native macOS, and shows the close, minimise and zoom glyphs on hover. The Electron helpers take Electron as arguments instead of importing it, so nothing from the main process ends up in a React Native bundle.

If you already have your own IPC, you can skip the bridge and pass handlers directly:

\`\`\`tsx
<WindowControls onClose={api.close} onMinimize={api.minimize} onZoom={api.toggleFullScreen} focused={isFocused} />
\`\`\`

The same state is available as a hook if you want to build your own controls:

\`\`\`ts
const { available, state, close, minimize, zoom } = useWindowControls();
\`\`\`

On Windows and Linux, check \`window.pearkit?.window?.platform\` and render your own caption buttons, or use \`titleBarOverlay\` instead of the mac lights.

## Drag regions

A frameless window only moves where the interface says it can. pearkit marks the natural places for you: \`SidebarHeader\` is draggable by default, and \`PaneHeader\` and \`Toolbar\` can opt in. Anything interactive inside a drag region, such as a button, a link, an input or the resize handle, is excluded automatically by the stylesheet. For a custom title bar, use \`<DragRegion>\` or the \`app-region-drag\` and \`app-region-no-drag\` utilities.

## Resizing the sidebar

The sidebar can remember its width and collapse to an icon rail. Keep the width in the app, because that is the part that survives a restart:

\`\`\`tsx
const [width, setWidth] = useState(() => Number(localStorage.getItem('sidebar')) || 236);

<Sidebar
  resizable
  width={width}
  onWidthChange={setWidth}
  onResizeEnd={(w) => localStorage.setItem('sidebar', String(w))}
  minWidth={200}
  maxWidth={380}
>
\`\`\`

You can drag the edge with the mouse, double-click it to reset, focus it and use the arrow keys, or drag far left to collapse it to the rail.

## A complete example

For a complete main, preload and renderer setup, start from [peardrive/electron-app-boilerplate](https://github.com/peardrive/electron-app-boilerplate). It is the quickest way to see the pieces together if the snippets above leave a gap.
`})))()}function l(e){return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(a,{title:`Docs/Electron`}),`
`,(0,d.jsx)(i,{children:s})]})}function u(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),r(),o(),c()})))()}f();export{u as default};