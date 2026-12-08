import{n as e}from"./rolldown-runtime-BCiCTKAo.js";import{t}from"./react-BWPDF9mI.js";import{n,t as r}from"./Text-BeKWNIvs.js";import{ct as i,k as a,w as o}from"./iframe-EuOuuVBS.js";import{n as s,t as c}from"./StatusDot-BNUGlPXL.js";import{n as l,t as u}from"./HostMark-C5mypU7Z.js";import{r as d,t as f}from"./Avatar-6B8edqpP.js";import{i as p,n as m,t as h}from"./helpers-BReNNex0.js";function g({size:e,mark:t,online:n}){let a=Math.max(6,Math.round(e*.24));return(0,_.jsxs)(i,{style:{alignItems:`center`,gap:8},children:[(0,_.jsxs)(i,{style:{width:e,height:e},children:[(0,_.jsx)(f,{seed:`host-${e}`,size:e,label:`SA`,mark:t}),n?(0,_.jsx)(i,{style:{position:`absolute`,right:0,bottom:0},children:(0,_.jsx)(c,{tone:`success`,size:a})}):null]}),(0,_.jsxs)(r,{variant:`caption`,tone:`muted`,children:[e,` px`]})]})}var _,v,y,b,x,S,C,w,T;function E(){return(E=e((()=>{t(),a(),l(),d(),s(),n(),p(),_=o(),{expect:v,within:y}=__STORYBOOK_MODULE_TEST__,b={title:`HostMark`,tags:[`use/people/role`,`use/people/presence`],component:u,parameters:{docs:{description:{component:'The host\'s crown: the quick sign, on a person\'s picture, that they host the Space. Put it on an avatar with `<Avatar mark="host" />` (or `host-offline`); it sits on the top-right corner, about half the avatar\'s size, and never reaches the online dot at the bottom-right. **Gold** when the host is online, **grey** when offline: if every host shows grey at once, the trouble is probably this device\'s own connection. `state="off"` (grey, 45%) is the indicator beside a "Host this Space" switch that is off. The detailed mark, with the word, is `HostBadge`.'}}},args:{state:`online`,size:20}},x={},S={name:`On avatars: gold and grey`,render:()=>(0,_.jsxs)(h,{children:[(0,_.jsx)(m,{title:`Host online: gold`,className:`gap-10 pt-4`,children:[30,42,78].map(e=>(0,_.jsx)(g,{size:e,mark:`host`,online:!0},e))}),(0,_.jsx)(m,{title:`Host offline: grey`,className:`gap-10 pt-4`,children:[30,42,78].map(e=>(0,_.jsx)(g,{size:e,mark:`host-offline`,online:!1},e))})]}),play:async({canvasElement:e})=>{let t=y(e);await v(t.getAllByLabelText(`Host`)).toHaveLength(3),await v(t.getAllByLabelText(`Host, offline`)).toHaveLength(3)}},C={name:`Online, offline, off`,render:()=>(0,_.jsxs)(m,{children:[(0,_.jsx)(u,{state:`online`}),(0,_.jsx)(u,{state:`offline`}),(0,_.jsx)(u,{state:`off`})]})},w={name:`An avatar with no size`,render:()=>(0,_.jsx)(i,{style:{padding:16},children:(0,_.jsx)(f,{seed:`no-size`,mark:`host`})}),play:async({canvasElement:e})=>{let t=y(e).getByLabelText(`Host`).getBoundingClientRect();await v(t.width).toBeGreaterThan(4),await v(Number.isFinite(t.top)).toBe(!0)}},T=[`Playground`,`OnAvatars`,`States`,`NoAvatarSize`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: 'On avatars: gold and grey',
  render: () => <Column>
      <Showcase title="Host online: gold" className="gap-10 pt-4">
        {[30, 42, 78].map(s => <Person key={s} size={s} mark="host" online />)}
      </Showcase>
      <Showcase title="Host offline: grey" className="gap-10 pt-4">
        {[30, 42, 78].map(s => <Person key={s} size={s} mark="host-offline" online={false} />)}
      </Showcase>
    </Column>,
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    await expect(c.getAllByLabelText('Host')).toHaveLength(3);
    await expect(c.getAllByLabelText('Host, offline')).toHaveLength(3);
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: 'Online, offline, off',
  render: () => <Showcase>
      <HostMark state="online" />
      <HostMark state="offline" />
      <HostMark state="off" />
    </Showcase>
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: 'An avatar with no size',
  render: () => <View style={{
    padding: 16
  }}>
      <Avatar seed="no-size" mark="host" />
    </View>,
  play: async ({
    canvasElement
  }) => {
    const crown = within(canvasElement).getByLabelText('Host');
    const box = crown.getBoundingClientRect();
    await expect(box.width).toBeGreaterThan(4);
    await expect(Number.isFinite(box.top)).toBe(true);
  }
}`,...w.parameters?.docs?.source},description:{story:`An avatar given no size still lays the crown out: on its default size, in its top-right corner.`,...w.parameters?.docs?.description}}}})))()}E();export{w as NoAvatarSize,S as OnAvatars,x as Playground,C as States,T as __namedExportsOrder,b as default};