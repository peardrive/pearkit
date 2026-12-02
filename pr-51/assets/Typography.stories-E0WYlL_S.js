import{n as e}from"./rolldown-runtime-BCiCTKAo.js";import{n as t,t as n}from"./Text-BJllXcxr.js";import{k as r,ot as i,w as a}from"./iframe-DV6-TpcE.js";var o,s,c,l,u,d,f;function p(){return(p=e((()=>{r(),t(),o=a(),s={title:`Foundations/Typography`,tags:[`use/look`],component:n,parameters:{docs:{description:{component:"Plus Jakarta Sans, with the type scale lifted from the Figma file. `Text` handles fonts per platform: CSS family + weight on web, one registered family per weight on native (`theme.fonts.native`)."}}},argTypes:{variant:{control:`select`,options:[`display`,`title`,`body-lg`,`body`,`body-sm`,`label`,`caption`,`micro`,`overline`]},weight:{control:`inline-radio`,options:[void 0,`regular`,`medium`,`semibold`,`bold`]},tone:{control:`select`,options:[void 0,`foreground`,`muted`,`subtle`,`primary-text`,`danger`,`warning`,`success`]}},args:{children:`Share files peer-to-peer`,variant:`body`}},c={},l=[[`display`,`21 / Bold`,`photo_2.mp4`],[`title`,`18 / Bold`,`All Shares`],[`body-lg`,`13.5 / SemiBold`,`Sharing with 3 peers`],[`body`,`13 / Medium`,`Sharing now`],[`body-sm`,`12.5 / Medium`,`Search shares`],[`label`,`12 / Medium`,`Video · 1.2 GB · Added Jul 01, 2026`],[`caption`,`11.5 / Medium`,`12 items · 2 transferring`],[`micro`,`11 / Medium`,`Yesterday`],[`overline`,`10.5 / SemiBold / +0.84`,`Library`]],u={render:()=>(0,o.jsx)(i,{className:`gap-4`,children:l.map(([e,t,r])=>(0,o.jsxs)(i,{className:`flex-row items-baseline gap-6`,children:[(0,o.jsxs)(i,{className:`w-[170px] gap-0.5`,children:[(0,o.jsx)(n,{variant:`label`,weight:`semibold`,children:e}),(0,o.jsx)(n,{variant:`micro`,children:t})]}),(0,o.jsx)(n,{variant:e,children:r})]},e))})},d={render:()=>(0,o.jsx)(i,{className:`gap-2`,children:[`foreground`,`muted`,`subtle`,`primary-text`,`success`,`warning`,`danger`,`info`].map(e=>(0,o.jsx)(n,{tone:e,variant:`body`,children:e},e))})},f=[`Playground`,`Scale`,`Tones`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{}`,...c.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => <View className="gap-2">
      {(['foreground', 'muted', 'subtle', 'primary-text', 'success', 'warning', 'danger', 'info'] as const).map(t => <Text key={t} tone={t} variant="body">
          {t}
        </Text>)}
    </View>
}`,...d.parameters?.docs?.source}}}})))()}p();export{c as Playground,u as Scale,d as Tones,f as __namedExportsOrder,s as default};