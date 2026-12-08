import{n as e}from"./rolldown-runtime-BCiCTKAo.js";import{n as t,t as n}from"./Text-p72AMT3v.js";import{ct as r,k as i,w as a}from"./iframe-C33lPWPY.js";import{i as o,n as s,t as c}from"./helpers-C06Tv5sv.js";var l,u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{i(),t(),o(),l=a(),u={title:`Text`,tags:[`use/look`],component:n,parameters:{docs:{description:{component:"The one way to set words in pearkit. `Text` carries the family, the scale, the weight and the tone, so a screen never names a size or a colour itself: pick a `variant` and, when it differs, a `weight` or a `tone`. Nine variants cover a screen from the hero title down to a section label, and `truncate` keeps one line with an ellipsis. On the web it writes the theme’s CSS family and weight; on a phone it uses the family registered for each weight (`theme.fonts.native`)."}}},argTypes:{variant:{control:`select`,options:[`display`,`title`,`body-lg`,`body`,`body-sm`,`label`,`caption`,`micro`,`overline`]},weight:{control:`inline-radio`,options:[void 0,`regular`,`medium`,`semibold`,`bold`]},tone:{control:`select`,options:[void 0,`foreground`,`muted`,`subtle`,`primary-text`,`danger`,`warning`,`success`,`info`]},truncate:{control:`boolean`}},args:{children:`Share files peer-to-peer`,variant:`body`}},d={},f=[[`display`,`22 / Bold`,`photo_2.mp4`],[`title`,`19 / Bold`,`All Shares`],[`body-lg`,`14.5 / SemiBold`,`Sharing with 3 peers`],[`body`,`14 / Medium`,`Sharing now`],[`body-sm`,`13.5 / Medium`,`Search shares`],[`label`,`13 / Medium`,`Video · 1.2 GB · Added Jul 01, 2026`],[`caption`,`12.5 / Medium`,`12 items · 2 transferring`],[`micro`,`12 / Medium`,`Yesterday`],[`overline`,`11 / SemiBold / +0.84`,`Library`]],p={render:()=>(0,l.jsx)(r,{className:`gap-4`,children:f.map(([e,t,i])=>(0,l.jsxs)(r,{className:`flex-row items-baseline gap-6`,children:[(0,l.jsxs)(r,{className:`w-[170px] gap-0.5`,children:[(0,l.jsx)(n,{variant:`label`,weight:`semibold`,children:e}),(0,l.jsx)(n,{variant:`micro`,children:t})]}),(0,l.jsx)(n,{variant:e,children:i})]},e))})},m={render:()=>(0,l.jsx)(r,{className:`gap-2`,children:[`foreground`,`muted`,`subtle`,`primary-text`,`success`,`warning`,`danger`,`info`].map(e=>(0,l.jsx)(n,{tone:e,variant:`body`,children:e},e))})},h={render:()=>(0,l.jsx)(c,{children:[`regular`,`medium`,`semibold`,`bold`].map(e=>(0,l.jsxs)(n,{variant:`body`,weight:e,children:[e,` — Sharing now with 3 peers`]},e))})},g={render:()=>(0,l.jsxs)(c,{width:260,children:[(0,l.jsx)(s,{title:`truncate`,children:(0,l.jsx)(n,{variant:`body`,truncate:!0,children:`A very long file name that cannot fit on one line of a narrow list row.mp4`})}),(0,l.jsx)(s,{title:`numberOfLines={2}`,children:(0,l.jsx)(n,{variant:`body`,numberOfLines:2,children:`A very long file name that gets two lines in a row, and then ends with an ellipsis instead of running on.`})})]})},_={render:()=>(0,l.jsxs)(c,{width:420,children:[(0,l.jsx)(n,{variant:`body`,children:`Pearkit is the one shared library of interface pieces for every PearDrive app. Text is where the type scale lives, so a screen asks for a variant and the theme decides what that means.`}),(0,l.jsx)(n,{variant:`caption`,children:"Captions are quiet by default. A caption that needs to be read should say so with `tone`."})]})},v=[`Playground`,`Scale`,`Tones`,`Weights`,`Truncate`,`Paragraph`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{}`,...d.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => <View className="gap-4">
      {scale.map(([v, spec, sample]) => <View key={v} className="flex-row items-baseline gap-6">
          <View className="w-[170px] gap-0.5">
            <Text variant="label" weight="semibold">
              {v}
            </Text>
            <Text variant="micro">{spec}</Text>
          </View>
          <Text variant={v}>{sample}</Text>
        </View>)}
    </View>
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => <View className="gap-2">
      {(['foreground', 'muted', 'subtle', 'primary-text', 'success', 'warning', 'danger', 'info'] as const).map(t => <Text key={t} tone={t} variant="body">
          {t}
        </Text>)}
    </View>
}`,...m.parameters?.docs?.source},description:{story:"The tone tokens, each on the pane. `caption` and `overline` pick a quiet tone by default.",...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => <Column>
      {(['regular', 'medium', 'semibold', 'bold'] as const).map(w => <Text key={w} variant="body" weight={w}>
          {w} — Sharing now with 3 peers
        </Text>)}
    </Column>
}`,...h.parameters?.docs?.source},description:{story:`A variant's weight can be changed without leaving the scale: a quiet title, a loud caption.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => <Column width={260}>
      <Showcase title="truncate">
        <Text variant="body" truncate>
          A very long file name that cannot fit on one line of a narrow list row.mp4
        </Text>
      </Showcase>
      <Showcase title="numberOfLines={2}">
        <Text variant="body" numberOfLines={2}>
          A very long file name that gets two lines in a row, and then ends with an ellipsis instead of running on.
        </Text>
      </Showcase>
    </Column>
}`,...g.parameters?.docs?.source},description:{story:"`truncate` is the one-line ellipsis; `numberOfLines` is the same idea at another count.",...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => <Column width={420}>
      <Text variant="body">
        Pearkit is the one shared library of interface pieces for every PearDrive app. Text is where the type scale
        lives, so a screen asks for a variant and the theme decides what that means.
      </Text>
      <Text variant="caption">
        Captions are quiet by default. A caption that needs to be read should say so with \`tone\`.
      </Text>
    </Column>
}`,..._.parameters?.docs?.source},description:{story:`Words that are read rather than skimmed: a paragraph keeps the line height it was given.`,..._.parameters?.docs?.description}}}})))()}y();export{_ as Paragraph,d as Playground,p as Scale,m as Tones,g as Truncate,h as Weights,v as __namedExportsOrder,u as default};