import{n as e}from"./rolldown-runtime-BCiCTKAo.js";import{t}from"./react-BWPDF9mI.js";import{n,t as r}from"./Text-CNM5kISF.js";import{a as i,s as a}from"./Icon-C6oXbV-_.js";import{I as o,Lt as s,Pt as c,ht as l,w as u}from"./iframe-wbNK7tMe.js";import{n as d,t as f}from"./Button-BP_zh4me.js";import{n as p,t as m}from"./IconButton-Dp1y2q8m.js";import{i as h,n as g,t as _}from"./helpers-5dIc0KK1.js";function v({steps:e,onChange:t}){return(0,S.jsxs)(l,{className:`flex-row items-center gap-1.5`,children:[(0,S.jsx)(r,{variant:`caption`,tone:`muted`,children:`Steps`}),(0,S.jsx)(m,{icon:`player-minus`,size:`sm`,variant:`subtle`,accessibilityLabel:`Fewer steps`,disabled:e<=1,onPress:()=>t(e-1)}),(0,S.jsx)(r,{variant:`body-sm`,weight:`semibold`,className:`w-6 text-center`,children:e}),(0,S.jsx)(m,{icon:`player-plus`,size:`sm`,variant:`subtle`,accessibilityLabel:`More steps`,disabled:e>=20,onPress:()=>t(e+1)})]})}function y({running:e,onPress:t}){return(0,S.jsx)(f,{variant:e?`secondary`:`primary`,size:`sm`,icon:e?`stop-solid`:`play-solid`,label:e?`Stop`:`Start`,accessibilityLabel:e?`Stop`:`Start`,onPress:t})}function b(){let[e,t]=(0,x.useState)(5),[n,r]=(0,x.useState)(!1),[i,a]=(0,x.useState)(0),o=(0,x.useRef)(0);(0,x.useEffect)(()=>{if(!n)return;let t=0,i=performance.now(),s=n=>{let c=n-i;i=n;let l=Math.min(1,o.current+c/(e*O));o.current=l,a(l),l>=1?r(!1):t=requestAnimationFrame(s)};return t=requestAnimationFrame(s),()=>cancelAnimationFrame(t)},[n,e]);let s=e=>{t(Math.min(20,Math.max(1,e))),r(!1),a(0),o.current=0},c=()=>{n?(r(!1),a(0),o.current=0):(o.current>=1&&(o.current=0,a(0)),r(!0))},u=Math.min(e,Math.floor(i*e)+1);return(0,S.jsxs)(l,{className:`w-[260px] gap-3`,children:[(0,S.jsx)(f,{variant:`subtle`,size:`sm`,fullWidth:!0,icon:`pause`,label:`Pausing ${u} of ${e}…`,progress:i}),(0,S.jsxs)(l,{className:`flex-row items-center justify-between gap-2`,children:[(0,S.jsx)(v,{steps:e,onChange:s}),(0,S.jsx)(y,{running:n,onPress:c})]})]})}var x,S,C,w,T,E,D,O,k,A;function j(){return(j=e((()=>{x=t(),o(),d(),p(),n(),a(),s(),h(),S=u(),{fn:C}=__STORYBOOK_MODULE_TEST__,w={title:`Button`,tags:[`use/actions`],component:f,parameters:{docs:{description:{component:"Text button with optional leading/trailing icons. Variants come straight from the PearDrop design: **primary** (Send, Copy Link), **secondary** (Receive, Save QR), **subtle** (Pause all transfers), **ghost** and **danger** (Stop sharing). Omit `label` for a square icon-only button."}}},argTypes:{variant:{control:`inline-radio`,options:[`primary`,`secondary`,`subtle`,`ghost`,`danger`]},size:{control:`inline-radio`,options:[`sm`,`md`,`lg`]},icon:{control:`select`,options:[void 0,...i]},iconRight:{control:`select`,options:[void 0,...i]},progress:{control:{type:`range`,min:0,max:1,step:.01}},progressTone:{control:`select`,options:c}},args:{label:`Send`,variant:`primary`,size:`lg`,icon:`arrow-up`,glow:!0,onPress:C()}},T={},E={render:()=>(0,S.jsxs)(_,{children:[(0,S.jsxs)(g,{title:`Variants`,children:[(0,S.jsx)(f,{variant:`primary`,icon:`arrow-up`,label:`Send`,glow:!0,size:`lg`}),(0,S.jsx)(f,{variant:`secondary`,icon:`arrow-down`,label:`Receive`,size:`lg`}),(0,S.jsx)(f,{variant:`subtle`,icon:`pause`,label:`Pause all transfers`,size:`sm`}),(0,S.jsx)(f,{variant:`ghost`,icon:`more`,label:`More`}),(0,S.jsx)(f,{variant:`danger`,icon:`stop-circle`,label:`Stop sharing`})]}),(0,S.jsxs)(g,{title:`Sizes`,children:[(0,S.jsx)(f,{variant:`primary`,size:`sm`,icon:`copy`,label:`Small`}),(0,S.jsx)(f,{variant:`primary`,size:`md`,icon:`copy`,label:`Medium`}),(0,S.jsx)(f,{variant:`primary`,size:`lg`,icon:`copy`,label:`Large`})]}),(0,S.jsxs)(g,{title:`Icon only`,children:[(0,S.jsx)(f,{variant:`primary`,size:`lg`,icon:`arrow-up`,accessibilityLabel:`Send`}),(0,S.jsx)(f,{variant:`secondary`,size:`lg`,icon:`arrow-down`,accessibilityLabel:`Receive`}),(0,S.jsx)(f,{variant:`subtle`,size:`md`,icon:`add`,accessibilityLabel:`Add`})]}),(0,S.jsxs)(g,{title:`States`,children:[(0,S.jsx)(f,{variant:`primary`,label:`Disabled`,disabled:!0}),(0,S.jsx)(f,{variant:`secondary`,label:`Loading`,loading:!0}),(0,S.jsx)(f,{variant:`secondary`,label:`Trailing icon`,iconRight:`chevron-right`})]}),(0,S.jsxs)(g,{title:`Progress`,children:[(0,S.jsx)(f,{variant:`subtle`,icon:`pause`,label:`Pausing 3 of 5…`,progress:.4}),(0,S.jsx)(f,{variant:`subtle`,icon:`trash-solid`,label:`Removing 2 of 4 files…`,progress:.5,progressTone:`danger`})]})]})},D={name:`Filling a row`,render:()=>(0,S.jsxs)(l,{className:`w-[212px] flex-row gap-2`,children:[(0,S.jsx)(f,{variant:`primary`,size:`lg`,glow:!0,fill:!0,icon:`arrow-up`,label:`Send`}),(0,S.jsx)(f,{variant:`secondary`,size:`lg`,fill:!0,icon:`arrow-down`,label:`Receive`})]})},O=600,k={render:()=>(0,S.jsxs)(_,{width:280,children:[(0,S.jsx)(b,{}),(0,S.jsx)(g,{title:`Colours for different situations`,children:(0,S.jsxs)(l,{className:`w-[260px] gap-2`,children:[(0,S.jsx)(f,{variant:`subtle`,size:`sm`,fullWidth:!0,icon:`refresh`,label:`Syncing 3 of 6…`,progress:.5}),(0,S.jsx)(f,{variant:`subtle`,size:`sm`,fullWidth:!0,icon:`tick`,label:`Finishing 4 of 5…`,progress:.8,progressTone:`success`}),(0,S.jsx)(f,{variant:`subtle`,size:`sm`,fullWidth:!0,icon:`clock`,label:`Waiting for peer 2 of 4…`,progress:.5,progressTone:`warning`}),(0,S.jsx)(f,{variant:`subtle`,size:`sm`,fullWidth:!0,icon:`info-circle`,label:`Checking 2 of 4…`,progress:.5,progressTone:`info`}),(0,S.jsx)(f,{variant:`subtle`,size:`sm`,fullWidth:!0,icon:`trash-solid`,label:`Deleting 2 of 5 files…`,progress:.4,progressTone:`danger`})]})})]})},A=[`Playground`,`Variants`,`FillRow`,`Progress`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: () => <Column>
      <Showcase title="Variants">
        <Button variant="primary" icon="arrow-up" label="Send" glow size="lg" />
        <Button variant="secondary" icon="arrow-down" label="Receive" size="lg" />
        <Button variant="subtle" icon="pause" label="Pause all transfers" size="sm" />
        <Button variant="ghost" icon="more" label="More" />
        <Button variant="danger" icon="stop-circle" label="Stop sharing" />
      </Showcase>
      <Showcase title="Sizes">
        <Button variant="primary" size="sm" icon="copy" label="Small" />
        <Button variant="primary" size="md" icon="copy" label="Medium" />
        <Button variant="primary" size="lg" icon="copy" label="Large" />
      </Showcase>
      <Showcase title="Icon only">
        <Button variant="primary" size="lg" icon="arrow-up" accessibilityLabel="Send" />
        <Button variant="secondary" size="lg" icon="arrow-down" accessibilityLabel="Receive" />
        <Button variant="subtle" size="md" icon="add" accessibilityLabel="Add" />
      </Showcase>
      <Showcase title="States">
        <Button variant="primary" label="Disabled" disabled />
        <Button variant="secondary" label="Loading" loading />
        <Button variant="secondary" label="Trailing icon" iconRight="chevron-right" />
      </Showcase>
      <Showcase title="Progress">
        <Button variant="subtle" icon="pause" label="Pausing 3 of 5…" progress={0.4} />
        <Button variant="subtle" icon="trash-solid" label="Removing 2 of 4 files…" progress={0.5} progressTone="danger" />
      </Showcase>
    </Column>
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: 'Filling a row',
  render: () => <View className="w-[212px] flex-row gap-2">
      <Button variant="primary" size="lg" glow fill icon="arrow-up" label="Send" />
      <Button variant="secondary" size="lg" fill icon="arrow-down" label="Receive" />
    </View>
}`,...D.parameters?.docs?.source},description:{story:"`fill` splits a row evenly — the sidebar's Send / Receive pair and the share-link actions.",...D.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: () => <Column width={280}>
      <DynamicProgress />
      <Showcase title="Colours for different situations">
        <View className="w-[260px] gap-2">
          <Button variant="subtle" size="sm" fullWidth icon="refresh" label="Syncing 3 of 6…" progress={0.5} />
          <Button variant="subtle" size="sm" fullWidth icon="tick" label="Finishing 4 of 5…" progress={0.8} progressTone="success" />
          <Button variant="subtle" size="sm" fullWidth icon="clock" label="Waiting for peer 2 of 4…" progress={0.5} progressTone="warning" />
          <Button variant="subtle" size="sm" fullWidth icon="info-circle" label="Checking 2 of 4…" progress={0.5} progressTone="info" />
          <Button variant="subtle" size="sm" fullWidth icon="trash-solid" label="Deleting 2 of 5 files…" progress={0.4} progressTone="danger" />
        </View>
      </Showcase>
    </Column>
}`,...k.parameters?.docs?.source},description:{story:"`progress` (0–1) draws a fill behind the label while a long action works through its items.",...k.parameters?.docs?.description}}}})))()}j();export{D as FillRow,T as Playground,k as Progress,E as Variants,A as __namedExportsOrder,w as default};