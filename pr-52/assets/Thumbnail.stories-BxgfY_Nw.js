import{n as e}from"./rolldown-runtime-BCiCTKAo.js";import{n as t,t as n}from"./Text-BsvkzjlA.js";import{ct as r,k as i,w as a}from"./iframe-DUtjIHao.js";import{n as o,o as s,t as c}from"./Thumbnail-Clb4Q4mC.js";import{i as l,n as u,t as d}from"./helpers-CTWigsHO.js";import{n as f,t as p}from"./shares-VQWspGVD.js";var m,h,g,_,v;function y(){return(y=e((()=>{i(),o(),f(),l(),t(),m=a(),h={title:`Thumbnail`,tags:[`use/files/browsing`,`use/media/viewing`],component:c,parameters:{docs:{description:{component:"File preview tile. Shows an image when you have one, otherwise a tinted icon for the file kind (`fileKindMeta`). Corner radius scales with size unless set."}}},argTypes:{kind:{control:`select`,options:Object.keys(s)},size:{control:{type:`range`,min:24,max:120,step:2}}},args:{kind:`folder`,size:40}},g={},_={render:()=>(0,m.jsxs)(d,{children:[(0,m.jsx)(u,{title:`Fallbacks`,children:Object.keys(s).map(e=>(0,m.jsxs)(r,{className:`items-center gap-1.5`,children:[(0,m.jsx)(c,{kind:e}),(0,m.jsx)(n,{variant:`micro`,children:e})]},e))}),(0,m.jsxs)(u,{title:`Images`,children:[(0,m.jsx)(c,{source:p.videoDusk,kind:`video`}),(0,m.jsx)(c,{source:p.photoHarbor,kind:`image`}),(0,m.jsx)(c,{source:p.albumEmber,kind:`audio`}),(0,m.jsx)(c,{source:p.videoDusk,size:68,radius:16,bordered:!0})]})]})},v=[`Playground`,`Kinds`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => <Column>
      <Showcase title="Fallbacks">
        {(Object.keys(fileKindMeta) as FileKind[]).map(k => <View key={k} className="items-center gap-1.5">
            <Thumbnail kind={k} />
            <Text variant="micro">{k}</Text>
          </View>)}
      </Showcase>
      <Showcase title="Images">
        <Thumbnail source={images.videoDusk} kind="video" />
        <Thumbnail source={images.photoHarbor} kind="image" />
        <Thumbnail source={images.albumEmber} kind="audio" />
        <Thumbnail source={images.videoDusk} size={68} radius={16} bordered />
      </Showcase>
    </Column>
}`,..._.parameters?.docs?.source}}}})))()}y();export{_ as Kinds,g as Playground,v as __namedExportsOrder,h as default};