import{n as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,r as n,s as r,t as i}from"./Icon-DJMIy7ud.js";import{w as a}from"./iframe-CjGrHUxE.js";import{n as o,t as s}from"./IconButton-DH5taDN3.js";import{i as c,n as l,t as u}from"./helpers-DnRn6XIh.js";var d,f,p,m,h,g;function _(){return(_=e((()=>{n(),o(),r(),c(),d=a(),{fn:f}=__STORYBOOK_MODULE_TEST__,p={title:`IconButton`,tags:[`use/actions`],component:s,parameters:{docs:{description:{component:"Square icon button for headers and toolbars. Pass `tooltip` for a hover label (and screen-reader name), with an optional keyboard shortcut."}}},argTypes:{icon:{control:`select`,options:t},size:{control:`inline-radio`,options:[`xs`,`sm`,`md`,`lg`]},variant:{control:`inline-radio`,options:[`ghost`,`subtle`,`solid`]}},args:{icon:`copy`,size:`md`,variant:`ghost`,tooltip:{label:`Copy link`,shortcut:`⌘C`},onPress:f()}},m={},h={render:()=>(0,d.jsxs)(u,{children:[(0,d.jsxs)(l,{title:`List header (sm · 30px)`,children:[(0,d.jsx)(s,{size:`sm`,icon:`sort`,tooltip:`Sort`}),(0,d.jsx)(s,{size:`sm`,icon:`filter`,tooltip:`Filter`}),(0,d.jsx)(s,{size:`sm`,icon:`more`,tooltip:`More`})]}),(0,d.jsxs)(l,{title:`Toolbar (md · 32px)`,children:[(0,d.jsx)(s,{icon:(0,d.jsx)(i,{name:`star-solid`,size:17,gilded:`gold`}),tooltip:`Favorite`}),(0,d.jsx)(s,{icon:`copy`,active:!0,tooltip:{label:`Copy link`,shortcut:`⌘C`}}),(0,d.jsx)(s,{icon:`scan-barcode`,tooltip:`Show QR`}),(0,d.jsx)(s,{icon:`folder-open`,tooltip:`Show in Finder`}),(0,d.jsx)(s,{icon:`info-circle`,tone:`primary`,tooltip:`Inspector`})]}),(0,d.jsxs)(l,{title:`Variants`,children:[(0,d.jsx)(s,{icon:`add`,variant:`ghost`,accessibilityLabel:`Add`}),(0,d.jsx)(s,{icon:`add`,variant:`subtle`,accessibilityLabel:`Add`}),(0,d.jsx)(s,{icon:`add`,variant:`solid`,accessibilityLabel:`Add`}),(0,d.jsx)(s,{icon:`add`,variant:`subtle`,disabled:!0,accessibilityLabel:`Add`})]})]})},g=[`Playground`,`Gallery`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => <Column>
      <Showcase title="List header (sm · 30px)">
        <IconButton size="sm" icon="sort" tooltip="Sort" />
        <IconButton size="sm" icon="filter" tooltip="Filter" />
        <IconButton size="sm" icon="more" tooltip="More" />
      </Showcase>
      <Showcase title="Toolbar (md · 32px)">
        <IconButton icon={<Icon name="star-solid" size={17} gilded="gold" />} tooltip="Favorite" />
        <IconButton icon="copy" active tooltip={{
        label: 'Copy link',
        shortcut: '⌘C'
      }} />
        <IconButton icon="scan-barcode" tooltip="Show QR" />
        <IconButton icon="folder-open" tooltip="Show in Finder" />
        <IconButton icon="info-circle" tone="primary" tooltip="Inspector" />
      </Showcase>
      <Showcase title="Variants">
        <IconButton icon="add" variant="ghost" accessibilityLabel="Add" />
        <IconButton icon="add" variant="subtle" accessibilityLabel="Add" />
        <IconButton icon="add" variant="solid" accessibilityLabel="Add" />
        <IconButton icon="add" variant="subtle" disabled accessibilityLabel="Add" />
      </Showcase>
    </Column>
}`,...h.parameters?.docs?.source}}}})))()}_();export{h as Gallery,m as Playground,g as __namedExportsOrder,p as default};