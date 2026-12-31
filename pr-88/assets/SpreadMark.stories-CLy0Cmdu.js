import{n as e,o as t}from"./rolldown-runtime-BCiCTKAo.js";import{t as n}from"./react-BWPDF9mI.js";import{n as r,t as i}from"./Text-sZYb6-5h.js";import{r as a,t as o}from"./Icon-D9LUc5nX.js";import{C as s,I as c,Ot as l,P as u,R as d,S as f,U as p,V as m,ht as h,kt as g,tt as _,w as v}from"./iframe-C0mSQG_U.js";import{d as y,n as b,s as x,t as S}from"./module-DQBVOhM9.js";import{n as C,t as w}from"./StatusDot-xPg_yZXF.js";import{n as T,t as E}from"./HostMark-6UkeMSvn.js";import{n as D,r as O,t as k}from"./menuLogic-BzEeSfky.js";import{d as A,l as j}from"./fileViewLogic-BR05IYm8.js";function M(e){if(!e)return{kind:`none`};let t=e.holders.filter(e=>!e.me).length,n=(e.sending??[]).filter(e=>e.fraction<1);return t>0?{kind:`held`,count:t,sending:n.length>0}:n.length?{kind:`sending`,fraction:Math.max(...n.map(e=>e.fraction)),count:0}:{kind:`none`}}function N(e){if(!e)return[];let t=e=>(e.host?0:2)+(e.online||e.me?0:1),n=[...e.holders].sort((e,n)=>t(e)-t(n)||e.name.localeCompare(n.name)).map(e=>({key8:e.key8,name:e.name,me:!!e.me,online:!!(e.online||e.me),host:!!e.host,pct:null})),r=new Set(n.map(e=>e.key8)),i=(e.sending??[]).filter(e=>!r.has(e.key8)).sort((e,t)=>t.fraction-e.fraction).map(e=>({key8:e.key8,name:e.name,me:!1,online:e.online??!0,host:!!e.host,pct:Math.min(99,Math.floor(e.fraction*100))}));return[...n,...i]}function P(e){let t=(e?.holders??[]).filter(e=>!e.me).length;return t?`On ${t} other device${t===1?``:`s`}`:`Not on another device yet`}function F(e){return e.pct===null?`Hosting`:`Receiving, ${e.pct}%`}function I({spread:e,onPressDevice:t,meLabel:n=`this device`,style:r}){let a=N(e);return(0,L.jsxs)(h,{style:[{minWidth:220},r],accessibilityRole:`list`,children:[(0,L.jsx)(i,{variant:`caption`,tone:`muted`,className:`px-3 pt-2 pb-1`,children:P(e)}),a.map(e=>{let r=(0,L.jsxs)(h,{className:`flex-row items-center gap-2 px-3 py-2`,children:[(0,L.jsx)(w,{tone:e.online?`success`:`neutral`,size:8,glow:e.online}),(0,L.jsxs)(i,{variant:`body-sm`,truncate:!0,className:`shrink`,children:[e.name,e.me?(0,L.jsx)(i,{variant:`body-sm`,tone:`muted`,children:` (${n})`}):null]}),e.host?(0,L.jsx)(E,{state:e.online?`online`:`offline`,size:14}):null,(0,L.jsx)(h,{style:{flex:1,minWidth:12}}),(0,L.jsx)(i,{variant:`caption`,tone:`muted`,style:{fontVariant:[`tabular-nums`]},children:F(e)})]}),a=`${e.name}${e.me?`, ${n}`:``}, ${e.host?`announced host, `:``}${e.online?`online`:`offline`}, ${F(e)}`;return t?(0,L.jsx)(m,{onPress:()=>t(e),accessibilityRole:`button`,accessibilityLabel:a,children:r},e.key8):(0,L.jsx)(h,{accessible:!0,accessibilityLabel:a,children:r},e.key8)})]})}var L;function R(){return(R=e((()=>{n(),c(),C(),r(),T(),L=v(),I.__docgenInfo={description:``,methods:[],displayName:`SpreadList`,props:{spread:{required:!0,tsType:{name:`union`,raw:`Spread | null | undefined`,elements:[{name:`Spread`},{name:`null`},{name:`undefined`}]},description:``},onPressDevice:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(row: SpreadRow) => void`,signature:{arguments:[{type:{name:`SpreadRow`},name:`row`}],return:{name:`void`}}},description:``},meLabel:{required:!1,tsType:{name:`string`},description:`Words for this device's own line. Default "this device".`,defaultValue:{value:`'this device'`,computed:!1}},style:{required:!1,tsType:{name:`StyleProp`,elements:[{name:`ViewStyle`}],raw:`StyleProp<ViewStyle>`},description:``}}}})))()}function z({spread:e,size:t=18,onPress:n,busy:r=`#fbbf24`,good:i=`#fff`,color:a=`#fff`,holdPlace:c,list:l=!0,style:u}){let f=M(e),[v,S]=(0,B.useState)(void 0),C=s(),w=(0,B.useMemo)(()=>(0,V.vars)(g(C)),[C]),T=d();if(f.kind===`none`&&!c)return null;let E=t/2,k=Math.max(1.4,t*.1),j=E-k/2,P=f.kind===`sending`?`Sending, ${Math.round(f.fraction*100)}%`:f.kind===`held`?`On ${f.count} other device${f.count===1?``:`s`}`:`Not on another device yet`,F=f.kind===`held`?(0,H.jsxs)(h,{style:{flexDirection:`row`,alignItems:`center`,gap:2},children:[(0,H.jsx)(o,{name:`check-solid`,size:t,color:i,emboss:!0}),(0,H.jsx)(o,{name:`people`,solid:!0,size:Math.round(t*.9),color:i,emboss:!0}),(0,H.jsx)(_,{style:{color:a,fontSize:Math.round(t*.72),fontWeight:`700`,fontVariant:[`tabular-nums`]},children:f.count})]}):(0,H.jsxs)(y,{width:t,height:t,viewBox:`0 0 ${t} ${t}`,children:[(0,H.jsx)(b,{cx:E,cy:E,r:j,stroke:f.kind===`sending`?r:a,strokeOpacity:f.kind===`sending`?1:.35,strokeWidth:k,fill:`none`}),f.kind===`sending`?(0,H.jsx)(x,{d:A(f.fraction,j-k*1.2,E,E),fill:r}):null]}),L=n||(l?e=>{let t=e?.nativeEvent;S(t&&typeof t.pageX==`number`?{x:t.pageX,y:t.pageY}:null)}:void 0);if(!L)return(0,H.jsx)(h,{style:u,accessible:!0,accessibilityLabel:P,children:F});let R=(0,H.jsx)(m,{onPress:L,hitSlop:10,style:u,accessibilityRole:`button`,accessibilityLabel:`${P}. Show the devices`,children:F});return(0,H.jsxs)(H.Fragment,{children:[R,v===void 0?null:(0,H.jsx)(p,{visible:!0,transparent:!0,animationType:`none`,statusBarTranslucent:!0,onRequestClose:()=>S(void 0),children:(0,H.jsxs)(h,{style:[{flex:1},w],children:[(0,H.jsx)(m,{accessibilityRole:`button`,accessibilityLabel:`Close`,style:{position:`absolute`,top:0,left:0,right:0,bottom:0},onPress:()=>S(void 0)}),(()=>{let t=Math.min(300,T.width-16),n=40+N(e).length*36,r=v?O(v,v.x>T.width/2?`right`:`left`,t,n,T):D(t,n,T);return(0,H.jsx)(h,{className:`absolute rounded-lg border border-overlay/10 bg-pane`,style:{width:t,left:r.left,top:r.top,paddingBottom:4,boxShadow:`0px 10px 30px 0px rgba(0,0,0,0.45)`},children:(0,H.jsx)(I,{spread:e})})})()]})})]})}var B,V,H;function U(){return(U=e((()=>{B=t(n()),V=u(),c(),S(),a(),j(),k(),f(),l(),R(),H=v(),z.__docgenInfo={description:``,methods:[],displayName:`SpreadMark`,props:{spread:{required:!0,tsType:{name:`union`,raw:`Spread | null | undefined`,elements:[{name:`Spread`},{name:`null`},{name:`undefined`}]},description:``},size:{required:!1,tsType:{name:`number`},description:`The side of the pie or the tick. Default 18.`,defaultValue:{value:`18`,computed:!1}},onPress:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},busy:{required:!1,tsType:{name:`string`},description:`The pie while it goes out.`,defaultValue:{value:`'#fbbf24'`,computed:!1}},good:{required:!1,tsType:{name:`string`},description:`The tick and the person. White by default: done, not shouting.`,defaultValue:{value:`'#fff'`,computed:!1}},color:{required:!1,tsType:{name:`string`},description:`The number, and the pie's ring.`,defaultValue:{value:`'#fff'`,computed:!1}},holdPlace:{required:!1,tsType:{name:`boolean`},description:`Also show a faint empty ring while nothing is known, so the place does not jump.`},list:{required:!1,tsType:{name:`boolean`},description:"A press opens `SpreadList` where the finger is (the default). Give `onPress` to do something else instead.",defaultValue:{value:`true`,computed:!1}},style:{required:!1,tsType:{name:`StyleProp`,elements:[{name:`ViewStyle`}],raw:`StyleProp<ViewStyle>`},description:``}}}})))()}var W,G,K,q,J,Y;function X(){return(X=e((()=>{n(),c(),U(),R(),W=v(),G={title:`SpreadMark`,tags:[`use/files/transfer`,`use/feedback/status`,`project/peardrive`],component:z,parameters:{layout:`centered`}},K={key8:`aaaaaaaa`,name:`iPhone`,me:!0},q={render:()=>(0,W.jsxs)(h,{style:{flexDirection:`row`,gap:24,alignItems:`center`,padding:24,backgroundColor:`#111`},children:[(0,W.jsx)(z,{spread:{holders:[K]},holdPlace:!0}),(0,W.jsx)(z,{spread:{holders:[K],sending:[{key8:`b`,name:`Linux`,fraction:.35}]}}),(0,W.jsx)(z,{spread:{holders:[K,{key8:`b`,name:`Linux`}]}}),(0,W.jsx)(z,{spread:{holders:[K,{key8:`b`,name:`Linux`},{key8:`c`,name:`Mac`},{key8:`d`,name:`Jeff`}]}})]})},J={render:()=>(0,W.jsx)(h,{style:{padding:24,backgroundColor:`#111`,width:340},children:(0,W.jsx)(I,{spread:{holders:[{key8:`p`,name:`localhost`,online:!1},{key8:`j`,name:`Jeff's MacBook`,online:!0},{key8:`z`,name:`Zorin`,online:!0,host:!0},{key8:`f`,name:`Fedora`,online:!0,host:!0},{key8:`m`,name:`MacBook Pro`,me:!0}],sending:[{key8:`w`,name:`Mac mini`,fraction:.42}]}})})},Y=[`States`,`DeviceList`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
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
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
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
}`,...J.parameters?.docs?.source},description:{story:"The list a press opens (`SpreadList`): announced hosts first with their crown, the phone that only has it last.",...J.parameters?.docs?.description}}}})))()}X();export{J as DeviceList,q as States,Y as __namedExportsOrder,G as default};