import{n as e,o as t}from"./rolldown-runtime-BCiCTKAo.js";import{t as n}from"./react-BWPDF9mI.js";import{w as r}from"./iframe-B7eB8WQ1.js";import{n as i,r as a}from"./PinButton-D9hg2hBU.js";import{i as o,n as s}from"./helpers-B6_kBXpK.js";function c({start:e=!1}){let[t,n]=(0,l.useState)(e);return(0,u.jsx)(i,{pinned:t,onPinnedChange:n})}var l,u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{l=t(n()),a(),o(),u=r(),{expect:d,userEvent:f,within:p}=__STORYBOOK_MODULE_TEST__,m={title:`PinButton`,tags:[`use/actions`,`use/navigation/sidebar`,`project/studio`],component:i,parameters:{docs:{description:{component:'Pin, dim to bright: one solid pin throughout. Resting, a dim grey pin on a flat button ("Pin"); pinned, the same pin at full ink on a raised, lit button ("Pinned"). Pairs with `PinnablePanel`, which lifts out of the page when pinned; under the panel\'s title, `PIN_WORDS.note` ("Pinned. Stays as you move.").'}}},args:{pinned:!1}},h={render:()=>(0,u.jsx)(c,{})},g={name:`Resting and pinned`,render:()=>(0,u.jsxs)(s,{children:[(0,u.jsx)(i,{pinned:!1,onPinnedChange:()=>{},tooltip:!1}),(0,u.jsx)(i,{pinned:!0,onPinnedChange:()=>{},tooltip:!1}),(0,u.jsx)(c,{})]}),play:async({canvasElement:e})=>{let t=p(e),n=t.getAllByRole(`button`,{name:`Pin`});await f.click(n[n.length-1]),await d(t.getAllByRole(`button`,{name:`Pinned`})).toHaveLength(2)}},_=[`Playground`,`RestingAndPinned`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => <Live />
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'Resting and pinned',
  render: () => <Showcase>
      <PinButton pinned={false} onPinnedChange={() => {}} tooltip={false} />
      <PinButton pinned onPinnedChange={() => {}} tooltip={false} />
      <Live />
    </Showcase>,
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    const buttons = c.getAllByRole('button', {
      name: 'Pin'
    });
    await userEvent.click(buttons[buttons.length - 1]!);
    await expect(c.getAllByRole('button', {
      name: 'Pinned'
    })).toHaveLength(2);
  }
}`,...g.parameters?.docs?.source}}}})))()}v();export{h as Playground,g as RestingAndPinned,_ as __namedExportsOrder,m as default};