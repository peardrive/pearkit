import{n as e,o as t}from"./rolldown-runtime-BCiCTKAo.js";import{t as n}from"./react-BWPDF9mI.js";import{n as r,t as i}from"./Text-CSywXeLc.js";import{n as a,r as o,t as s}from"./Icon-6kw3g3fC.js";import{A as c,C as l,D as u,E as d,I as f,O as p,S as m,T as h,V as g,_t as _,ht as v,j as y,k as b,w as x}from"./iframe-Be1HpQn5.js";function S({on:e}){let t=l();return e?(0,T.jsx)(v,{pointerEvents:`none`,style:{position:`absolute`,inset:0,zIndex:2,borderRadius:`inherit`,boxShadow:c(p(t))}}):null}function C(){return(0,w.useEffect)(()=>{if(_.OS!==`web`||E||typeof document>`u`)return;E=!0;let e=document.createElement(`style`);e.dataset.pearkit=`focus-light`,e.textContent=h,document.head.appendChild(e)},[]),null}var w,T,E;function D(){return(D=e((()=>{w=t(n()),f(),m(),u(),T=x(),E=!1,S.__docgenInfo={description:`The lit top edge of a chosen thing, laid over its picture (a picture covers an inset shadow drawn on the view
itself). Put it inside the lit view, as its first child; it follows the view's rounded corners.`,methods:[],displayName:`LitEdge`,props:{on:{required:!0,tsType:{name:`boolean`},description:``}}}})))()}function O({label:e,hue:t}){let n=l(),[r,a]=(0,k.useState)(!1),[o,s]=(0,k.useState)(!1);return(0,A.jsx)(g,{accessibilityRole:`button`,accessibilityLabel:e,onFocus:()=>a(!0),onBlur:()=>a(!1),onHoverIn:()=>s(!0),onHoverOut:()=>s(!1),dataSet:{lightOwn:`1`},style:[y(r),{outlineStyle:`none`}],children:(0,A.jsxs)(v,{style:[{width:120,height:170,borderRadius:12,backgroundColor:`hsl(${t} 45% 35%)`},b(n,{on:r,hover:o})],children:[(0,A.jsx)(S,{on:r}),(0,A.jsx)(i,{variant:`label`,weight:`bold`,style:{color:`#fff`,position:`absolute`,left:10,bottom:10},children:e})]})})}var k,A,j,M,N,P,F;function I(){return(I=e((()=>{k=t(n()),f(),D(),o(),r(),u(),m(),A=x(),j={title:`Foundations/Light`,tags:[`use/look`],parameters:{docs:{description:{component:"How the chosen thing shows itself, in every app: no outline, light that starts where a line would be and fades out behind its neighbours, a small lift and a lit top edge. `lit(theme, { on, hover })` for anything an app draws, `litLayer` on each thing in a row, `<LitEdge on>` over a picture, and `<FocusLight />` once for every focusable kit piece. The numbers are `defaultLight`; a theme changes them with `createTheme(base, { light: { … } })`."}}}},M={render:()=>(0,A.jsxs)(v,{style:{flexDirection:`row`,gap:14,padding:48},children:[(0,A.jsx)(C,{}),[`Drama`,`Family`,`Comedy`,`Thriller`].map((e,t)=>(0,A.jsx)(O,{label:e,hue:20+t*70},e))]})},N={render:()=>(0,A.jsx)(v,{style:{padding:24,gap:4},children:Object.entries(d).map(([e,t])=>(0,A.jsxs)(i,{variant:`body`,tone:`foreground`,children:[e,`: `,String(t)]},e))})},P={render:()=>(0,A.jsx)(v,{style:{padding:24,gap:18},children:[{label:`Flat`,look:{}},{label:`Emboss`,look:{solid:!0,emboss:!0}},{label:`Emboss + sheen`,look:{solid:!0,emboss:!0,sheen:!0}}].map(({label:e,look:t})=>(0,A.jsx)(a,{...t,children:(0,A.jsxs)(v,{style:{flexDirection:`row`,alignItems:`center`,gap:16},children:[(0,A.jsx)(i,{variant:`label`,tone:`muted`,style:{width:120},children:e}),[`home`,`play`,`settings`,`folder`,`player-skip-back`,`player-captions`,`chevron-right`].map(e=>(0,A.jsx)(s,{name:e,size:40,tone:`primary`},e))]})},e))})},F=[`Cards`,`Numbers`,`IconFinish`],M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: () => <View style={{
    flexDirection: 'row',
    gap: 14,
    padding: 48
  }}>
      <FocusLight />
      {['Drama', 'Family', 'Comedy', 'Thriller'].map((g, i) => <Card key={g} label={g} hue={20 + i * 70} />)}
    </View>
}`,...M.parameters?.docs?.source},description:{story:`Tab through the cards: the chosen one is lit, its light behind the cards beside it.`,...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: () => <View style={{
    padding: 24,
    gap: 4
  }}>
      {Object.entries(defaultLight).map(([k, v]) => <Text key={k} variant="body" tone="foreground">
          {k}: {String(v)}
        </Text>)}
    </View>
}`,...N.parameters?.docs?.source},description:{story:`The numbers every light is drawn from.`,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: () => <View style={{
    padding: 24,
    gap: 18
  }}>
      {[{
      label: 'Flat',
      look: {}
    }, {
      label: 'Emboss',
      look: {
        solid: true,
        emboss: true
      }
    }, {
      label: 'Emboss + sheen',
      look: {
        solid: true,
        emboss: true,
        sheen: true
      }
    }].map(({
      label,
      look
    }) => <IconLook key={label} {...look}>
          <View style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16
      }}>
            <Text variant="label" tone="muted" style={{
          width: 120
        }}>
              {label}
            </Text>
            {(['home', 'play', 'settings', 'folder', 'player-skip-back', 'player-captions', 'chevron-right'] as const).map(n => <Icon key={n} name={n} size={40} tone="primary" />)}
          </View>
        </IconLook>)}
    </View>
}`,...P.parameters?.docs?.source},description:{story:`The icons' finishes: flat, embossed, embossed with the sheen.`,...P.parameters?.docs?.description}}}})))()}I();export{M as Cards,P as IconFinish,N as Numbers,F as __namedExportsOrder,j as default};