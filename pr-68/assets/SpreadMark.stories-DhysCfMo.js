import{n as e}from"./rolldown-runtime-BCiCTKAo.js";import{t}from"./react-BWPDF9mI.js";import{r as n,t as r}from"./Icon-DJMIy7ud.js";import{I as i,V as a,ht as o,tt as s,w as c}from"./iframe-CjGrHUxE.js";import{d as l,n as u,s as d,t as f}from"./module-yKEpPwS4.js";import{d as p,l as m}from"./fileViewLogic-BR05IYm8.js";function h(e){if(!e)return{kind:`none`};let t=e.holders.filter(e=>!e.me).length,n=(e.sending??[]).filter(e=>e.fraction<1);return t>0?{kind:`held`,count:t,sending:n.length>0}:n.length?{kind:`sending`,fraction:Math.max(...n.map(e=>e.fraction)),count:0}:{kind:`none`}}function g({spread:e,size:t=18,onPress:n,busy:i=`#fbbf24`,good:c=`#a6ce39`,color:f=`#fff`,holdPlace:m,style:g}){let v=h(e);if(v.kind===`none`&&!m)return null;let y=t/2,b=Math.max(1.4,t*.1),x=y-b/2,S=v.kind===`sending`?`Sending, ${Math.round(v.fraction*100)}%`:v.kind===`held`?`On ${v.count} other device${v.count===1?``:`s`}`:`Not on another device yet`,C=v.kind===`held`?(0,_.jsxs)(o,{style:{flexDirection:`row`,alignItems:`center`,gap:3},children:[(0,_.jsx)(o,{style:{shadowColor:`#000`,shadowOpacity:.45,shadowRadius:1.5,shadowOffset:{width:0,height:1}},children:(0,_.jsx)(r,{name:`check-circle-solid`,size:t,color:c,emboss:!0})}),v.count>1?(0,_.jsx)(s,{style:{color:f,fontSize:Math.round(t*.72),fontWeight:`700`,fontVariant:[`tabular-nums`]},children:v.count}):null]}):(0,_.jsxs)(l,{width:t,height:t,viewBox:`0 0 ${t} ${t}`,children:[(0,_.jsx)(u,{cx:y,cy:y,r:x,stroke:v.kind===`sending`?i:f,strokeOpacity:v.kind===`sending`?1:.35,strokeWidth:b,fill:`none`}),v.kind===`sending`?(0,_.jsx)(d,{d:p(v.fraction,x-b*1.2,y,y),fill:i}):null]});return n?(0,_.jsx)(a,{onPress:n,hitSlop:10,style:g,accessibilityRole:`button`,accessibilityLabel:`${S}. Show the devices`,children:C}):(0,_.jsx)(o,{style:g,accessible:!0,accessibilityLabel:S,children:C})}var _;function v(){return(v=e((()=>{t(),i(),f(),n(),m(),_=c(),g.__docgenInfo={description:``,methods:[],displayName:`SpreadMark`,props:{spread:{required:!0,tsType:{name:`union`,raw:`Spread | null | undefined`,elements:[{name:`Spread`},{name:`null`},{name:`undefined`}]},description:``},size:{required:!1,tsType:{name:`number`},description:`The side of the pie or the tick. Default 18.`,defaultValue:{value:`18`,computed:!1}},onPress:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},busy:{required:!1,tsType:{name:`string`},description:`The pie while it goes out.`,defaultValue:{value:`'#fbbf24'`,computed:!1}},good:{required:!1,tsType:{name:`string`},description:`The tick.`,defaultValue:{value:`'#a6ce39'`,computed:!1}},color:{required:!1,tsType:{name:`string`},description:`The number, and the pie's ring.`,defaultValue:{value:`'#fff'`,computed:!1}},holdPlace:{required:!1,tsType:{name:`boolean`},description:`Also show a faint empty ring while nothing is known, so the place does not jump.`},style:{required:!1,tsType:{name:`StyleProp`,elements:[{name:`ViewStyle`}],raw:`StyleProp<ViewStyle>`},description:``}}}})))()}var y,b,x,S,C;function w(){return(w=e((()=>{t(),i(),v(),y=c(),b={title:`SpreadMark`,tags:[`use/files/transfer`,`use/feedback/status`,`project/peardrive`],component:g,parameters:{layout:`centered`}},x={key8:`aaaaaaaa`,name:`iPhone`,me:!0},S={render:()=>(0,y.jsxs)(o,{style:{flexDirection:`row`,gap:24,alignItems:`center`,padding:24,backgroundColor:`#111`},children:[(0,y.jsx)(g,{spread:{holders:[x]},holdPlace:!0}),(0,y.jsx)(g,{spread:{holders:[x],sending:[{key8:`b`,name:`Linux`,fraction:.35}]}}),(0,y.jsx)(g,{spread:{holders:[x,{key8:`b`,name:`Linux`}]}}),(0,y.jsx)(g,{spread:{holders:[x,{key8:`b`,name:`Linux`},{key8:`c`,name:`Mac`},{key8:`d`,name:`Jeff`}]}})]})},C=[`States`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => <View style={{
    flexDirection: 'row',
    gap: 24,
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#111'
  }}>
      <SpreadMark spread={{
      holders: [me]
    }} holdPlace />
      <SpreadMark spread={{
      holders: [me],
      sending: [{
        key8: 'b',
        name: 'Linux',
        fraction: 0.35
      }]
    }} />
      <SpreadMark spread={{
      holders: [me, {
        key8: 'b',
        name: 'Linux'
      }]
    }} />
      <SpreadMark spread={{
      holders: [me, {
        key8: 'b',
        name: 'Linux'
      }, {
        key8: 'c',
        name: 'Mac'
      }, {
        key8: 'd',
        name: 'Jeff'
      }]
    }} />
    </View>
}`,...S.parameters?.docs?.source}}}})))()}w();export{S as States,C as __namedExportsOrder,b as default};