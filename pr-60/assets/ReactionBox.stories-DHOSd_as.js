import{n as e,o as t}from"./rolldown-runtime-BCiCTKAo.js";import{t as n}from"./react-BWPDF9mI.js";import{ct as r,k as i,w as a}from"./iframe-BNefXSPZ.js";import{n as o,t as s}from"./Button-UG4XVoWJ.js";import{n as c,t as l}from"./ReactionBox-B3YjFsoT.js";var u,d,f,p,m,h;function g(){return(g=e((()=>{u=t(n()),i(),o(),c(),d=a(),{fn:f}=__STORYBOOK_MODULE_TEST__,p={title:`EmojiReactions/ReactionBox`,tags:[`use/conversation/reactions`],component:l,parameters:{docs:{description:{component:`The box alone: a pill of the person's 6 to 8 emoji (their most recent or most used, then the standard set) and **more** at its right end. It sits above its anchor, below when there is no room, inside the window. A pick closes it and sends the emoji (the heart as '+').`}}},args:{open:!0,recent:[`🎉`,`👀`],count:8,onPick:f(),onMore:f(),onClose:f()},argTypes:{count:{control:{type:`range`,min:6,max:8,step:1}}}},m={render:function(e){let[t,n]=(0,u.useState)(e.open);return(0,d.jsxs)(r,{style:{paddingTop:120},children:[(0,d.jsx)(s,{label:t?`Close`:`Open`,onPress:()=>n(e=>!e)}),(0,d.jsx)(l,{...e,open:t,anchor:{x:40,y:120,width:80,height:32},onClose:()=>{e.onClose(),n(!1)}})]})}},h=[`Playground`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const [open, setOpen] = useState(args.open);
    return <View style={{
      paddingTop: 120
    }}>
        <Button label={open ? 'Close' : 'Open'} onPress={() => setOpen(o => !o)} />
        <ReactionBox {...args} open={open} anchor={{
        x: 40,
        y: 120,
        width: 80,
        height: 32
      }} onClose={() => {
        args.onClose();
        setOpen(false);
      }} />
      </View>;
  }
}`,...m.parameters?.docs?.source}}}})))()}g();export{m as Playground,h as __namedExportsOrder,p as default};