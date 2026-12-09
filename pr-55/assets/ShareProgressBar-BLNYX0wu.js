import{n as e,o as t}from"./rolldown-runtime-BCiCTKAo.js";import{t as n}from"./react-BWPDF9mI.js";import{ct as r,k as i,w as a,yt as o}from"./iframe-B7eB8WQ1.js";import{a as s,d as c,l,r as u,t as d,u as f}from"./module-M43x2vpo.js";import{a as p,o as m,r as h,t as g}from"./shareState-QHm8DpNI.js";function _({value:e,look:t=`moving`,height:n=4,colors:i=g,style:a,accessibilityLabel:d}){let h=`pk-share-bar-${(0,v.useId)().replace(/[^a-zA-Z0-9_-]/g,``)}`,_=m(e),[x,S]=p(t,i),C=n/2;return(0,y.jsx)(r,{accessibilityRole:`progressbar`,accessibilityLabel:d,accessibilityValue:{min:0,max:100,now:Math.round(_*100)},style:[b.track,{height:n,borderRadius:C,backgroundColor:i.track},a],children:_>0?(0,y.jsx)(r,{style:[b.fill,{width:`${_*100}%`,borderRadius:C}],children:(0,y.jsxs)(c,{width:`100%`,height:`100%`,preserveAspectRatio:`none`,style:o.absoluteFill,children:[(0,y.jsx)(u,{children:(0,y.jsxs)(s,{id:h,x1:`0`,y1:`0`,x2:`1`,y2:`0`,children:[(0,y.jsx)(f,{offset:0,stopColor:x,stopOpacity:1}),(0,y.jsx)(f,{offset:1,stopColor:S,stopOpacity:1})]})}),(0,y.jsx)(l,{x:`0`,y:`0`,width:`100%`,height:`100%`,rx:C,ry:C,fill:`url(#${h})`})]})}):null})}var v,y,b;function x(){return(x=e((()=>{v=t(n()),i(),d(),h(),y=a(),b=o.create({track:{width:`100%`,overflow:`hidden`},fill:{height:`100%`,overflow:`hidden`}}),_.__docgenInfo={description:``,methods:[],displayName:`ShareProgressBar`,props:{value:{required:!0,tsType:{name:`number`},description:`0 to 1.`},look:{required:!1,tsType:{name:`union`,raw:`'moving' | 'holding' | 'stopped'`,elements:[{name:`literal`,value:`'moving'`},{name:`literal`,value:`'holding'`},{name:`literal`,value:`'stopped'`}]},description:``,defaultValue:{value:`'moving'`,computed:!1}},height:{required:!1,tsType:{name:`number`},description:`Thickness in points.`,defaultValue:{value:`4`,computed:!1}},colors:{required:!1,tsType:{name:`signature`,type:`object`,raw:`{
  /** The empty part. */
  track: string;
  /** The gradient of a bar that is moving, left to right. */
  from: string;
  to: string;
  /** A bar that is waiting. */
  holding: string;
  /** A bar the person paused. */
  stopped: string;
}`,signature:{properties:[{key:`track`,value:{name:`string`,required:!0},description:`The empty part.`},{key:`from`,value:{name:`string`,required:!0},description:`The gradient of a bar that is moving, left to right.`},{key:`to`,value:{name:`string`,required:!0}},{key:`holding`,value:{name:`string`,required:!0},description:`A bar that is waiting.`},{key:`stopped`,value:{name:`string`,required:!0},description:`A bar the person paused.`}]}},description:``,defaultValue:{value:`{
  track: 'rgba(255,255,255,0.08)',
  from: '#fbbf24',
  to: '#a6ce39',
  holding: 'rgba(251,191,36,0.55)',
  stopped: 'rgba(255,255,255,0.34)',
}`,computed:!1}},style:{required:!1,tsType:{name:`StyleProp`,elements:[{name:`ViewStyle`}],raw:`StyleProp<ViewStyle>`},description:``},accessibilityLabel:{required:!1,tsType:{name:`string`},description:``}}}})))()}export{x as n,_ as t};