import{n as e}from"./rolldown-runtime-BCiCTKAo.js";import{t}from"./react-BWPDF9mI.js";import{r as n,t as r}from"./Icon-DJMIy7ud.js";import{I as i,ht as a,w as o}from"./iframe-CjGrHUxE.js";import{a as s,i as c,n as l,r as u,t as d}from"./Toolbar-DV5Euy8I.js";var f,p,m,h,g;function _(){return(_=e((()=>{n(),f=t(),i(),s(),p=o(),m={title:`Toolbar`,tags:[`use/window`,`use/actions`],component:d,subcomponents:{ToolbarButton:l,ToolbarSeparator:u,ToolbarSpacer:c},parameters:{docs:{description:{component:"52px action bar at the top of a pane. `ToolbarButton`s show a tooltip with label + shortcut; `dragRegion` lets empty space drag a frameless Electron window."}}},decorators:[e=>(0,p.jsx)(a,{style:{width:580,height:120},className:`rounded-card border border-overlay/[0.06]`,children:(0,p.jsx)(e,{})})]},h={name:`Detail toolbar`,render:()=>{let[e,t]=(0,f.useState)(!0),[n,i]=(0,f.useState)(!1);return(0,p.jsxs)(d,{children:[(0,p.jsx)(l,{icon:(0,p.jsx)(r,{name:`star-solid`,size:16,gilded:e?`gold`:`grey`}),label:e?`Unfavorite`:`Favorite`,onPress:()=>t(!e)}),(0,p.jsx)(l,{icon:`copy`,label:`Copy link`,shortcut:`⌘C`,active:!0,tooltipOpen:!0}),(0,p.jsx)(l,{icon:`scan-barcode`,label:`Show QR`}),(0,p.jsx)(l,{icon:`folder-open`,label:`Show in Finder`,shortcut:`⌘R`}),(0,p.jsx)(u,{}),(0,p.jsx)(l,{icon:n?`play`:`pause`,label:n?`Resume`:`Pause`,onPress:()=>i(!n)}),(0,p.jsx)(c,{}),(0,p.jsx)(l,{icon:`info-circle`,label:`Inspector`,tone:`primary`})]})}},g=[`DetailToolbar`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: 'Detail toolbar',
  render: () => {
    const [fav, setFav] = useState(true);
    const [paused, setPaused] = useState(false);
    return <Toolbar>
        <ToolbarButton icon={<Icon name="star-solid" size={16} gilded={fav ? 'gold' : 'grey'} />} label={fav ? 'Unfavorite' : 'Favorite'} onPress={() => setFav(!fav)} />
        <ToolbarButton icon="copy" label="Copy link" shortcut="⌘C" active tooltipOpen />
        <ToolbarButton icon="scan-barcode" label="Show QR" />
        <ToolbarButton icon="folder-open" label="Show in Finder" shortcut="⌘R" />
        <ToolbarSeparator />
        <ToolbarButton icon={paused ? 'play' : 'pause'} label={paused ? 'Resume' : 'Pause'} onPress={() => setPaused(!paused)} />
        <ToolbarSpacer />
        <ToolbarButton icon="info-circle" label="Inspector" tone="primary" />
      </Toolbar>;
  }
}`,...h.parameters?.docs?.source}}}})))()}_();export{h as DetailToolbar,g as __namedExportsOrder,m as default};