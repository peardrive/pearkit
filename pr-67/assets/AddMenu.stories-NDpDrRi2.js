import{n as e,o as t,r as n}from"./rolldown-runtime-BCiCTKAo.js";import{t as r}from"./react-BWPDF9mI.js";import{n as i,t as a}from"./Text-B172ExIJ.js";import{ct as o,k as s,w as c}from"./iframe-qDWEzegH.js";import{a as l,l as u}from"./AddShared-KRnD9_dM.js";import{i as d,n as f,r as p,t as m}from"./AddMenu-DOhZ-lh7.js";import{n as h,t as g}from"./Composer-C7DCwwyb.js";var _=n({Bench:()=>y,Familiar:()=>k,Playground:()=>D,SideBySide:()=>O,__namedExportsOrder:()=>A,default:()=>E});function v(e){return(0,b.useMemo)(()=>[...u({files:()=>e(`Files`),media:()=>e(`Photos and video`),voice:()=>e(`Voice memo`),video:()=>e(`Video`),gif:()=>e(`GIF`)}),{key:`space-gifs`,label:`Sam's GIFs`,title:`Sam's GIFs`,description:`Connected from a space`,icon:`plus-solid`,kind:`space`,onSelect:()=>e(`Sam's GIFs`)}],[e])}function y({which:e,width:t=460,height:n=400}){let[r,i]=(0,b.useState)(``),[s,c]=(0,b.useState)(`nothing yet`),l=v(c),u=e===`menu`?(0,x.jsx)(m,{items:l,accessibilityLabel:`Add (${e})`}):(0,x.jsx)(p,{items:l,accessibilityLabel:`Add (${e})`});return(0,x.jsxs)(o,{style:{width:t,height:n,justifyContent:`flex-end`,gap:6},children:[(0,x.jsx)(a,{variant:`overline`,children:e===`menu`?`AddMenu · familiar`:`AddStack · fan-out`}),(0,x.jsxs)(a,{variant:`caption`,tone:`muted`,children:[`Picked: `,s]}),(0,x.jsx)(g,{value:r,onChangeText:i,onSend:()=>i(``),placeholder:`What do you want to work on?`,add:u,voice:{transcribe:async()=>`spoken words`}})]})}var b,x,S,C,w,T,E,D,O,k,A;function j(){return(j=e((()=>{b=t(r()),s(),f(),d(),l(),h(),i(),x=c(),{expect:S,userEvent:C,waitFor:w,within:T}=__STORYBOOK_MODULE_TEST__,E={title:`AddMenu`,tags:[`use/conversation/chat`,`use/files/sharing`,`project/studio`],component:m,excludeStories:[`Bench`],parameters:{docs:{description:{component:"The chat's add menu, in **two versions**: the app's builder picks one. **`AddMenu`**, the familiar one: a small menu over the button, one row per thing with its icon, its name and a line that explains it. **`AddStack`**, the fan-out: the things fan up out of the button like a Dock stack, a grid where there is room and a straight list on a small screen or when something sits above. Pearkit Studio uses the stack. **Asked for \"the add menu\" without being told which, an agent asks which one.** Both take the same `items`: `standardAddItems({ files, media, voice, video, gif })` gives the standard things in the standard words; a source connected from a space (someone's GIF collection) is one more item with `kind: 'space'`. The button's icon is a prop. In a chat, pass either as the `Composer`'s `add`: it sits inside the field at its right end, the mic right of the field, then Send. A letter picks an item while it is open; Escape closes it."}}}},D={render:()=>(0,x.jsx)(y,{which:`menu`})},O={name:`Both, side by side`,render:()=>(0,x.jsxs)(o,{style:{flexDirection:`row`,flexWrap:`wrap`,gap:32},children:[(0,x.jsx)(y,{which:`menu`}),(0,x.jsx)(y,{which:`stack`})]})},k={name:`AddMenu: the familiar one`,render:()=>(0,x.jsx)(y,{which:`menu`}),play:async({canvasElement:e})=>{let t=T(e),n=T(e.ownerDocument.body);await C.click(t.getByRole(`button`,{name:`Add (menu)`})),await w(()=>S(n.getByRole(`menuitem`,{name:`Record a voice memo`})).toBeTruthy()),await S(n.getByText(`Talk, and it is written down`)).toBeTruthy(),await C.keyboard(`g`),await w(()=>S(t.getByText(`Picked: GIF`)).toBeTruthy()),await C.click(t.getByRole(`button`,{name:`Add (menu)`})),await w(()=>S(n.getByRole(`menuitem`,{name:`Add files`})).toBeTruthy()),await C.keyboard(`{Escape}`),await w(()=>S(n.queryByRole(`menuitem`,{name:`Add files`})).toBeNull())}},y.__docgenInfo={description:``,methods:[],displayName:`Bench`,props:{which:{required:!0,tsType:{name:`union`,raw:`'menu' | 'stack'`,elements:[{name:`literal`,value:`'menu'`},{name:`literal`,value:`'stack'`}]},description:``},width:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`460`,computed:!1}},height:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`400`,computed:!1}}}},A=[`Bench`,`Playground`,`SideBySide`,`Familiar`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () => <Bench which="menu" />
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: 'Both, side by side',
  render: () => <View style={{
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 32
  }}>
      <Bench which="menu" />
      <Bench which="stack" />
    </View>
}`,...O.parameters?.docs?.source},description:{story:`The two, side by side: the same things, two ways of offering them.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'AddMenu: the familiar one',
  render: () => <Bench which="menu" />,
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(c.getByRole('button', {
      name: 'Add (menu)'
    }));
    await waitFor(() => expect(body.getByRole('menuitem', {
      name: 'Record a voice memo'
    })).toBeTruthy());
    await expect(body.getByText('Talk, and it is written down')).toBeTruthy();
    await userEvent.keyboard('g');
    await waitFor(() => expect(c.getByText('Picked: GIF')).toBeTruthy());
    await userEvent.click(c.getByRole('button', {
      name: 'Add (menu)'
    }));
    await waitFor(() => expect(body.getByRole('menuitem', {
      name: 'Add files'
    })).toBeTruthy());
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(body.queryByRole('menuitem', {
      name: 'Add files'
    })).toBeNull());
  }
}`,...k.parameters?.docs?.source}}}})))()}export{y as n,j as r,_ as t};