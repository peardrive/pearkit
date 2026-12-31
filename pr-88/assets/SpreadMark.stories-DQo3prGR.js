import{n as e,o as t}from"./rolldown-runtime-BCiCTKAo.js";import{t as n}from"./react-BWPDF9mI.js";import{n as r,t as i}from"./Text-CNM5kISF.js";import{r as a,t as o}from"./Icon-C6oXbV-_.js";import{C as s,I as c,Ot as l,P as u,R as d,S as f,V as p,ht as m,kt as h,tt as g,w as _}from"./iframe-wbNK7tMe.js";import{d as v,n as y,s as b,t as x}from"./module-DUKZGs4u.js";import{n as S,t as C}from"./AppModal-D71Hc0VP.js";import{n as w,t as T}from"./StatusDot-DSzFSxMl.js";import{n as E,t as D}from"./HostMark-DwpwMk3l.js";import{n as O,r as k,t as A}from"./menuLogic-BzEeSfky.js";import{d as j,l as M}from"./fileViewLogic-BR05IYm8.js";function N(e){if(!e)return{kind:`none`};let t=e.holders.filter(e=>!e.me).length,n=(e.sending??[]).filter(e=>e.fraction<1);return t>0?{kind:`held`,count:t,sending:n.length>0}:n.length?{kind:`sending`,fraction:Math.max(...n.map(e=>e.fraction)),count:0}:{kind:`none`}}function P(e){if(!e)return[];let t=e=>(e.host?0:2)+(e.online||e.me?0:1),n=[...e.holders].sort((e,n)=>t(e)-t(n)||e.name.localeCompare(n.name)).map(e=>({key8:e.key8,name:e.name,me:!!e.me,online:!!(e.online||e.me),host:!!e.host,pct:null})),r=new Set(n.map(e=>e.key8)),i=(e.sending??[]).filter(e=>!r.has(e.key8)).sort((e,t)=>t.fraction-e.fraction).map(e=>({key8:e.key8,name:e.name,me:!1,online:e.online??!0,host:!!e.host,pct:Math.min(99,Math.floor(e.fraction*100))}));return[...n,...i]}function F(e){let t=(e?.holders??[]).filter(e=>!e.me).length;return t?`On ${t} other device${t===1?``:`s`}`:`Not on another device yet`}function I(e){return e.pct===null?`Hosting`:`Receiving, ${e.pct}%`}function L({spread:e,onPressDevice:t,meLabel:n=`this device`,style:r}){let a=P(e);return(0,R.jsxs)(m,{style:[{minWidth:220},r],accessibilityRole:`list`,children:[(0,R.jsx)(i,{variant:`caption`,tone:`muted`,className:`px-3 pt-2 pb-1`,children:F(e)}),a.map(e=>{let r=(0,R.jsxs)(m,{className:`flex-row items-center gap-2 px-3 py-2`,children:[(0,R.jsx)(T,{tone:e.online?`success`:`neutral`,size:8,glow:e.online}),(0,R.jsxs)(i,{variant:`body-sm`,truncate:!0,className:`shrink`,children:[e.name,e.me?(0,R.jsx)(i,{variant:`body-sm`,tone:`muted`,children:` (${n})`}):null]}),e.host?(0,R.jsx)(D,{state:e.online?`online`:`offline`,size:14}):null,(0,R.jsx)(m,{style:{flex:1,minWidth:12}}),(0,R.jsx)(i,{variant:`caption`,tone:`muted`,style:{fontVariant:[`tabular-nums`]},children:I(e)})]}),a=`${e.name}${e.me?`, ${n}`:``}, ${e.host?`announced host, `:``}${e.online?`online`:`offline`}, ${I(e)}`;return t?(0,R.jsx)(p,{onPress:()=>t(e),accessibilityRole:`button`,accessibilityLabel:a,children:r},e.key8):(0,R.jsx)(m,{accessible:!0,accessibilityLabel:a,children:r},e.key8)})]})}var R;function z(){return(z=e((()=>{n(),c(),w(),r(),E(),R=_(),L.__docgenInfo={description:``,methods:[],displayName:`SpreadList`,props:{spread:{required:!0,tsType:{name:`union`,raw:`Spread | null | undefined`,elements:[{name:`Spread`},{name:`null`},{name:`undefined`}]},description:``},onPressDevice:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(row: SpreadRow) => void`,signature:{arguments:[{type:{name:`SpreadRow`},name:`row`}],return:{name:`void`}}},description:``},meLabel:{required:!1,tsType:{name:`string`},description:`Words for this device's own line. Default "this device".`,defaultValue:{value:`'this device'`,computed:!1}},style:{required:!1,tsType:{name:`StyleProp`,elements:[{name:`ViewStyle`}],raw:`StyleProp<ViewStyle>`},description:``}}}})))()}function B({spread:e,size:t=18,onPress:n,busy:r=`#fbbf24`,good:i=`#fff`,color:a=`#fff`,holdPlace:c,list:l=!0,style:u}){let f=N(e),[_,x]=(0,V.useState)(void 0),S=s(),w=(0,V.useMemo)(()=>(0,H.vars)(h(S)),[S]),T=d();if(f.kind===`none`&&!c)return null;let E=t/2,D=Math.max(1.4,t*.1),A=E-D/2,M=f.kind===`sending`?`Sending, ${Math.round(f.fraction*100)}%`:f.kind===`held`?`On ${f.count} other device${f.count===1?``:`s`}`:`Not on another device yet`,F=f.kind===`held`?(0,U.jsxs)(m,{style:{flexDirection:`row`,alignItems:`center`,gap:2},children:[(0,U.jsx)(o,{name:`check-solid`,size:t,color:i,emboss:!0}),(0,U.jsx)(o,{name:`people`,solid:!0,size:Math.round(t*.9),color:i,emboss:!0}),(0,U.jsx)(g,{style:{color:a,fontSize:Math.round(t*.72),fontWeight:`700`,fontVariant:[`tabular-nums`]},children:f.count})]}):(0,U.jsxs)(v,{width:t,height:t,viewBox:`0 0 ${t} ${t}`,children:[(0,U.jsx)(y,{cx:E,cy:E,r:A,stroke:f.kind===`sending`?r:a,strokeOpacity:f.kind===`sending`?1:.35,strokeWidth:D,fill:`none`}),f.kind===`sending`?(0,U.jsx)(b,{d:j(f.fraction,A-D*1.2,E,E),fill:r}):null]}),I=n||(l?e=>{let t=e?.nativeEvent;x(t&&typeof t.pageX==`number`?{x:t.pageX,y:t.pageY}:null)}:void 0);if(!I)return(0,U.jsx)(m,{style:u,accessible:!0,accessibilityLabel:M,children:F});let R=(0,U.jsx)(p,{onPress:I,hitSlop:10,style:u,accessibilityRole:`button`,accessibilityLabel:`${M}. Show the devices`,children:F});return(0,U.jsxs)(U.Fragment,{children:[R,_===void 0?null:(0,U.jsx)(C,{visible:!0,transparent:!0,animationType:`none`,statusBarTranslucent:!0,onRequestClose:()=>x(void 0),children:(0,U.jsxs)(m,{style:[{flex:1},w],children:[(0,U.jsx)(p,{accessibilityRole:`button`,accessibilityLabel:`Close`,style:{position:`absolute`,top:0,left:0,right:0,bottom:0},onPress:()=>x(void 0)}),(()=>{let t=Math.min(300,T.width-16),n=40+P(e).length*36,r=_?k(_,_.x>T.width/2?`right`:`left`,t,n,T):O(t,n,T);return(0,U.jsx)(m,{className:`absolute rounded-lg border border-overlay/10 bg-pane`,style:{width:t,left:r.left,top:r.top,paddingBottom:4,boxShadow:`0px 10px 30px 0px rgba(0,0,0,0.45)`},children:(0,U.jsx)(L,{spread:e})})})()]})})]})}var V,H,U;function W(){return(W=e((()=>{V=t(n()),H=u(),c(),x(),a(),S(),M(),A(),f(),l(),z(),U=_(),B.__docgenInfo={description:``,methods:[],displayName:`SpreadMark`,props:{spread:{required:!0,tsType:{name:`union`,raw:`Spread | null | undefined`,elements:[{name:`Spread`},{name:`null`},{name:`undefined`}]},description:``},size:{required:!1,tsType:{name:`number`},description:`The side of the pie or the tick. Default 18.`,defaultValue:{value:`18`,computed:!1}},onPress:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},busy:{required:!1,tsType:{name:`string`},description:`The pie while it goes out.`,defaultValue:{value:`'#fbbf24'`,computed:!1}},good:{required:!1,tsType:{name:`string`},description:`The tick and the person. White by default: done, not shouting.`,defaultValue:{value:`'#fff'`,computed:!1}},color:{required:!1,tsType:{name:`string`},description:`The number, and the pie's ring.`,defaultValue:{value:`'#fff'`,computed:!1}},holdPlace:{required:!1,tsType:{name:`boolean`},description:`Also show a faint empty ring while nothing is known, so the place does not jump.`},list:{required:!1,tsType:{name:`boolean`},description:"A press opens `SpreadList` where the finger is (the default). Give `onPress` to do something else instead.",defaultValue:{value:`true`,computed:!1}},style:{required:!1,tsType:{name:`StyleProp`,elements:[{name:`ViewStyle`}],raw:`StyleProp<ViewStyle>`},description:``}}}})))()}var G,K,q,J,Y,X;function Z(){return(Z=e((()=>{n(),c(),W(),z(),G=_(),K={title:`SpreadMark`,tags:[`use/files/transfer`,`use/feedback/status`,`project/peardrive`],component:B,parameters:{layout:`centered`}},q={key8:`aaaaaaaa`,name:`iPhone`,me:!0},J={render:()=>(0,G.jsxs)(m,{style:{flexDirection:`row`,gap:24,alignItems:`center`,padding:24,backgroundColor:`#111`},children:[(0,G.jsx)(B,{spread:{holders:[q]},holdPlace:!0}),(0,G.jsx)(B,{spread:{holders:[q],sending:[{key8:`b`,name:`Linux`,fraction:.35}]}}),(0,G.jsx)(B,{spread:{holders:[q,{key8:`b`,name:`Linux`}]}}),(0,G.jsx)(B,{spread:{holders:[q,{key8:`b`,name:`Linux`},{key8:`c`,name:`Mac`},{key8:`d`,name:`Jeff`}]}})]})},Y={render:()=>(0,G.jsx)(m,{style:{padding:24,backgroundColor:`#111`,width:340},children:(0,G.jsx)(L,{spread:{holders:[{key8:`p`,name:`localhost`,online:!1},{key8:`j`,name:`Jeff's MacBook`,online:!0},{key8:`z`,name:`Zorin`,online:!0,host:!0},{key8:`f`,name:`Fedora`,online:!0,host:!0},{key8:`m`,name:`MacBook Pro`,me:!0}],sending:[{key8:`w`,name:`Mac mini`,fraction:.42}]}})})},X=[`States`,`DeviceList`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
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
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: () => <View style={{
    padding: 24,
    backgroundColor: '#111',
    width: 340
  }}>
      <SpreadList spread={{
      holders: [{
        key8: 'p',
        name: 'localhost',
        online: false
      }, {
        key8: 'j',
        name: "Jeff's MacBook",
        online: true
      }, {
        key8: 'z',
        name: 'Zorin',
        online: true,
        host: true
      }, {
        key8: 'f',
        name: 'Fedora',
        online: true,
        host: true
      }, {
        key8: 'm',
        name: 'MacBook Pro',
        me: true
      }],
      sending: [{
        key8: 'w',
        name: 'Mac mini',
        fraction: 0.42
      }]
    }} />
    </View>
}`,...Y.parameters?.docs?.source},description:{story:"The list a press opens (`SpreadList`): announced hosts first with their crown, the phone that only has it last.",...Y.parameters?.docs?.description}}}})))()}Z();export{Y as DeviceList,J as States,X as __namedExportsOrder,K as default};