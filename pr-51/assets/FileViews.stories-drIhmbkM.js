import{n as e,o as t}from"./rolldown-runtime-BCiCTKAo.js";import{t as n}from"./react-BWPDF9mI.js";import{n as r,t as i}from"./Text-BJllXcxr.js";import{i as a,n as o,o as s,t as c}from"./Icon-DUu153qq.js";import{I as l,J as u,K as d,P as f,ct as p,et as ee,ht as m,j as h,k as g,ot as _,w as v}from"./iframe-DV6-TpcE.js";import{n as te,o as ne,t as re,u as y}from"./module-C9SAH3B6.js";import{n as b,t as ie}from"./PlayerIcon-BEJfo3kb.js";import{a as ae,i as x,n as oe,r as se,t as ce}from"./ShareProgressBar-UtPy46ps.js";import{i as le,n as S,t as ue}from"./helpers-DZ2Q0s3M.js";import{n as de,t as fe}from"./video-dusk-BP8JZpOW.js";import{i as pe,n as me,r as he,t as ge}from"./photo-ridge-BJu2UWUk.js";import{n as _e,t as ve}from"./album-ember-CCE21bhd.js";function ye(e){return e?Pe.filter(t=>e.includes(t.value)):Pe}function be(e,t){let n=ye(t);return n[(n.findIndex(t=>t.value===e)+1)%n.length]?.value??e}function xe(e,t,n,{gap:r=6,edge:i=8}={}){let a=e.x+e.width-n,o=Math.max(i,t-n-i);return{top:Math.round(e.y+e.height+r),left:Math.round(Math.min(o,Math.max(i,a)))}}function Se(e){return e.status?e.here?`${e.name}, on this device, ${e.status}`:`${e.name}, ${e.status}`:e.here?`${e.name}, on this device`:e.name}function Ce(e){return e==null||!Number.isFinite(e)?null:Math.round(Math.min(100,Math.max(0,e)))}function we(e,t={}){let n=Te(e);return t.short?n.shortLabel:n.label}function Te(e){return e.done?se({kind:`active`}):se({kind:e.direction===`up`?`sharing`:`downloading`,percent:e.percent})}function Ee(e){return Te(e).tone}function De(e){return e?Te(e).bar:null}function Oe(e){if(!e||e.direction!==`down`||e.done)return null;let t=Ce(e.percent);return t==null?0:t/100}function ke(e,t={}){let n=Math.max(1,Math.floor(t.columns??4)),r=t.gap??10,i=t.edge??12,a=Math.max(0,e-i*2-r*(n-1));return{columns:n,tile:Math.max(1,Math.floor(a/n)),gap:r,edge:i}}function Ae(e){let t=e=>Math.round(e*10)/10,n=t(Math.min(13,Math.max(10,e*.165))),r=t(Math.min(12,Math.max(9,e*.142)));return{name:n,nameLine:Math.ceil(n*1.3),status:r,statusLine:Math.ceil(r*1.3)}}function je(e,t,n,r=n*Fe){if(!e.length||t<=0)return n;let i=t/(e.length*.68);return Math.round(Math.max(r,Math.min(n,i))*10)/10}function Me(e,t,n,r){let i=Math.min(1,Math.max(0,Number.isFinite(e)?e:0));if(i<=0)return``;let a=e=>String(Math.round(e*100)/100);if(i>=1)return`M${a(n-t)} ${a(r)}A${a(t)} ${a(t)} 0 1 1 ${a(n+t)} ${a(r)}A${a(t)} ${a(t)} 0 1 1 ${a(n-t)} ${a(r)}Z`;let o=i*2*Math.PI,s=n+t*Math.sin(o),c=r-t*Math.cos(o);return`M${a(n)} ${a(r)}L${a(n)} ${a(r-t)}A${a(t)} ${a(t)} 0 ${+(i>.5)} 1 ${a(s)} ${a(c)}Z`}function Ne(e){return e.from===`disk`?`disk:${e.folder}`:`${e.network}:${e.key}`}var Pe,Fe;function C(){return(C=e((()=>{x(),Pe=[{value:`list`,label:`List view`,name:`List`,icon:`view-list`},{value:`expanded`,label:`Expanded view`,name:`Expanded`,icon:`view-expanded`},{value:`grid`,label:`Grid view`,name:`Grid`,icon:`view-grid`}],Fe=.8})))()}function w({name:e,size:t=24,color:n=`#fff`}){return(0,Ie.jsx)(c,{name:`file-${e}`,size:t,color:n})}var Ie,Le;function T(){return(T=e((()=>{n(),o(),s(),Ie=v(),Le=a.filter(e=>e.startsWith(`file-`)).map(e=>e.slice(5)),w.__docgenInfo={description:``,methods:[],displayName:`FileViewIcon`,props:{name:{required:!0,tsType:{name:`unknown`},description:``},size:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`24`,computed:!1}},color:{required:!1,tsType:{name:`string`},description:``,defaultValue:{value:`'#fff'`,computed:!1}}}}})))()}function Re({fraction:e,size:t,radius:n=0,color:r=`#fff`}){let i=t/2,a=Math.max(5,t*.29),o=Math.max(1.25,t*.035),s=Me(e,Math.max(1,a-o*1.9),i,i);return(0,E.jsx)(_,{style:[ze.cover,{borderRadius:n}],pointerEvents:`none`,accessibilityRole:`progressbar`,accessibilityLabel:`Downloading`,accessibilityValue:{min:0,max:100,now:Math.round(Math.min(1,Math.max(0,e))*100)},children:(0,E.jsxs)(y,{width:t,height:t,viewBox:`0 0 ${t} ${t}`,children:[(0,E.jsx)(te,{cx:i,cy:i,r:a,stroke:r,strokeWidth:o,fill:`none`,opacity:.95}),s?(0,E.jsx)(ne,{d:s,fill:r,opacity:.95}):null]})})}var E,ze;function Be(){return(Be=e((()=>{n(),g(),re(),C(),E=v(),ze=m.create({cover:{position:`absolute`,top:0,right:0,bottom:0,left:0,overflow:`hidden`,backgroundColor:`rgba(0,0,0,0.52)`,alignItems:`center`,justifyContent:`center`}}),Re.__docgenInfo={description:``,methods:[],displayName:`DownloadPie`,props:{fraction:{required:!0,tsType:{name:`number`},description:`How much has arrived, 0 to 1.`},size:{required:!0,tsType:{name:`number`},description:`The side of the square it covers.`},radius:{required:!1,tsType:{name:`number`},description:`The corner of the picture underneath, so the dimming does not spill past it.`,defaultValue:{value:`0`,computed:!1}},color:{required:!1,tsType:{name:`string`},description:``,defaultValue:{value:`'#fff'`,computed:!1}}}}})))()}function Ve({value:e,onChange:t,modes:n,compact:r=!1,size:i=32,color:a=`rgba(255,255,255,0.72)`,accent:o=`#fff`,onAccent:s=`#111`,track:c=`rgba(255,255,255,0.10)`,style:l}){let u=ye(n),d=Math.round(i*.56),p=Math.round(i*.28);if(r){let r=u.find(t=>t.value===e)??u[0];return r?(0,D.jsx)(f,{style:[He.one,{width:i+6,height:i+6,borderRadius:p+3,backgroundColor:c},l],onPress:()=>t(be(e,n)),accessibilityRole:`button`,accessibilityLabel:`${r.label}. Change view`,hitSlop:6,children:(0,D.jsx)(w,{name:r.icon,size:d,color:a})}):null}return(0,D.jsx)(_,{style:[He.strip,{borderRadius:p+3,backgroundColor:c},l],accessibilityRole:`tablist`,children:u.map(n=>{let r=n.value===e;return(0,D.jsx)(f,{style:[He.button,{width:i,height:i,borderRadius:p},r&&{backgroundColor:o}],onPress:()=>t(n.value),accessibilityRole:`tab`,accessibilityLabel:n.label,accessibilityState:{selected:r},"aria-selected":r,hitSlop:{top:6,bottom:6},children:(0,D.jsx)(w,{name:n.icon,size:d,color:r?s:a})},n.value)})})}var D,He;function Ue(){return(Ue=e((()=>{n(),g(),T(),C(),D=v(),He=m.create({strip:{flexDirection:`row`,padding:3,gap:2,alignSelf:`flex-start`},button:{alignItems:`center`,justifyContent:`center`},one:{alignItems:`center`,justifyContent:`center`}}),Ve.__docgenInfo={description:``,methods:[],displayName:`ViewSwitcher`,props:{value:{required:!0,tsType:{name:`union`,raw:`'list' | 'expanded' | 'grid'`,elements:[{name:`literal`,value:`'list'`},{name:`literal`,value:`'expanded'`},{name:`literal`,value:`'grid'`}]},description:``},onChange:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(mode: FileViewMode) => void`,signature:{arguments:[{type:{name:`union`,raw:`'list' | 'expanded' | 'grid'`,elements:[{name:`literal`,value:`'list'`},{name:`literal`,value:`'expanded'`},{name:`literal`,value:`'grid'`}]},name:`mode`}],return:{name:`void`}}},description:``},modes:{required:!1,tsType:{name:`unknown`},description:`The views this app offers. All of them when left out.`},compact:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`false`,computed:!1}},size:{required:!1,tsType:{name:`number`},description:`The side of one button.`,defaultValue:{value:`32`,computed:!1}},color:{required:!1,tsType:{name:`string`},description:`The colour of an icon that is not chosen.`,defaultValue:{value:`'rgba(255,255,255,0.72)'`,computed:!1}},accent:{required:!1,tsType:{name:`string`},description:`The colour behind the chosen icon.`,defaultValue:{value:`'#fff'`,computed:!1}},onAccent:{required:!1,tsType:{name:`string`},description:`The colour of the chosen icon, on the accent.`,defaultValue:{value:`'#111'`,computed:!1}},track:{required:!1,tsType:{name:`string`},description:`The colour of the strip the buttons sit on.`,defaultValue:{value:`'rgba(255,255,255,0.10)'`,computed:!1}},style:{required:!1,tsType:{name:`StyleProp`,elements:[{name:`ViewStyle`}],raw:`StyleProp<ViewStyle>`},description:``}}}})))()}function We({value:e,onChange:t,modes:n,cover:r,size:i=38,color:a=`#fff`,quiet:o=`rgba(255,255,255,0.62)`,accent:s=`#fff`,track:c=`rgba(255,255,255,0.10)`,surface:l=`rgb(28,28,30)`,base:u,line:p=`rgba(255,255,255,0.18)`,style:ee}){let m=ye(n),g=m.find(t=>t.value===e)??m[0],v=(0,Ge.useRef)(null),[te,ne]=(0,Ge.useState)(null),re=h(),y=(0,Ge.useCallback)(()=>ne(null),[]);if(!g)return null;let b=te!==null,ie=()=>{if(b)return y();if(!r||!v.current)return ne({x:0,y:0,width:0,height:i});v.current.measureInWindow((e,t,n,r)=>ne({x:e,y:t,width:n,height:r}))},ae=(0,O.jsxs)(_,{style:[k.list,{backgroundColor:u??l,borderColor:p}],accessibilityRole:`menu`,onStartShouldSetResponder:()=>!0,children:[u?(0,O.jsx)(_,{style:[k.wash,{backgroundColor:l}],pointerEvents:`none`}):null,m.map(n=>{let r=n.value===e;return(0,O.jsxs)(f,{style:({pressed:e})=>[k.line,e&&{backgroundColor:p}],onPress:()=>{y(),r||t(n.value)},accessibilityRole:`menuitem`,accessibilityLabel:n.label,accessibilityState:{selected:r},children:[(0,O.jsx)(w,{name:n.icon,size:18,color:r?s:o}),(0,O.jsx)(d,{style:[k.name,{color:r?s:a}],numberOfLines:1,children:n.name}),r?(0,O.jsx)(w,{name:`tick`,size:15,color:s}):null]},n.value)})]}),x=te?xe(te,re.width,Ke):null;return(0,O.jsxs)(_,{style:k.wrap,children:[(0,O.jsxs)(f,{ref:v,style:[k.button,{height:i,borderRadius:Math.round(i*.27),backgroundColor:c},ee],onPress:ie,accessibilityRole:`button`,accessibilityLabel:`${g.label}. Change view`,accessibilityState:{expanded:b},hitSlop:4,children:[(0,O.jsx)(w,{name:g.icon,size:Math.round(i*.47),color:a}),(0,O.jsx)(w,{name:`caret`,size:Math.round(i*.29),color:o})]}),r?(0,O.jsxs)(r,{visible:b,transparent:!0,animationType:`fade`,statusBarTranslucent:!0,onRequestClose:y,children:[(0,O.jsx)(f,{style:k.cover,onPress:y,accessibilityRole:`button`,accessibilityLabel:`Close view list`}),x?(0,O.jsx)(_,{style:[k.placed,x],children:ae}):null]}):b?(0,O.jsx)(_,{style:[k.inPlace,{top:i+6}],children:ae}):null]})}var Ge,O,Ke,qe,Je,k;function Ye(){return(Ye=e((()=>{Ge=t(n()),g(),T(),C(),O=v(),Ke=168,qe=42,Je=5,k=m.create({wrap:{zIndex:30},button:{minWidth:44,paddingHorizontal:9,flexDirection:`row`,alignItems:`center`,justifyContent:`center`,gap:3},cover:{position:`absolute`,top:0,right:0,bottom:0,left:0},placed:{position:`absolute`,width:Ke},inPlace:{position:`absolute`,right:0,width:Ke,zIndex:30},list:{borderRadius:14,borderWidth:m.hairlineWidth*2,paddingVertical:Je,overflow:`hidden`,shadowColor:`#000`,shadowOpacity:.35,shadowRadius:14,shadowOffset:{width:0,height:6},elevation:12},wash:{position:`absolute`,top:0,right:0,bottom:0,left:0},line:{height:qe,paddingHorizontal:13,flexDirection:`row`,alignItems:`center`,gap:11},name:{flex:1,fontSize:15,fontWeight:`600`}}),We.__docgenInfo={description:``,methods:[],displayName:`ViewMenu`,props:{value:{required:!0,tsType:{name:`union`,raw:`'list' | 'expanded' | 'grid'`,elements:[{name:`literal`,value:`'list'`},{name:`literal`,value:`'expanded'`},{name:`literal`,value:`'grid'`}]},description:``},onChange:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(mode: FileViewMode) => void`,signature:{arguments:[{type:{name:`union`,raw:`'list' | 'expanded' | 'grid'`,elements:[{name:`literal`,value:`'list'`},{name:`literal`,value:`'expanded'`},{name:`literal`,value:`'grid'`}]},name:`mode`}],return:{name:`void`}}},description:``},modes:{required:!1,tsType:{name:`unknown`},description:`The views this app offers. All of them when left out.`},cover:{required:!1,tsType:{name:`ComponentType`,elements:[{name:`signature`,type:`object`,raw:`{
  visible?: boolean;
  transparent?: boolean;
  animationType?: 'none' | 'slide' | 'fade';
  statusBarTranslucent?: boolean;
  onRequestClose?: () => void;
  children?: ReactNode;
}`,signature:{properties:[{key:`visible`,value:{name:`boolean`,required:!1}},{key:`transparent`,value:{name:`boolean`,required:!1}},{key:`animationType`,value:{name:`union`,raw:`'none' | 'slide' | 'fade'`,elements:[{name:`literal`,value:`'none'`},{name:`literal`,value:`'slide'`},{name:`literal`,value:`'fade'`}],required:!1}},{key:`statusBarTranslucent`,value:{name:`boolean`,required:!1}},{key:`onRequestClose`,value:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}},required:!1}},{key:`children`,value:{name:`ReactNode`,required:!1}}]}}],raw:`ComponentType<{
  visible?: boolean;
  transparent?: boolean;
  animationType?: 'none' | 'slide' | 'fade';
  statusBarTranslucent?: boolean;
  onRequestClose?: () => void;
  children?: ReactNode;
}>`},description:`The app's pop-up window, for the list to open in.`},size:{required:!1,tsType:{name:`number`},description:`The height of the button.`,defaultValue:{value:`38`,computed:!1}},color:{required:!1,tsType:{name:`string`},description:`Icons and words.`,defaultValue:{value:`'#fff'`,computed:!1}},quiet:{required:!1,tsType:{name:`string`},description:`The small arrow on the button, and a view that is not the chosen one.`,defaultValue:{value:`'rgba(255,255,255,0.62)'`,computed:!1}},accent:{required:!1,tsType:{name:`string`},description:`The chosen view in the list.`,defaultValue:{value:`'#fff'`,computed:!1}},track:{required:!1,tsType:{name:`string`},description:`Behind the button.`,defaultValue:{value:`'rgba(255,255,255,0.10)'`,computed:!1}},surface:{required:!1,tsType:{name:`string`},description:`Behind the list.`,defaultValue:{value:`'rgb(28,28,30)'`,computed:!1}},base:{required:!1,tsType:{name:`string`},description:`A solid colour painted under \`surface\`, for an app whose surface colour is see-through (a
white wash over its background, say). Without it a see-through surface lets the page behind
the list show through the list.`},line:{required:!1,tsType:{name:`string`},description:`The edge of the list.`,defaultValue:{value:`'rgba(255,255,255,0.18)'`,computed:!1}},style:{required:!1,tsType:{name:`StyleProp`,elements:[{name:`ViewStyle`}],raw:`StyleProp<ViewStyle>`},description:`The button's own shape, to match the buttons beside it.`}}}})))()}function Xe(e,t){return e===`good`?t.good:e===`busy`?t.busy:e===`bad`?t.bad:t.muted}function Ze(e){return e.bar??ae({busy:e.busy,good:e.good})}function A({item:e,size:t,radius:n=Math.round(t*.2),colors:r=M,renderThumb:i}){let a=i?i(e,t):null,o=Math.max(14,Math.round(t*.3));return(0,j.jsxs)(_,{style:{width:t,height:t},children:[(0,j.jsxs)(_,{style:[N.thumb,{width:t,height:t,borderRadius:n,backgroundColor:r.tile}],children:[a??(e.thumbnail?(0,j.jsx)(u,{source:{uri:e.thumbnail},style:N.cover,resizeMode:`cover`}):(0,j.jsx)(w,{name:nt[e.kind],size:Math.round(t*.58),color:r.glyph})),e.download==null?null:(0,j.jsx)(Re,{fraction:e.download,size:t,radius:n})]}),e.selected?(0,j.jsx)(_,{style:[N.tick,{width:o,height:o,borderRadius:o/2,backgroundColor:r.accent}],children:(0,j.jsx)(w,{name:`tick`,size:Math.round(o*.62),color:r.onAccent})}):null]})}function Qe({item:e,index:t,colors:n=M,onPress:r,onLongPress:i,renderThumb:a}){return(0,j.jsxs)(f,{style:[N.listRow,t%2==1&&{backgroundColor:n.stripe},e.dim&&N.dim],onPress:r,onLongPress:i,accessibilityRole:e.selected==null?`button`:`checkbox`,accessibilityState:e.selected==null?void 0:{checked:e.selected},accessibilityLabel:rt(e),children:[(0,j.jsx)(A,{item:e,size:24,radius:5,colors:n,renderThumb:a}),(0,j.jsx)(d,{style:[N.listName,{color:n.text}],numberOfLines:1,ellipsizeMode:`middle`,maxFontSizeMultiplier:1.2,children:e.name}),e.status?(0,j.jsx)(d,{style:[N.listStatus,{color:Xe(e.tone,n)}],numberOfLines:1,maxFontSizeMultiplier:1.2,children:e.status}):null,e.here?(0,j.jsx)(w,{name:`tick`,size:tt,color:n.text}):null]})}function $e({item:e,tile:t,colors:n=M,onPress:r,onLongPress:i,renderThumb:a}){let o=Ae(t),s=e.shortStatus??e.status??` `,c=p.OS===`web`?je(s,t+8,o.status):o.status;return(0,j.jsxs)(f,{style:[{width:t},e.dim&&N.dim],onPress:r,onLongPress:i,accessibilityRole:e.selected==null?`button`:`checkbox`,accessibilityState:e.selected==null?void 0:{checked:e.selected},accessibilityLabel:rt(e),children:[(0,j.jsx)(A,{item:e,size:t,colors:n,renderThumb:a}),(0,j.jsx)(d,{style:[N.gridName,{color:n.text,fontSize:o.name,lineHeight:o.nameLine}],numberOfLines:1,ellipsizeMode:`middle`,maxFontSizeMultiplier:1.15,children:e.name}),e.here&&!(e.shortStatus??e.status)?(0,j.jsx)(_,{style:[N.gridHere,{height:o.statusLine}],children:(0,j.jsx)(w,{name:`tick`,size:Math.round(o.status),color:n.text})}):(0,j.jsx)(d,{style:[N.gridStatus,{color:Xe(e.tone,n),fontSize:c,lineHeight:o.statusLine}],numberOfLines:1,adjustsFontSizeToFit:!0,minimumFontScale:Fe,maxFontSizeMultiplier:1.15,children:s})]})}function et({item:e,divider:t=!0,colors:n=M,onPress:r,onLongPress:i,onMore:a,renderThumb:o}){let s=e.status??e.detail??``,c=s?(0,j.jsxs)(d,{style:[N.expandedUnder,e.here&&N.expandedUnderBeside,{color:n.muted}],numberOfLines:1,children:[e.status?(0,j.jsx)(d,{style:{color:Xe(e.tone,n)},children:e.status}):null,e.status&&e.detail?` · ${e.detail}`:e.status?null:s]}):null;return(0,j.jsxs)(_,{style:[N.expandedOuter,t&&{borderTopWidth:m.hairlineWidth,borderTopColor:n.line},e.dim&&N.dim],children:[(0,j.jsxs)(f,{style:N.expandedRow,onPress:r,onLongPress:i,accessibilityRole:e.selected==null?`button`:`checkbox`,accessibilityState:e.selected==null?void 0:{checked:e.selected},accessibilityLabel:rt(e),children:[(0,j.jsx)(A,{item:e,size:48,radius:10,colors:n,renderThumb:o}),(0,j.jsxs)(_,{style:N.expandedText,children:[(0,j.jsx)(d,{style:[N.expandedName,{color:n.text}],numberOfLines:1,ellipsizeMode:`middle`,children:e.name}),e.here?(0,j.jsxs)(_,{style:N.expandedHere,children:[(0,j.jsx)(w,{name:`tick`,size:tt,color:n.text}),c]}):c,e.bar?(0,j.jsx)(ce,{value:e.bar.value,look:e.bar.look,colors:Ze(n),style:N.expandedBar}):null]})]}),a?(0,j.jsx)(f,{style:N.more,onPress:a,hitSlop:8,accessibilityRole:`button`,accessibilityLabel:`More options for ${e.name}`,children:(0,j.jsx)(w,{name:`more`,size:20,color:n.muted})}):null]})}var j,M,tt,nt,rt,N;function it(){return(it=e((()=>{n(),g(),oe(),x(),Be(),T(),C(),j=v(),M={text:`#ffffff`,muted:`rgba(255,255,255,0.56)`,good:`#a8cf3a`,busy:`#f2b84b`,bad:`#ff6b6b`,tile:`rgba(255,255,255,0.09)`,glyph:`rgba(255,255,255,0.88)`,line:`rgba(255,255,255,0.08)`,stripe:`rgba(255,255,255,0.045)`,accent:`#a8cf3a`,onAccent:`#111111`},tt=13,nt={image:`kind-image`,video:`kind-video`,audio:`kind-audio`,document:`kind-document`,folder:`kind-folder`,file:`kind-file`},rt=Se,N=m.create({thumb:{overflow:`hidden`,alignItems:`center`,justifyContent:`center`},cover:{position:`absolute`,top:0,right:0,bottom:0,left:0,width:`100%`,height:`100%`},tick:{position:`absolute`,right:-3,bottom:-3,alignItems:`center`,justifyContent:`center`},dim:{opacity:.55},listRow:{height:40,paddingHorizontal:14,flexDirection:`row`,alignItems:`center`,gap:10},listName:{flex:1,fontSize:14,fontWeight:`500`},listStatus:{maxWidth:`44%`,fontSize:12,fontWeight:`500`,textAlign:`right`},gridName:{marginTop:5,marginHorizontal:-4,fontWeight:`600`,textAlign:`center`},gridHere:{alignItems:`center`,justifyContent:`center`},gridStatus:{marginHorizontal:-4,fontWeight:`500`,letterSpacing:-.2,textAlign:`center`},expandedOuter:{minHeight:72,paddingHorizontal:16,flexDirection:`row`,alignItems:`center`},expandedRow:{flex:1,minHeight:72,flexDirection:`row`,alignItems:`center`,gap:12},expandedText:{flex:1,gap:3},expandedName:{fontSize:16,fontWeight:`600`},expandedUnder:{fontSize:13,fontWeight:`500`},expandedHere:{flexDirection:`row`,alignItems:`center`,gap:5},expandedUnderBeside:{flexShrink:1},expandedBar:{marginTop:3},more:{width:32,height:32,alignItems:`center`,justifyContent:`center`}}),A.__docgenInfo={description:`The square picture of a file: its thumbnail, or an icon for what kind of file it is, with the
download pie over it while it is arriving and a tick when it is chosen.`,methods:[],displayName:`FileThumb`,props:{item:{required:!0,tsType:{name:`signature`,type:`object`,raw:`{
  id: string;
  name: string;
  kind: FileViewKind;
  /** The one short line about the file's state: "Active", "Downloading 48%", "Sharing 12%". */
  status?: string | null;
  /**
   * The same state in fewer letters, for the grid, where a line holds about a dozen. The grid
   * shows it in place of \`status\` when it is given.
   */
  shortStatus?: string | null;
  tone?: FileTone;
  /**
   * How much of the file has arrived, 0 to 1, and only while it is downloading. This is what
   * draws the pie over the picture. Leave it out for a file that is here, and for an upload.
   */
  download?: number | null;
  /**
   * The progress bar under the status line in the expanded view, or nothing for none. It comes
   * from \`describeShareState\` (or \`transferBar\`), which also says how it is drawn.
   */
  bar?: ShareBar | null;
  /** More about the file for the expanded view: its size, its age. */
  detail?: string | null;
  /** A picture of the file, when there is one. */
  thumbnail?: string | null;
  /** Drawn fainter: a share that is switched off, a file that is not here. */
  dim?: boolean;
  /**
   * The file is on this device: a small tick in the text's colour where the state is said, and no word needed.
   * Off by default. For an app where every shared file is always shared, so "Active" says nothing: a file is
   * either here (the tick) or it is not (its \`status\` says so).
   */
  here?: boolean;
  /** Ticked, while the app is letting the user pick several. */
  selected?: boolean;
  extra?: Extra;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`name`,value:{name:`string`,required:!0}},{key:`kind`,value:{name:`union`,raw:`'image' | 'video' | 'audio' | 'document' | 'folder' | 'file'`,elements:[{name:`literal`,value:`'image'`},{name:`literal`,value:`'video'`},{name:`literal`,value:`'audio'`},{name:`literal`,value:`'document'`},{name:`literal`,value:`'folder'`},{name:`literal`,value:`'file'`}],required:!0}},{key:`status`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1},description:`The one short line about the file's state: "Active", "Downloading 48%", "Sharing 12%".`},{key:`shortStatus`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1},description:"The same state in fewer letters, for the grid, where a line holds about a dozen. The grid\nshows it in place of `status` when it is given."},{key:`tone`,value:{name:`union`,raw:`'plain' | 'good' | 'busy' | 'bad'`,elements:[{name:`literal`,value:`'plain'`},{name:`literal`,value:`'good'`},{name:`literal`,value:`'busy'`},{name:`literal`,value:`'bad'`}],required:!1}},{key:`download`,value:{name:`union`,raw:`number | null`,elements:[{name:`number`},{name:`null`}],required:!1},description:`How much of the file has arrived, 0 to 1, and only while it is downloading. This is what
draws the pie over the picture. Leave it out for a file that is here, and for an upload.`},{key:`bar`,value:{name:`union`,raw:`ShareBar | null`,elements:[{name:`ShareBar`},{name:`null`}],required:!1},description:"The progress bar under the status line in the expanded view, or nothing for none. It comes\nfrom `describeShareState` (or `transferBar`), which also says how it is drawn."},{key:`detail`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1},description:`More about the file for the expanded view: its size, its age.`},{key:`thumbnail`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1},description:`A picture of the file, when there is one.`},{key:`dim`,value:{name:`boolean`,required:!1},description:`Drawn fainter: a share that is switched off, a file that is not here.`},{key:`here`,value:{name:`boolean`,required:!1},description:`The file is on this device: a small tick in the text's colour where the state is said, and no word needed.
Off by default. For an app where every shared file is always shared, so "Active" says nothing: a file is
either here (the tick) or it is not (its \`status\` says so).`},{key:`selected`,value:{name:`boolean`,required:!1},description:`Ticked, while the app is letting the user pick several.`},{key:`extra`,value:{name:`Extra`,required:!1}}]}},description:``},size:{required:!0,tsType:{name:`number`},description:``},radius:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`Math.round(size * 0.2)`,computed:!0}},colors:{required:!1,tsType:{name:`signature`,type:`object`,raw:`{
  text: string;
  /** Small text that is not a status: a detail, a name that is dimmed. */
  muted: string;
  /** Status colours, by tone. */
  good: string;
  busy: string;
  bad: string;
  /** The square behind a file that has no picture. */
  tile: string;
  /** The icon on that square. */
  glyph: string;
  /** The hairline between rows of the expanded list. */
  line: string;
  /** Every other line of the list view, like a folder in Finder. */
  stripe: string;
  /** The tick of a chosen file. */
  accent: string;
  onAccent: string;
  /** The progress bar. Left out, it is made from \`busy\` and \`good\`, so it matches the words. */
  bar?: ShareBarColors;
}`,signature:{properties:[{key:`text`,value:{name:`string`,required:!0}},{key:`muted`,value:{name:`string`,required:!0},description:`Small text that is not a status: a detail, a name that is dimmed.`},{key:`good`,value:{name:`string`,required:!0},description:`Status colours, by tone.`},{key:`busy`,value:{name:`string`,required:!0}},{key:`bad`,value:{name:`string`,required:!0}},{key:`tile`,value:{name:`string`,required:!0},description:`The square behind a file that has no picture.`},{key:`glyph`,value:{name:`string`,required:!0},description:`The icon on that square.`},{key:`line`,value:{name:`string`,required:!0},description:`The hairline between rows of the expanded list.`},{key:`stripe`,value:{name:`string`,required:!0},description:`Every other line of the list view, like a folder in Finder.`},{key:`accent`,value:{name:`string`,required:!0},description:`The tick of a chosen file.`},{key:`onAccent`,value:{name:`string`,required:!0}},{key:`bar`,value:{name:`ShareBarColors`,required:!1},description:"The progress bar. Left out, it is made from `busy` and `good`, so it matches the words."}]}},description:``,defaultValue:{value:`{
  text: '#ffffff',
  muted: 'rgba(255,255,255,0.56)',
  good: '#a8cf3a',
  busy: '#f2b84b',
  bad: '#ff6b6b',
  tile: 'rgba(255,255,255,0.09)',
  glyph: 'rgba(255,255,255,0.88)',
  line: 'rgba(255,255,255,0.08)',
  stripe: 'rgba(255,255,255,0.045)',
  accent: '#a8cf3a',
  onAccent: '#111111',
}`,computed:!1}},renderThumb:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(item: FileViewItem<Extra>, size: number) => ReactNode`,signature:{arguments:[{type:{name:`signature`,type:`object`,raw:`{
  id: string;
  name: string;
  kind: FileViewKind;
  /** The one short line about the file's state: "Active", "Downloading 48%", "Sharing 12%". */
  status?: string | null;
  /**
   * The same state in fewer letters, for the grid, where a line holds about a dozen. The grid
   * shows it in place of \`status\` when it is given.
   */
  shortStatus?: string | null;
  tone?: FileTone;
  /**
   * How much of the file has arrived, 0 to 1, and only while it is downloading. This is what
   * draws the pie over the picture. Leave it out for a file that is here, and for an upload.
   */
  download?: number | null;
  /**
   * The progress bar under the status line in the expanded view, or nothing for none. It comes
   * from \`describeShareState\` (or \`transferBar\`), which also says how it is drawn.
   */
  bar?: ShareBar | null;
  /** More about the file for the expanded view: its size, its age. */
  detail?: string | null;
  /** A picture of the file, when there is one. */
  thumbnail?: string | null;
  /** Drawn fainter: a share that is switched off, a file that is not here. */
  dim?: boolean;
  /**
   * The file is on this device: a small tick in the text's colour where the state is said, and no word needed.
   * Off by default. For an app where every shared file is always shared, so "Active" says nothing: a file is
   * either here (the tick) or it is not (its \`status\` says so).
   */
  here?: boolean;
  /** Ticked, while the app is letting the user pick several. */
  selected?: boolean;
  extra?: Extra;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`name`,value:{name:`string`,required:!0}},{key:`kind`,value:{name:`union`,raw:`'image' | 'video' | 'audio' | 'document' | 'folder' | 'file'`,elements:[{name:`literal`,value:`'image'`},{name:`literal`,value:`'video'`},{name:`literal`,value:`'audio'`},{name:`literal`,value:`'document'`},{name:`literal`,value:`'folder'`},{name:`literal`,value:`'file'`}],required:!0}},{key:`status`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1},description:`The one short line about the file's state: "Active", "Downloading 48%", "Sharing 12%".`},{key:`shortStatus`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1},description:"The same state in fewer letters, for the grid, where a line holds about a dozen. The grid\nshows it in place of `status` when it is given."},{key:`tone`,value:{name:`union`,raw:`'plain' | 'good' | 'busy' | 'bad'`,elements:[{name:`literal`,value:`'plain'`},{name:`literal`,value:`'good'`},{name:`literal`,value:`'busy'`},{name:`literal`,value:`'bad'`}],required:!1}},{key:`download`,value:{name:`union`,raw:`number | null`,elements:[{name:`number`},{name:`null`}],required:!1},description:`How much of the file has arrived, 0 to 1, and only while it is downloading. This is what
draws the pie over the picture. Leave it out for a file that is here, and for an upload.`},{key:`bar`,value:{name:`union`,raw:`ShareBar | null`,elements:[{name:`ShareBar`},{name:`null`}],required:!1},description:"The progress bar under the status line in the expanded view, or nothing for none. It comes\nfrom `describeShareState` (or `transferBar`), which also says how it is drawn."},{key:`detail`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1},description:`More about the file for the expanded view: its size, its age.`},{key:`thumbnail`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1},description:`A picture of the file, when there is one.`},{key:`dim`,value:{name:`boolean`,required:!1},description:`Drawn fainter: a share that is switched off, a file that is not here.`},{key:`here`,value:{name:`boolean`,required:!1},description:`The file is on this device: a small tick in the text's colour where the state is said, and no word needed.
Off by default. For an app where every shared file is always shared, so "Active" says nothing: a file is
either here (the tick) or it is not (its \`status\` says so).`},{key:`selected`,value:{name:`boolean`,required:!1},description:`Ticked, while the app is letting the user pick several.`},{key:`extra`,value:{name:`Extra`,required:!1}}]}},name:`item`},{type:{name:`number`},name:`size`}],return:{name:`ReactNode`}}},description:``}}},Qe.__docgenInfo={description:`The list view: one tight line, the way Finder lists a folder. A small picture, the name, and
the state at the right. Every other line is shaded so the eye can follow a line across.`,methods:[],displayName:`FileListRow`,props:{item:{required:!0,tsType:{name:`signature`,type:`object`,raw:`{
  id: string;
  name: string;
  kind: FileViewKind;
  /** The one short line about the file's state: "Active", "Downloading 48%", "Sharing 12%". */
  status?: string | null;
  /**
   * The same state in fewer letters, for the grid, where a line holds about a dozen. The grid
   * shows it in place of \`status\` when it is given.
   */
  shortStatus?: string | null;
  tone?: FileTone;
  /**
   * How much of the file has arrived, 0 to 1, and only while it is downloading. This is what
   * draws the pie over the picture. Leave it out for a file that is here, and for an upload.
   */
  download?: number | null;
  /**
   * The progress bar under the status line in the expanded view, or nothing for none. It comes
   * from \`describeShareState\` (or \`transferBar\`), which also says how it is drawn.
   */
  bar?: ShareBar | null;
  /** More about the file for the expanded view: its size, its age. */
  detail?: string | null;
  /** A picture of the file, when there is one. */
  thumbnail?: string | null;
  /** Drawn fainter: a share that is switched off, a file that is not here. */
  dim?: boolean;
  /**
   * The file is on this device: a small tick in the text's colour where the state is said, and no word needed.
   * Off by default. For an app where every shared file is always shared, so "Active" says nothing: a file is
   * either here (the tick) or it is not (its \`status\` says so).
   */
  here?: boolean;
  /** Ticked, while the app is letting the user pick several. */
  selected?: boolean;
  extra?: Extra;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`name`,value:{name:`string`,required:!0}},{key:`kind`,value:{name:`union`,raw:`'image' | 'video' | 'audio' | 'document' | 'folder' | 'file'`,elements:[{name:`literal`,value:`'image'`},{name:`literal`,value:`'video'`},{name:`literal`,value:`'audio'`},{name:`literal`,value:`'document'`},{name:`literal`,value:`'folder'`},{name:`literal`,value:`'file'`}],required:!0}},{key:`status`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1},description:`The one short line about the file's state: "Active", "Downloading 48%", "Sharing 12%".`},{key:`shortStatus`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1},description:"The same state in fewer letters, for the grid, where a line holds about a dozen. The grid\nshows it in place of `status` when it is given."},{key:`tone`,value:{name:`union`,raw:`'plain' | 'good' | 'busy' | 'bad'`,elements:[{name:`literal`,value:`'plain'`},{name:`literal`,value:`'good'`},{name:`literal`,value:`'busy'`},{name:`literal`,value:`'bad'`}],required:!1}},{key:`download`,value:{name:`union`,raw:`number | null`,elements:[{name:`number`},{name:`null`}],required:!1},description:`How much of the file has arrived, 0 to 1, and only while it is downloading. This is what
draws the pie over the picture. Leave it out for a file that is here, and for an upload.`},{key:`bar`,value:{name:`union`,raw:`ShareBar | null`,elements:[{name:`ShareBar`},{name:`null`}],required:!1},description:"The progress bar under the status line in the expanded view, or nothing for none. It comes\nfrom `describeShareState` (or `transferBar`), which also says how it is drawn."},{key:`detail`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1},description:`More about the file for the expanded view: its size, its age.`},{key:`thumbnail`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1},description:`A picture of the file, when there is one.`},{key:`dim`,value:{name:`boolean`,required:!1},description:`Drawn fainter: a share that is switched off, a file that is not here.`},{key:`here`,value:{name:`boolean`,required:!1},description:`The file is on this device: a small tick in the text's colour where the state is said, and no word needed.
Off by default. For an app where every shared file is always shared, so "Active" says nothing: a file is
either here (the tick) or it is not (its \`status\` says so).`},{key:`selected`,value:{name:`boolean`,required:!1},description:`Ticked, while the app is letting the user pick several.`},{key:`extra`,value:{name:`Extra`,required:!1}}]}},description:``},colors:{required:!1,tsType:{name:`signature`,type:`object`,raw:`{
  text: string;
  /** Small text that is not a status: a detail, a name that is dimmed. */
  muted: string;
  /** Status colours, by tone. */
  good: string;
  busy: string;
  bad: string;
  /** The square behind a file that has no picture. */
  tile: string;
  /** The icon on that square. */
  glyph: string;
  /** The hairline between rows of the expanded list. */
  line: string;
  /** Every other line of the list view, like a folder in Finder. */
  stripe: string;
  /** The tick of a chosen file. */
  accent: string;
  onAccent: string;
  /** The progress bar. Left out, it is made from \`busy\` and \`good\`, so it matches the words. */
  bar?: ShareBarColors;
}`,signature:{properties:[{key:`text`,value:{name:`string`,required:!0}},{key:`muted`,value:{name:`string`,required:!0},description:`Small text that is not a status: a detail, a name that is dimmed.`},{key:`good`,value:{name:`string`,required:!0},description:`Status colours, by tone.`},{key:`busy`,value:{name:`string`,required:!0}},{key:`bad`,value:{name:`string`,required:!0}},{key:`tile`,value:{name:`string`,required:!0},description:`The square behind a file that has no picture.`},{key:`glyph`,value:{name:`string`,required:!0},description:`The icon on that square.`},{key:`line`,value:{name:`string`,required:!0},description:`The hairline between rows of the expanded list.`},{key:`stripe`,value:{name:`string`,required:!0},description:`Every other line of the list view, like a folder in Finder.`},{key:`accent`,value:{name:`string`,required:!0},description:`The tick of a chosen file.`},{key:`onAccent`,value:{name:`string`,required:!0}},{key:`bar`,value:{name:`ShareBarColors`,required:!1},description:"The progress bar. Left out, it is made from `busy` and `good`, so it matches the words."}]}},description:``,defaultValue:{value:`{
  text: '#ffffff',
  muted: 'rgba(255,255,255,0.56)',
  good: '#a8cf3a',
  busy: '#f2b84b',
  bad: '#ff6b6b',
  tile: 'rgba(255,255,255,0.09)',
  glyph: 'rgba(255,255,255,0.88)',
  line: 'rgba(255,255,255,0.08)',
  stripe: 'rgba(255,255,255,0.045)',
  accent: '#a8cf3a',
  onAccent: '#111111',
}`,computed:!1}},onPress:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},onLongPress:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:`A long press: the app's menu for this file.`},renderThumb:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(item: FileViewItem<Extra>, size: number) => ReactNode`,signature:{arguments:[{type:{name:`signature`,type:`object`,raw:`{
  id: string;
  name: string;
  kind: FileViewKind;
  /** The one short line about the file's state: "Active", "Downloading 48%", "Sharing 12%". */
  status?: string | null;
  /**
   * The same state in fewer letters, for the grid, where a line holds about a dozen. The grid
   * shows it in place of \`status\` when it is given.
   */
  shortStatus?: string | null;
  tone?: FileTone;
  /**
   * How much of the file has arrived, 0 to 1, and only while it is downloading. This is what
   * draws the pie over the picture. Leave it out for a file that is here, and for an upload.
   */
  download?: number | null;
  /**
   * The progress bar under the status line in the expanded view, or nothing for none. It comes
   * from \`describeShareState\` (or \`transferBar\`), which also says how it is drawn.
   */
  bar?: ShareBar | null;
  /** More about the file for the expanded view: its size, its age. */
  detail?: string | null;
  /** A picture of the file, when there is one. */
  thumbnail?: string | null;
  /** Drawn fainter: a share that is switched off, a file that is not here. */
  dim?: boolean;
  /**
   * The file is on this device: a small tick in the text's colour where the state is said, and no word needed.
   * Off by default. For an app where every shared file is always shared, so "Active" says nothing: a file is
   * either here (the tick) or it is not (its \`status\` says so).
   */
  here?: boolean;
  /** Ticked, while the app is letting the user pick several. */
  selected?: boolean;
  extra?: Extra;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`name`,value:{name:`string`,required:!0}},{key:`kind`,value:{name:`union`,raw:`'image' | 'video' | 'audio' | 'document' | 'folder' | 'file'`,elements:[{name:`literal`,value:`'image'`},{name:`literal`,value:`'video'`},{name:`literal`,value:`'audio'`},{name:`literal`,value:`'document'`},{name:`literal`,value:`'folder'`},{name:`literal`,value:`'file'`}],required:!0}},{key:`status`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1},description:`The one short line about the file's state: "Active", "Downloading 48%", "Sharing 12%".`},{key:`shortStatus`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1},description:"The same state in fewer letters, for the grid, where a line holds about a dozen. The grid\nshows it in place of `status` when it is given."},{key:`tone`,value:{name:`union`,raw:`'plain' | 'good' | 'busy' | 'bad'`,elements:[{name:`literal`,value:`'plain'`},{name:`literal`,value:`'good'`},{name:`literal`,value:`'busy'`},{name:`literal`,value:`'bad'`}],required:!1}},{key:`download`,value:{name:`union`,raw:`number | null`,elements:[{name:`number`},{name:`null`}],required:!1},description:`How much of the file has arrived, 0 to 1, and only while it is downloading. This is what
draws the pie over the picture. Leave it out for a file that is here, and for an upload.`},{key:`bar`,value:{name:`union`,raw:`ShareBar | null`,elements:[{name:`ShareBar`},{name:`null`}],required:!1},description:"The progress bar under the status line in the expanded view, or nothing for none. It comes\nfrom `describeShareState` (or `transferBar`), which also says how it is drawn."},{key:`detail`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1},description:`More about the file for the expanded view: its size, its age.`},{key:`thumbnail`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1},description:`A picture of the file, when there is one.`},{key:`dim`,value:{name:`boolean`,required:!1},description:`Drawn fainter: a share that is switched off, a file that is not here.`},{key:`here`,value:{name:`boolean`,required:!1},description:`The file is on this device: a small tick in the text's colour where the state is said, and no word needed.
Off by default. For an app where every shared file is always shared, so "Active" says nothing: a file is
either here (the tick) or it is not (its \`status\` says so).`},{key:`selected`,value:{name:`boolean`,required:!1},description:`Ticked, while the app is letting the user pick several.`},{key:`extra`,value:{name:`Extra`,required:!1}}]}},name:`item`},{type:{name:`number`},name:`size`}],return:{name:`ReactNode`}}},description:``},index:{required:!0,tsType:{name:`number`},description:``}}},$e.__docgenInfo={description:`The grid view: the picture, then two small lines under it, the name (shortened in the middle
so its ending still shows) and the state.`,methods:[],displayName:`FileGridCell`,props:{item:{required:!0,tsType:{name:`signature`,type:`object`,raw:`{
  id: string;
  name: string;
  kind: FileViewKind;
  /** The one short line about the file's state: "Active", "Downloading 48%", "Sharing 12%". */
  status?: string | null;
  /**
   * The same state in fewer letters, for the grid, where a line holds about a dozen. The grid
   * shows it in place of \`status\` when it is given.
   */
  shortStatus?: string | null;
  tone?: FileTone;
  /**
   * How much of the file has arrived, 0 to 1, and only while it is downloading. This is what
   * draws the pie over the picture. Leave it out for a file that is here, and for an upload.
   */
  download?: number | null;
  /**
   * The progress bar under the status line in the expanded view, or nothing for none. It comes
   * from \`describeShareState\` (or \`transferBar\`), which also says how it is drawn.
   */
  bar?: ShareBar | null;
  /** More about the file for the expanded view: its size, its age. */
  detail?: string | null;
  /** A picture of the file, when there is one. */
  thumbnail?: string | null;
  /** Drawn fainter: a share that is switched off, a file that is not here. */
  dim?: boolean;
  /**
   * The file is on this device: a small tick in the text's colour where the state is said, and no word needed.
   * Off by default. For an app where every shared file is always shared, so "Active" says nothing: a file is
   * either here (the tick) or it is not (its \`status\` says so).
   */
  here?: boolean;
  /** Ticked, while the app is letting the user pick several. */
  selected?: boolean;
  extra?: Extra;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`name`,value:{name:`string`,required:!0}},{key:`kind`,value:{name:`union`,raw:`'image' | 'video' | 'audio' | 'document' | 'folder' | 'file'`,elements:[{name:`literal`,value:`'image'`},{name:`literal`,value:`'video'`},{name:`literal`,value:`'audio'`},{name:`literal`,value:`'document'`},{name:`literal`,value:`'folder'`},{name:`literal`,value:`'file'`}],required:!0}},{key:`status`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1},description:`The one short line about the file's state: "Active", "Downloading 48%", "Sharing 12%".`},{key:`shortStatus`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1},description:"The same state in fewer letters, for the grid, where a line holds about a dozen. The grid\nshows it in place of `status` when it is given."},{key:`tone`,value:{name:`union`,raw:`'plain' | 'good' | 'busy' | 'bad'`,elements:[{name:`literal`,value:`'plain'`},{name:`literal`,value:`'good'`},{name:`literal`,value:`'busy'`},{name:`literal`,value:`'bad'`}],required:!1}},{key:`download`,value:{name:`union`,raw:`number | null`,elements:[{name:`number`},{name:`null`}],required:!1},description:`How much of the file has arrived, 0 to 1, and only while it is downloading. This is what
draws the pie over the picture. Leave it out for a file that is here, and for an upload.`},{key:`bar`,value:{name:`union`,raw:`ShareBar | null`,elements:[{name:`ShareBar`},{name:`null`}],required:!1},description:"The progress bar under the status line in the expanded view, or nothing for none. It comes\nfrom `describeShareState` (or `transferBar`), which also says how it is drawn."},{key:`detail`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1},description:`More about the file for the expanded view: its size, its age.`},{key:`thumbnail`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1},description:`A picture of the file, when there is one.`},{key:`dim`,value:{name:`boolean`,required:!1},description:`Drawn fainter: a share that is switched off, a file that is not here.`},{key:`here`,value:{name:`boolean`,required:!1},description:`The file is on this device: a small tick in the text's colour where the state is said, and no word needed.
Off by default. For an app where every shared file is always shared, so "Active" says nothing: a file is
either here (the tick) or it is not (its \`status\` says so).`},{key:`selected`,value:{name:`boolean`,required:!1},description:`Ticked, while the app is letting the user pick several.`},{key:`extra`,value:{name:`Extra`,required:!1}}]}},description:``},colors:{required:!1,tsType:{name:`signature`,type:`object`,raw:`{
  text: string;
  /** Small text that is not a status: a detail, a name that is dimmed. */
  muted: string;
  /** Status colours, by tone. */
  good: string;
  busy: string;
  bad: string;
  /** The square behind a file that has no picture. */
  tile: string;
  /** The icon on that square. */
  glyph: string;
  /** The hairline between rows of the expanded list. */
  line: string;
  /** Every other line of the list view, like a folder in Finder. */
  stripe: string;
  /** The tick of a chosen file. */
  accent: string;
  onAccent: string;
  /** The progress bar. Left out, it is made from \`busy\` and \`good\`, so it matches the words. */
  bar?: ShareBarColors;
}`,signature:{properties:[{key:`text`,value:{name:`string`,required:!0}},{key:`muted`,value:{name:`string`,required:!0},description:`Small text that is not a status: a detail, a name that is dimmed.`},{key:`good`,value:{name:`string`,required:!0},description:`Status colours, by tone.`},{key:`busy`,value:{name:`string`,required:!0}},{key:`bad`,value:{name:`string`,required:!0}},{key:`tile`,value:{name:`string`,required:!0},description:`The square behind a file that has no picture.`},{key:`glyph`,value:{name:`string`,required:!0},description:`The icon on that square.`},{key:`line`,value:{name:`string`,required:!0},description:`The hairline between rows of the expanded list.`},{key:`stripe`,value:{name:`string`,required:!0},description:`Every other line of the list view, like a folder in Finder.`},{key:`accent`,value:{name:`string`,required:!0},description:`The tick of a chosen file.`},{key:`onAccent`,value:{name:`string`,required:!0}},{key:`bar`,value:{name:`ShareBarColors`,required:!1},description:"The progress bar. Left out, it is made from `busy` and `good`, so it matches the words."}]}},description:``,defaultValue:{value:`{
  text: '#ffffff',
  muted: 'rgba(255,255,255,0.56)',
  good: '#a8cf3a',
  busy: '#f2b84b',
  bad: '#ff6b6b',
  tile: 'rgba(255,255,255,0.09)',
  glyph: 'rgba(255,255,255,0.88)',
  line: 'rgba(255,255,255,0.08)',
  stripe: 'rgba(255,255,255,0.045)',
  accent: '#a8cf3a',
  onAccent: '#111111',
}`,computed:!1}},onPress:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},onLongPress:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:`A long press: the app's menu for this file.`},renderThumb:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(item: FileViewItem<Extra>, size: number) => ReactNode`,signature:{arguments:[{type:{name:`signature`,type:`object`,raw:`{
  id: string;
  name: string;
  kind: FileViewKind;
  /** The one short line about the file's state: "Active", "Downloading 48%", "Sharing 12%". */
  status?: string | null;
  /**
   * The same state in fewer letters, for the grid, where a line holds about a dozen. The grid
   * shows it in place of \`status\` when it is given.
   */
  shortStatus?: string | null;
  tone?: FileTone;
  /**
   * How much of the file has arrived, 0 to 1, and only while it is downloading. This is what
   * draws the pie over the picture. Leave it out for a file that is here, and for an upload.
   */
  download?: number | null;
  /**
   * The progress bar under the status line in the expanded view, or nothing for none. It comes
   * from \`describeShareState\` (or \`transferBar\`), which also says how it is drawn.
   */
  bar?: ShareBar | null;
  /** More about the file for the expanded view: its size, its age. */
  detail?: string | null;
  /** A picture of the file, when there is one. */
  thumbnail?: string | null;
  /** Drawn fainter: a share that is switched off, a file that is not here. */
  dim?: boolean;
  /**
   * The file is on this device: a small tick in the text's colour where the state is said, and no word needed.
   * Off by default. For an app where every shared file is always shared, so "Active" says nothing: a file is
   * either here (the tick) or it is not (its \`status\` says so).
   */
  here?: boolean;
  /** Ticked, while the app is letting the user pick several. */
  selected?: boolean;
  extra?: Extra;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`name`,value:{name:`string`,required:!0}},{key:`kind`,value:{name:`union`,raw:`'image' | 'video' | 'audio' | 'document' | 'folder' | 'file'`,elements:[{name:`literal`,value:`'image'`},{name:`literal`,value:`'video'`},{name:`literal`,value:`'audio'`},{name:`literal`,value:`'document'`},{name:`literal`,value:`'folder'`},{name:`literal`,value:`'file'`}],required:!0}},{key:`status`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1},description:`The one short line about the file's state: "Active", "Downloading 48%", "Sharing 12%".`},{key:`shortStatus`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1},description:"The same state in fewer letters, for the grid, where a line holds about a dozen. The grid\nshows it in place of `status` when it is given."},{key:`tone`,value:{name:`union`,raw:`'plain' | 'good' | 'busy' | 'bad'`,elements:[{name:`literal`,value:`'plain'`},{name:`literal`,value:`'good'`},{name:`literal`,value:`'busy'`},{name:`literal`,value:`'bad'`}],required:!1}},{key:`download`,value:{name:`union`,raw:`number | null`,elements:[{name:`number`},{name:`null`}],required:!1},description:`How much of the file has arrived, 0 to 1, and only while it is downloading. This is what
draws the pie over the picture. Leave it out for a file that is here, and for an upload.`},{key:`bar`,value:{name:`union`,raw:`ShareBar | null`,elements:[{name:`ShareBar`},{name:`null`}],required:!1},description:"The progress bar under the status line in the expanded view, or nothing for none. It comes\nfrom `describeShareState` (or `transferBar`), which also says how it is drawn."},{key:`detail`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1},description:`More about the file for the expanded view: its size, its age.`},{key:`thumbnail`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1},description:`A picture of the file, when there is one.`},{key:`dim`,value:{name:`boolean`,required:!1},description:`Drawn fainter: a share that is switched off, a file that is not here.`},{key:`here`,value:{name:`boolean`,required:!1},description:`The file is on this device: a small tick in the text's colour where the state is said, and no word needed.
Off by default. For an app where every shared file is always shared, so "Active" says nothing: a file is
either here (the tick) or it is not (its \`status\` says so).`},{key:`selected`,value:{name:`boolean`,required:!1},description:`Ticked, while the app is letting the user pick several.`},{key:`extra`,value:{name:`Extra`,required:!1}}]}},name:`item`},{type:{name:`number`},name:`size`}],return:{name:`ReactNode`}}},description:``},tile:{required:!0,tsType:{name:`number`},description:``}}},et.__docgenInfo={description:"The expanded view: a roomy row with a larger picture, the name, and a line under it (the\nstate in its colour, then the detail in grey), and the progress bar under that while a\ntransfer is not finished. An app that already has a row of its own for\nthis view keeps it, and passes it to `FileViews` as `renderExpanded`.",methods:[],displayName:`FileExpandedRow`,props:{item:{required:!0,tsType:{name:`signature`,type:`object`,raw:`{
  id: string;
  name: string;
  kind: FileViewKind;
  /** The one short line about the file's state: "Active", "Downloading 48%", "Sharing 12%". */
  status?: string | null;
  /**
   * The same state in fewer letters, for the grid, where a line holds about a dozen. The grid
   * shows it in place of \`status\` when it is given.
   */
  shortStatus?: string | null;
  tone?: FileTone;
  /**
   * How much of the file has arrived, 0 to 1, and only while it is downloading. This is what
   * draws the pie over the picture. Leave it out for a file that is here, and for an upload.
   */
  download?: number | null;
  /**
   * The progress bar under the status line in the expanded view, or nothing for none. It comes
   * from \`describeShareState\` (or \`transferBar\`), which also says how it is drawn.
   */
  bar?: ShareBar | null;
  /** More about the file for the expanded view: its size, its age. */
  detail?: string | null;
  /** A picture of the file, when there is one. */
  thumbnail?: string | null;
  /** Drawn fainter: a share that is switched off, a file that is not here. */
  dim?: boolean;
  /**
   * The file is on this device: a small tick in the text's colour where the state is said, and no word needed.
   * Off by default. For an app where every shared file is always shared, so "Active" says nothing: a file is
   * either here (the tick) or it is not (its \`status\` says so).
   */
  here?: boolean;
  /** Ticked, while the app is letting the user pick several. */
  selected?: boolean;
  extra?: Extra;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`name`,value:{name:`string`,required:!0}},{key:`kind`,value:{name:`union`,raw:`'image' | 'video' | 'audio' | 'document' | 'folder' | 'file'`,elements:[{name:`literal`,value:`'image'`},{name:`literal`,value:`'video'`},{name:`literal`,value:`'audio'`},{name:`literal`,value:`'document'`},{name:`literal`,value:`'folder'`},{name:`literal`,value:`'file'`}],required:!0}},{key:`status`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1},description:`The one short line about the file's state: "Active", "Downloading 48%", "Sharing 12%".`},{key:`shortStatus`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1},description:"The same state in fewer letters, for the grid, where a line holds about a dozen. The grid\nshows it in place of `status` when it is given."},{key:`tone`,value:{name:`union`,raw:`'plain' | 'good' | 'busy' | 'bad'`,elements:[{name:`literal`,value:`'plain'`},{name:`literal`,value:`'good'`},{name:`literal`,value:`'busy'`},{name:`literal`,value:`'bad'`}],required:!1}},{key:`download`,value:{name:`union`,raw:`number | null`,elements:[{name:`number`},{name:`null`}],required:!1},description:`How much of the file has arrived, 0 to 1, and only while it is downloading. This is what
draws the pie over the picture. Leave it out for a file that is here, and for an upload.`},{key:`bar`,value:{name:`union`,raw:`ShareBar | null`,elements:[{name:`ShareBar`},{name:`null`}],required:!1},description:"The progress bar under the status line in the expanded view, or nothing for none. It comes\nfrom `describeShareState` (or `transferBar`), which also says how it is drawn."},{key:`detail`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1},description:`More about the file for the expanded view: its size, its age.`},{key:`thumbnail`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1},description:`A picture of the file, when there is one.`},{key:`dim`,value:{name:`boolean`,required:!1},description:`Drawn fainter: a share that is switched off, a file that is not here.`},{key:`here`,value:{name:`boolean`,required:!1},description:`The file is on this device: a small tick in the text's colour where the state is said, and no word needed.
Off by default. For an app where every shared file is always shared, so "Active" says nothing: a file is
either here (the tick) or it is not (its \`status\` says so).`},{key:`selected`,value:{name:`boolean`,required:!1},description:`Ticked, while the app is letting the user pick several.`},{key:`extra`,value:{name:`Extra`,required:!1}}]}},description:``},colors:{required:!1,tsType:{name:`signature`,type:`object`,raw:`{
  text: string;
  /** Small text that is not a status: a detail, a name that is dimmed. */
  muted: string;
  /** Status colours, by tone. */
  good: string;
  busy: string;
  bad: string;
  /** The square behind a file that has no picture. */
  tile: string;
  /** The icon on that square. */
  glyph: string;
  /** The hairline between rows of the expanded list. */
  line: string;
  /** Every other line of the list view, like a folder in Finder. */
  stripe: string;
  /** The tick of a chosen file. */
  accent: string;
  onAccent: string;
  /** The progress bar. Left out, it is made from \`busy\` and \`good\`, so it matches the words. */
  bar?: ShareBarColors;
}`,signature:{properties:[{key:`text`,value:{name:`string`,required:!0}},{key:`muted`,value:{name:`string`,required:!0},description:`Small text that is not a status: a detail, a name that is dimmed.`},{key:`good`,value:{name:`string`,required:!0},description:`Status colours, by tone.`},{key:`busy`,value:{name:`string`,required:!0}},{key:`bad`,value:{name:`string`,required:!0}},{key:`tile`,value:{name:`string`,required:!0},description:`The square behind a file that has no picture.`},{key:`glyph`,value:{name:`string`,required:!0},description:`The icon on that square.`},{key:`line`,value:{name:`string`,required:!0},description:`The hairline between rows of the expanded list.`},{key:`stripe`,value:{name:`string`,required:!0},description:`Every other line of the list view, like a folder in Finder.`},{key:`accent`,value:{name:`string`,required:!0},description:`The tick of a chosen file.`},{key:`onAccent`,value:{name:`string`,required:!0}},{key:`bar`,value:{name:`ShareBarColors`,required:!1},description:"The progress bar. Left out, it is made from `busy` and `good`, so it matches the words."}]}},description:``,defaultValue:{value:`{
  text: '#ffffff',
  muted: 'rgba(255,255,255,0.56)',
  good: '#a8cf3a',
  busy: '#f2b84b',
  bad: '#ff6b6b',
  tile: 'rgba(255,255,255,0.09)',
  glyph: 'rgba(255,255,255,0.88)',
  line: 'rgba(255,255,255,0.08)',
  stripe: 'rgba(255,255,255,0.045)',
  accent: '#a8cf3a',
  onAccent: '#111111',
}`,computed:!1}},onPress:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},onLongPress:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:`A long press: the app's menu for this file.`},renderThumb:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(item: FileViewItem<Extra>, size: number) => ReactNode`,signature:{arguments:[{type:{name:`signature`,type:`object`,raw:`{
  id: string;
  name: string;
  kind: FileViewKind;
  /** The one short line about the file's state: "Active", "Downloading 48%", "Sharing 12%". */
  status?: string | null;
  /**
   * The same state in fewer letters, for the grid, where a line holds about a dozen. The grid
   * shows it in place of \`status\` when it is given.
   */
  shortStatus?: string | null;
  tone?: FileTone;
  /**
   * How much of the file has arrived, 0 to 1, and only while it is downloading. This is what
   * draws the pie over the picture. Leave it out for a file that is here, and for an upload.
   */
  download?: number | null;
  /**
   * The progress bar under the status line in the expanded view, or nothing for none. It comes
   * from \`describeShareState\` (or \`transferBar\`), which also says how it is drawn.
   */
  bar?: ShareBar | null;
  /** More about the file for the expanded view: its size, its age. */
  detail?: string | null;
  /** A picture of the file, when there is one. */
  thumbnail?: string | null;
  /** Drawn fainter: a share that is switched off, a file that is not here. */
  dim?: boolean;
  /**
   * The file is on this device: a small tick in the text's colour where the state is said, and no word needed.
   * Off by default. For an app where every shared file is always shared, so "Active" says nothing: a file is
   * either here (the tick) or it is not (its \`status\` says so).
   */
  here?: boolean;
  /** Ticked, while the app is letting the user pick several. */
  selected?: boolean;
  extra?: Extra;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`name`,value:{name:`string`,required:!0}},{key:`kind`,value:{name:`union`,raw:`'image' | 'video' | 'audio' | 'document' | 'folder' | 'file'`,elements:[{name:`literal`,value:`'image'`},{name:`literal`,value:`'video'`},{name:`literal`,value:`'audio'`},{name:`literal`,value:`'document'`},{name:`literal`,value:`'folder'`},{name:`literal`,value:`'file'`}],required:!0}},{key:`status`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1},description:`The one short line about the file's state: "Active", "Downloading 48%", "Sharing 12%".`},{key:`shortStatus`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1},description:"The same state in fewer letters, for the grid, where a line holds about a dozen. The grid\nshows it in place of `status` when it is given."},{key:`tone`,value:{name:`union`,raw:`'plain' | 'good' | 'busy' | 'bad'`,elements:[{name:`literal`,value:`'plain'`},{name:`literal`,value:`'good'`},{name:`literal`,value:`'busy'`},{name:`literal`,value:`'bad'`}],required:!1}},{key:`download`,value:{name:`union`,raw:`number | null`,elements:[{name:`number`},{name:`null`}],required:!1},description:`How much of the file has arrived, 0 to 1, and only while it is downloading. This is what
draws the pie over the picture. Leave it out for a file that is here, and for an upload.`},{key:`bar`,value:{name:`union`,raw:`ShareBar | null`,elements:[{name:`ShareBar`},{name:`null`}],required:!1},description:"The progress bar under the status line in the expanded view, or nothing for none. It comes\nfrom `describeShareState` (or `transferBar`), which also says how it is drawn."},{key:`detail`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1},description:`More about the file for the expanded view: its size, its age.`},{key:`thumbnail`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1},description:`A picture of the file, when there is one.`},{key:`dim`,value:{name:`boolean`,required:!1},description:`Drawn fainter: a share that is switched off, a file that is not here.`},{key:`here`,value:{name:`boolean`,required:!1},description:`The file is on this device: a small tick in the text's colour where the state is said, and no word needed.
Off by default. For an app where every shared file is always shared, so "Active" says nothing: a file is
either here (the tick) or it is not (its \`status\` says so).`},{key:`selected`,value:{name:`boolean`,required:!1},description:`Ticked, while the app is letting the user pick several.`},{key:`extra`,value:{name:`Extra`,required:!1}}]}},name:`item`},{type:{name:`number`},name:`size`}],return:{name:`ReactNode`}}},description:``},divider:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`true`,computed:!1}},onMore:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``}}}})))()}function at({items:e,mode:t,onOpen:n,onMore:r,colors:i=M,columns:a=5,renderThumb:o,renderExpanded:s,header:c,empty:l,bottomRoom:u=0,style:d}){let[f,p]=(0,P.useState)(0),m=(0,P.useCallback)(e=>p(e.nativeEvent.layout.width),[]),h=ke(f,{columns:a}),g=t===`grid`;return(0,F.jsx)(_,{style:[st.fill,d],onLayout:m,children:f>0?(0,F.jsx)(ee,{data:e,keyExtractor:e=>e.id,numColumns:g?h.columns:1,columnWrapperStyle:g?{gap:h.gap,paddingHorizontal:h.edge}:void 0,contentContainerStyle:[g?{gap:h.gap+4,paddingTop:h.edge}:null,{paddingBottom:u},e.length===0?st.emptyContent:null],ListHeaderComponent:c?(0,F.jsx)(F.Fragment,{children:c}):void 0,ListEmptyComponent:l?(0,F.jsx)(F.Fragment,{children:l}):void 0,showsVerticalScrollIndicator:!1,renderItem:({item:e,index:a})=>{let c=n?()=>n(e):void 0,l=r?()=>r(e):void 0;return g?(0,F.jsx)($e,{item:e,tile:h.tile,colors:i,onPress:c,onLongPress:l,renderThumb:o}):t===`list`?(0,F.jsx)(Qe,{item:e,index:a,colors:i,onPress:c,onLongPress:l,renderThumb:o}):s?.(e,a)??(0,F.jsx)(et,{item:e,divider:a!==0,colors:i,onPress:c,onLongPress:l,onMore:l,renderThumb:o})}},g?`grid-${h.columns}`:t):null})}function ot(e,t){let[n,r]=(0,P.useState)({items:[],loading:!!t,error:null}),[i,a]=(0,P.useState)(0),o=t?Ne(t):``,s=(0,P.useRef)({reader:e,source:t});s.current={reader:e,source:t},(0,P.useEffect)(()=>{let{reader:e,source:t}=s.current;if(!t){r({items:[],loading:!1,error:null});return}let n=!0,i=()=>{e.list(t).then(e=>{n&&r({items:e,loading:!1,error:null})}).catch(e=>{n&&r(t=>({items:t.items,loading:!1,error:e instanceof Error?e.message:String(e)}))})};r(e=>({...e,loading:!0})),i();let a=e.watch?.(t,i);return()=>{n=!1,a?.()}},[o,i]);let c=(0,P.useCallback)(()=>a(e=>e+1),[]);return{...n,reload:c}}var P,F,st;function ct(){return(ct=e((()=>{P=t(n()),g(),it(),C(),F=v(),st=m.create({fill:{flex:1},emptyContent:{flexGrow:1,justifyContent:`center`}}),at.__docgenInfo={description:``,methods:[],displayName:`FileViews`,props:{items:{required:!0,tsType:{name:`unknown`},description:``},mode:{required:!0,tsType:{name:`union`,raw:`'list' | 'expanded' | 'grid'`,elements:[{name:`literal`,value:`'list'`},{name:`literal`,value:`'expanded'`},{name:`literal`,value:`'grid'`}]},description:``},onOpen:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(item: FileViewItem<Extra>) => void`,signature:{arguments:[{type:{name:`signature`,type:`object`,raw:`{
  id: string;
  name: string;
  kind: FileViewKind;
  /** The one short line about the file's state: "Active", "Downloading 48%", "Sharing 12%". */
  status?: string | null;
  /**
   * The same state in fewer letters, for the grid, where a line holds about a dozen. The grid
   * shows it in place of \`status\` when it is given.
   */
  shortStatus?: string | null;
  tone?: FileTone;
  /**
   * How much of the file has arrived, 0 to 1, and only while it is downloading. This is what
   * draws the pie over the picture. Leave it out for a file that is here, and for an upload.
   */
  download?: number | null;
  /**
   * The progress bar under the status line in the expanded view, or nothing for none. It comes
   * from \`describeShareState\` (or \`transferBar\`), which also says how it is drawn.
   */
  bar?: ShareBar | null;
  /** More about the file for the expanded view: its size, its age. */
  detail?: string | null;
  /** A picture of the file, when there is one. */
  thumbnail?: string | null;
  /** Drawn fainter: a share that is switched off, a file that is not here. */
  dim?: boolean;
  /**
   * The file is on this device: a small tick in the text's colour where the state is said, and no word needed.
   * Off by default. For an app where every shared file is always shared, so "Active" says nothing: a file is
   * either here (the tick) or it is not (its \`status\` says so).
   */
  here?: boolean;
  /** Ticked, while the app is letting the user pick several. */
  selected?: boolean;
  extra?: Extra;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`name`,value:{name:`string`,required:!0}},{key:`kind`,value:{name:`union`,raw:`'image' | 'video' | 'audio' | 'document' | 'folder' | 'file'`,elements:[{name:`literal`,value:`'image'`},{name:`literal`,value:`'video'`},{name:`literal`,value:`'audio'`},{name:`literal`,value:`'document'`},{name:`literal`,value:`'folder'`},{name:`literal`,value:`'file'`}],required:!0}},{key:`status`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1},description:`The one short line about the file's state: "Active", "Downloading 48%", "Sharing 12%".`},{key:`shortStatus`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1},description:"The same state in fewer letters, for the grid, where a line holds about a dozen. The grid\nshows it in place of `status` when it is given."},{key:`tone`,value:{name:`union`,raw:`'plain' | 'good' | 'busy' | 'bad'`,elements:[{name:`literal`,value:`'plain'`},{name:`literal`,value:`'good'`},{name:`literal`,value:`'busy'`},{name:`literal`,value:`'bad'`}],required:!1}},{key:`download`,value:{name:`union`,raw:`number | null`,elements:[{name:`number`},{name:`null`}],required:!1},description:`How much of the file has arrived, 0 to 1, and only while it is downloading. This is what
draws the pie over the picture. Leave it out for a file that is here, and for an upload.`},{key:`bar`,value:{name:`union`,raw:`ShareBar | null`,elements:[{name:`ShareBar`},{name:`null`}],required:!1},description:"The progress bar under the status line in the expanded view, or nothing for none. It comes\nfrom `describeShareState` (or `transferBar`), which also says how it is drawn."},{key:`detail`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1},description:`More about the file for the expanded view: its size, its age.`},{key:`thumbnail`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1},description:`A picture of the file, when there is one.`},{key:`dim`,value:{name:`boolean`,required:!1},description:`Drawn fainter: a share that is switched off, a file that is not here.`},{key:`here`,value:{name:`boolean`,required:!1},description:`The file is on this device: a small tick in the text's colour where the state is said, and no word needed.
Off by default. For an app where every shared file is always shared, so "Active" says nothing: a file is
either here (the tick) or it is not (its \`status\` says so).`},{key:`selected`,value:{name:`boolean`,required:!1},description:`Ticked, while the app is letting the user pick several.`},{key:`extra`,value:{name:`Extra`,required:!1}}]}},name:`item`}],return:{name:`void`}}},description:`A touch on a file.`},onMore:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(item: FileViewItem<Extra>) => void`,signature:{arguments:[{type:{name:`signature`,type:`object`,raw:`{
  id: string;
  name: string;
  kind: FileViewKind;
  /** The one short line about the file's state: "Active", "Downloading 48%", "Sharing 12%". */
  status?: string | null;
  /**
   * The same state in fewer letters, for the grid, where a line holds about a dozen. The grid
   * shows it in place of \`status\` when it is given.
   */
  shortStatus?: string | null;
  tone?: FileTone;
  /**
   * How much of the file has arrived, 0 to 1, and only while it is downloading. This is what
   * draws the pie over the picture. Leave it out for a file that is here, and for an upload.
   */
  download?: number | null;
  /**
   * The progress bar under the status line in the expanded view, or nothing for none. It comes
   * from \`describeShareState\` (or \`transferBar\`), which also says how it is drawn.
   */
  bar?: ShareBar | null;
  /** More about the file for the expanded view: its size, its age. */
  detail?: string | null;
  /** A picture of the file, when there is one. */
  thumbnail?: string | null;
  /** Drawn fainter: a share that is switched off, a file that is not here. */
  dim?: boolean;
  /**
   * The file is on this device: a small tick in the text's colour where the state is said, and no word needed.
   * Off by default. For an app where every shared file is always shared, so "Active" says nothing: a file is
   * either here (the tick) or it is not (its \`status\` says so).
   */
  here?: boolean;
  /** Ticked, while the app is letting the user pick several. */
  selected?: boolean;
  extra?: Extra;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`name`,value:{name:`string`,required:!0}},{key:`kind`,value:{name:`union`,raw:`'image' | 'video' | 'audio' | 'document' | 'folder' | 'file'`,elements:[{name:`literal`,value:`'image'`},{name:`literal`,value:`'video'`},{name:`literal`,value:`'audio'`},{name:`literal`,value:`'document'`},{name:`literal`,value:`'folder'`},{name:`literal`,value:`'file'`}],required:!0}},{key:`status`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1},description:`The one short line about the file's state: "Active", "Downloading 48%", "Sharing 12%".`},{key:`shortStatus`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1},description:"The same state in fewer letters, for the grid, where a line holds about a dozen. The grid\nshows it in place of `status` when it is given."},{key:`tone`,value:{name:`union`,raw:`'plain' | 'good' | 'busy' | 'bad'`,elements:[{name:`literal`,value:`'plain'`},{name:`literal`,value:`'good'`},{name:`literal`,value:`'busy'`},{name:`literal`,value:`'bad'`}],required:!1}},{key:`download`,value:{name:`union`,raw:`number | null`,elements:[{name:`number`},{name:`null`}],required:!1},description:`How much of the file has arrived, 0 to 1, and only while it is downloading. This is what
draws the pie over the picture. Leave it out for a file that is here, and for an upload.`},{key:`bar`,value:{name:`union`,raw:`ShareBar | null`,elements:[{name:`ShareBar`},{name:`null`}],required:!1},description:"The progress bar under the status line in the expanded view, or nothing for none. It comes\nfrom `describeShareState` (or `transferBar`), which also says how it is drawn."},{key:`detail`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1},description:`More about the file for the expanded view: its size, its age.`},{key:`thumbnail`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1},description:`A picture of the file, when there is one.`},{key:`dim`,value:{name:`boolean`,required:!1},description:`Drawn fainter: a share that is switched off, a file that is not here.`},{key:`here`,value:{name:`boolean`,required:!1},description:`The file is on this device: a small tick in the text's colour where the state is said, and no word needed.
Off by default. For an app where every shared file is always shared, so "Active" says nothing: a file is
either here (the tick) or it is not (its \`status\` says so).`},{key:`selected`,value:{name:`boolean`,required:!1},description:`Ticked, while the app is letting the user pick several.`},{key:`extra`,value:{name:`Extra`,required:!1}}]}},name:`item`}],return:{name:`void`}}},description:`A long press on a file (and the more button of the expanded view): the app's menu for it.`},colors:{required:!1,tsType:{name:`signature`,type:`object`,raw:`{
  text: string;
  /** Small text that is not a status: a detail, a name that is dimmed. */
  muted: string;
  /** Status colours, by tone. */
  good: string;
  busy: string;
  bad: string;
  /** The square behind a file that has no picture. */
  tile: string;
  /** The icon on that square. */
  glyph: string;
  /** The hairline between rows of the expanded list. */
  line: string;
  /** Every other line of the list view, like a folder in Finder. */
  stripe: string;
  /** The tick of a chosen file. */
  accent: string;
  onAccent: string;
  /** The progress bar. Left out, it is made from \`busy\` and \`good\`, so it matches the words. */
  bar?: ShareBarColors;
}`,signature:{properties:[{key:`text`,value:{name:`string`,required:!0}},{key:`muted`,value:{name:`string`,required:!0},description:`Small text that is not a status: a detail, a name that is dimmed.`},{key:`good`,value:{name:`string`,required:!0},description:`Status colours, by tone.`},{key:`busy`,value:{name:`string`,required:!0}},{key:`bad`,value:{name:`string`,required:!0}},{key:`tile`,value:{name:`string`,required:!0},description:`The square behind a file that has no picture.`},{key:`glyph`,value:{name:`string`,required:!0},description:`The icon on that square.`},{key:`line`,value:{name:`string`,required:!0},description:`The hairline between rows of the expanded list.`},{key:`stripe`,value:{name:`string`,required:!0},description:`Every other line of the list view, like a folder in Finder.`},{key:`accent`,value:{name:`string`,required:!0},description:`The tick of a chosen file.`},{key:`onAccent`,value:{name:`string`,required:!0}},{key:`bar`,value:{name:`ShareBarColors`,required:!1},description:"The progress bar. Left out, it is made from `busy` and `good`, so it matches the words."}]}},description:``,defaultValue:{value:`{
  text: '#ffffff',
  muted: 'rgba(255,255,255,0.56)',
  good: '#a8cf3a',
  busy: '#f2b84b',
  bad: '#ff6b6b',
  tile: 'rgba(255,255,255,0.09)',
  glyph: 'rgba(255,255,255,0.88)',
  line: 'rgba(255,255,255,0.08)',
  stripe: 'rgba(255,255,255,0.045)',
  accent: '#a8cf3a',
  onAccent: '#111111',
}`,computed:!1}},columns:{required:!1,tsType:{name:`number`},description:`Pictures across in the grid. Five unless the app says otherwise.`,defaultValue:{value:`5`,computed:!1}},renderThumb:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(item: FileViewItem<Extra>, size: number) => ReactNode`,signature:{arguments:[{type:{name:`signature`,type:`object`,raw:`{
  id: string;
  name: string;
  kind: FileViewKind;
  /** The one short line about the file's state: "Active", "Downloading 48%", "Sharing 12%". */
  status?: string | null;
  /**
   * The same state in fewer letters, for the grid, where a line holds about a dozen. The grid
   * shows it in place of \`status\` when it is given.
   */
  shortStatus?: string | null;
  tone?: FileTone;
  /**
   * How much of the file has arrived, 0 to 1, and only while it is downloading. This is what
   * draws the pie over the picture. Leave it out for a file that is here, and for an upload.
   */
  download?: number | null;
  /**
   * The progress bar under the status line in the expanded view, or nothing for none. It comes
   * from \`describeShareState\` (or \`transferBar\`), which also says how it is drawn.
   */
  bar?: ShareBar | null;
  /** More about the file for the expanded view: its size, its age. */
  detail?: string | null;
  /** A picture of the file, when there is one. */
  thumbnail?: string | null;
  /** Drawn fainter: a share that is switched off, a file that is not here. */
  dim?: boolean;
  /**
   * The file is on this device: a small tick in the text's colour where the state is said, and no word needed.
   * Off by default. For an app where every shared file is always shared, so "Active" says nothing: a file is
   * either here (the tick) or it is not (its \`status\` says so).
   */
  here?: boolean;
  /** Ticked, while the app is letting the user pick several. */
  selected?: boolean;
  extra?: Extra;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`name`,value:{name:`string`,required:!0}},{key:`kind`,value:{name:`union`,raw:`'image' | 'video' | 'audio' | 'document' | 'folder' | 'file'`,elements:[{name:`literal`,value:`'image'`},{name:`literal`,value:`'video'`},{name:`literal`,value:`'audio'`},{name:`literal`,value:`'document'`},{name:`literal`,value:`'folder'`},{name:`literal`,value:`'file'`}],required:!0}},{key:`status`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1},description:`The one short line about the file's state: "Active", "Downloading 48%", "Sharing 12%".`},{key:`shortStatus`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1},description:"The same state in fewer letters, for the grid, where a line holds about a dozen. The grid\nshows it in place of `status` when it is given."},{key:`tone`,value:{name:`union`,raw:`'plain' | 'good' | 'busy' | 'bad'`,elements:[{name:`literal`,value:`'plain'`},{name:`literal`,value:`'good'`},{name:`literal`,value:`'busy'`},{name:`literal`,value:`'bad'`}],required:!1}},{key:`download`,value:{name:`union`,raw:`number | null`,elements:[{name:`number`},{name:`null`}],required:!1},description:`How much of the file has arrived, 0 to 1, and only while it is downloading. This is what
draws the pie over the picture. Leave it out for a file that is here, and for an upload.`},{key:`bar`,value:{name:`union`,raw:`ShareBar | null`,elements:[{name:`ShareBar`},{name:`null`}],required:!1},description:"The progress bar under the status line in the expanded view, or nothing for none. It comes\nfrom `describeShareState` (or `transferBar`), which also says how it is drawn."},{key:`detail`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1},description:`More about the file for the expanded view: its size, its age.`},{key:`thumbnail`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1},description:`A picture of the file, when there is one.`},{key:`dim`,value:{name:`boolean`,required:!1},description:`Drawn fainter: a share that is switched off, a file that is not here.`},{key:`here`,value:{name:`boolean`,required:!1},description:`The file is on this device: a small tick in the text's colour where the state is said, and no word needed.
Off by default. For an app where every shared file is always shared, so "Active" says nothing: a file is
either here (the tick) or it is not (its \`status\` says so).`},{key:`selected`,value:{name:`boolean`,required:!1},description:`Ticked, while the app is letting the user pick several.`},{key:`extra`,value:{name:`Extra`,required:!1}}]}},name:`item`},{type:{name:`number`},name:`size`}],return:{name:`ReactNode`}}},description:`The app's own picture for a file; return null to get the standard one.`},renderExpanded:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(item: FileViewItem<Extra>, index: number) => ReactElement | null`,signature:{arguments:[{type:{name:`signature`,type:`object`,raw:`{
  id: string;
  name: string;
  kind: FileViewKind;
  /** The one short line about the file's state: "Active", "Downloading 48%", "Sharing 12%". */
  status?: string | null;
  /**
   * The same state in fewer letters, for the grid, where a line holds about a dozen. The grid
   * shows it in place of \`status\` when it is given.
   */
  shortStatus?: string | null;
  tone?: FileTone;
  /**
   * How much of the file has arrived, 0 to 1, and only while it is downloading. This is what
   * draws the pie over the picture. Leave it out for a file that is here, and for an upload.
   */
  download?: number | null;
  /**
   * The progress bar under the status line in the expanded view, or nothing for none. It comes
   * from \`describeShareState\` (or \`transferBar\`), which also says how it is drawn.
   */
  bar?: ShareBar | null;
  /** More about the file for the expanded view: its size, its age. */
  detail?: string | null;
  /** A picture of the file, when there is one. */
  thumbnail?: string | null;
  /** Drawn fainter: a share that is switched off, a file that is not here. */
  dim?: boolean;
  /**
   * The file is on this device: a small tick in the text's colour where the state is said, and no word needed.
   * Off by default. For an app where every shared file is always shared, so "Active" says nothing: a file is
   * either here (the tick) or it is not (its \`status\` says so).
   */
  here?: boolean;
  /** Ticked, while the app is letting the user pick several. */
  selected?: boolean;
  extra?: Extra;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`name`,value:{name:`string`,required:!0}},{key:`kind`,value:{name:`union`,raw:`'image' | 'video' | 'audio' | 'document' | 'folder' | 'file'`,elements:[{name:`literal`,value:`'image'`},{name:`literal`,value:`'video'`},{name:`literal`,value:`'audio'`},{name:`literal`,value:`'document'`},{name:`literal`,value:`'folder'`},{name:`literal`,value:`'file'`}],required:!0}},{key:`status`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1},description:`The one short line about the file's state: "Active", "Downloading 48%", "Sharing 12%".`},{key:`shortStatus`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1},description:"The same state in fewer letters, for the grid, where a line holds about a dozen. The grid\nshows it in place of `status` when it is given."},{key:`tone`,value:{name:`union`,raw:`'plain' | 'good' | 'busy' | 'bad'`,elements:[{name:`literal`,value:`'plain'`},{name:`literal`,value:`'good'`},{name:`literal`,value:`'busy'`},{name:`literal`,value:`'bad'`}],required:!1}},{key:`download`,value:{name:`union`,raw:`number | null`,elements:[{name:`number`},{name:`null`}],required:!1},description:`How much of the file has arrived, 0 to 1, and only while it is downloading. This is what
draws the pie over the picture. Leave it out for a file that is here, and for an upload.`},{key:`bar`,value:{name:`union`,raw:`ShareBar | null`,elements:[{name:`ShareBar`},{name:`null`}],required:!1},description:"The progress bar under the status line in the expanded view, or nothing for none. It comes\nfrom `describeShareState` (or `transferBar`), which also says how it is drawn."},{key:`detail`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1},description:`More about the file for the expanded view: its size, its age.`},{key:`thumbnail`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1},description:`A picture of the file, when there is one.`},{key:`dim`,value:{name:`boolean`,required:!1},description:`Drawn fainter: a share that is switched off, a file that is not here.`},{key:`here`,value:{name:`boolean`,required:!1},description:`The file is on this device: a small tick in the text's colour where the state is said, and no word needed.
Off by default. For an app where every shared file is always shared, so "Active" says nothing: a file is
either here (the tick) or it is not (its \`status\` says so).`},{key:`selected`,value:{name:`boolean`,required:!1},description:`Ticked, while the app is letting the user pick several.`},{key:`extra`,value:{name:`Extra`,required:!1}}]}},name:`item`},{type:{name:`number`},name:`index`}],return:{name:`union`,raw:`ReactElement | null`,elements:[{name:`ReactElement`},{name:`null`}]}}},description:`The app's own row for the expanded view, when it already has one.`},header:{required:!1,tsType:{name:`ReactNode`},description:`Shown above the files, and scrolls with them.`},empty:{required:!1,tsType:{name:`ReactNode`},description:`Shown when there are no files.`},bottomRoom:{required:!1,tsType:{name:`number`},description:`Room left under the last file, for a toolbar that floats over the list.`,defaultValue:{value:`0`,computed:!1}},style:{required:!1,tsType:{name:`StyleProp`,elements:[{name:`ViewStyle`}],raw:`StyleProp<ViewStyle>`},description:``}}}})))()}function I(e,t){return{...e,status:we(t),shortStatus:we(t,{short:!0}),download:Oe(t),tone:Ee(t),bar:De(t)}}function lt({mode:e,columns:t,compact:n,menu:r,width:a,height:o,onOpen:s,onMore:c}){let[u,d]=(0,L.useState)(e);return(0,L.useEffect)(()=>d(e),[e]),(0,R.jsxs)(_,{style:{width:a,height:o,backgroundColor:`#0f1110`,borderRadius:28,overflow:`hidden`},children:[(0,R.jsxs)(_,{style:{paddingHorizontal:14,paddingTop:18,paddingBottom:10,flexDirection:`row`,alignItems:`center`,justifyContent:`space-between`},children:[(0,R.jsx)(i,{variant:`title`,children:`Files`}),r?(0,R.jsx)(We,{value:u,onChange:d,cover:l,accent:`#a8cf3a`}):(0,R.jsx)(Ve,{value:u,onChange:d,compact:n,accent:`#a8cf3a`,onAccent:`#111`})]}),(0,R.jsx)(at,{items:H,mode:u,columns:t,onOpen:s,onMore:c,bottomRoom:24})]})}function ut({compact:e=!1}){let[t,n]=(0,L.useState)(`expanded`);return(0,R.jsxs)(_,{style:{alignItems:`center`,gap:8},children:[(0,R.jsx)(Ve,{value:t,onChange:n,compact:e,accent:`#a8cf3a`,onAccent:`#111`}),(0,R.jsx)(i,{variant:`caption`,children:e?`one button`:`three buttons`})]})}function dt(){return(0,R.jsx)(_,{style:{flexDirection:`row`,gap:24,flexWrap:`wrap`},children:[`list`,`expanded`,`grid`].map(e=>(0,R.jsx)(_,{style:{width:360,height:420,backgroundColor:`#111`,borderRadius:16,overflow:`hidden`},children:(0,R.jsx)(at,{items:ht,mode:e})},e))})}function ft(){let[e,t]=(0,L.useState)(0),n=(0,L.useMemo)(()=>bt[e]?.[1]??null,[e]),{items:r,loading:a}=ot(yt,n),[o,s]=(0,L.useState)(`grid`);return(0,R.jsxs)(_,{style:{width:390,height:620,backgroundColor:`#0f1110`,borderRadius:28,overflow:`hidden`},children:[(0,R.jsxs)(_,{style:{padding:14,gap:10},children:[(0,R.jsx)(_,{style:{flexDirection:`row`,flexWrap:`wrap`,gap:6},children:bt.map(([n],r)=>(0,R.jsx)(f,{onPress:()=>t(r),style:{paddingHorizontal:10,paddingVertical:6,borderRadius:999,backgroundColor:r===e?`#a8cf3a`:`rgba(255,255,255,0.10)`},children:(0,R.jsx)(i,{variant:`caption`,style:{color:r===e?`#111`:`#fff`},children:n})},n))}),(0,R.jsxs)(_,{style:{flexDirection:`row`,alignItems:`center`,justifyContent:`space-between`},children:[(0,R.jsx)(i,{variant:`caption`,children:a?`Reading…`:`${r.length} files`}),(0,R.jsx)(Ve,{value:o,onChange:s,accent:`#a8cf3a`,onAccent:`#111`,size:28})]})]}),(0,R.jsx)(at,{items:r,mode:o})]})}var L,R,pt,z,B,V,H,mt,U,W,G,K,q,J,Y,ht,X,gt,Z,_t,Q,vt,yt,bt,$,xt;function St(){return(St=e((()=>{L=t(n()),g(),r(),le(),_e(),he(),ge(),fe(),b(),x(),Be(),it(),T(),ct(),Ye(),Ue(),C(),R=v(),{fn:pt}=__STORYBOOK_MODULE_TEST__,z=se({kind:`paused`,percent:61}),B=(e,t=!1)=>({direction:`up`,percent:e,done:t}),V=(e,t=!1)=>({direction:`down`,percent:e,done:t}),H=[I({id:`a`,name:`Harbour at dusk.mp4`,kind:`video`,thumbnail:de,detail:`1.2 GB`},V(37)),I({id:`b`,name:`Ridge photo.jpg`,kind:`image`,thumbnail:me,detail:`4.1 MB`},B(12)),I({id:`c`,name:`Ember (album).m4a`,kind:`audio`,thumbnail:ve,detail:`9.8 MB`},B(100,!0)),I({id:`d`,name:`Lease agreement 2026 signed copy.pdf`,kind:`document`,detail:`310 KB`},V(100,!0)),I({id:`e`,name:`Interview take 3.mov`,kind:`video`,detail:`842 MB`},V(4)),I({id:`f`,name:`Harbour.jpg`,kind:`image`,thumbnail:pe,detail:`2.6 MB`},V(100,!0)),I({id:`g`,name:`Family photos`,kind:`folder`,detail:`12 files`},B(100,!0)),I({id:`h`,name:`Test tone.m4a`,kind:`audio`,detail:`120 KB`},V(88)),{id:`i`,name:`backup-2026-11.zip`,kind:`file`,status:z.label,shortStatus:z.shortLabel,tone:z.tone,bar:z.bar,download:.61,detail:`3.4 GB`},I({id:`j`,name:`Notes.txt`,kind:`document`,detail:`2 KB`},V(100,!0)),{id:`k`,name:`Old share.mp4`,kind:`video`,status:`Off`,dim:!0,detail:`75 MB`},I({id:`l`,name:`Dawn.png`,kind:`image`,thumbnail:me,detail:`6.0 MB`},B(64))],mt={title:`FileViews`,tags:[`use/files/browsing`,`project/peardrop`],component:lt,parameters:{layout:`centered`,docs:{description:{component:`The same files shown three ways: a tight **list** (like a folder in Finder), the roomy **expanded** list, and a **grid** of five across. One switcher chooses; every view draws from the same file record, so nothing is lost by switching. A file that is still arriving has a **pie** over its picture; an upload says how far it is in its status line ("Uploading 12%", then "Sharing").`}}},argTypes:{mode:{control:`inline-radio`,options:[`list`,`expanded`,`grid`]},columns:{control:{type:`number`,min:2,max:8},description:`Pictures across in the grid.`},compact:{control:`boolean`,description:`One button that steps through the views.`},menu:{control:`boolean`,description:`One button that drops a list of the views.`},width:{control:{type:`number`,min:320,max:820}},height:{control:{type:`number`,min:480,max:960}}},args:{mode:`expanded`,columns:5,compact:!1,menu:!1,width:390,height:760,onOpen:pt(),onMore:pt()}},U={},W={args:{mode:`list`}},G={args:{mode:`expanded`}},K={args:{mode:`grid`}},q={args:{mode:`expanded`,menu:!0}},J={args:{mode:`grid`,compact:!0}},Y={parameters:{layout:`padded`},render:()=>(0,R.jsxs)(ue,{children:[(0,R.jsx)(S,{title:`The three views, at the sizes they are used`,className:`gap-8`,children:[16,20,24,32,48].map(e=>(0,R.jsxs)(_,{style:{alignItems:`center`,gap:8},children:[(0,R.jsxs)(_,{style:{flexDirection:`row`,gap:e*.6,alignItems:`center`},children:[(0,R.jsx)(w,{name:`view-list`,size:e}),(0,R.jsx)(w,{name:`view-expanded`,size:e}),(0,R.jsx)(w,{name:`view-grid`,size:e})]}),(0,R.jsxs)(i,{variant:`caption`,children:[e,` pt`]})]},e))}),(0,R.jsxs)(S,{title:`The switcher`,className:`gap-8`,children:[(0,R.jsx)(ut,{}),(0,R.jsx)(ut,{compact:!0})]}),(0,R.jsx)(S,{title:`Every file view icon`,className:`gap-5`,children:Le.map(e=>(0,R.jsxs)(_,{style:{width:96,alignItems:`center`,gap:8},children:[(0,R.jsx)(w,{name:e,size:32}),(0,R.jsx)(i,{variant:`caption`,children:e})]},e))}),(0,R.jsx)(S,{title:`Player icons redrawn in this round`,className:`gap-8`,children:[`speed`,`turn-auto`].map(e=>(0,R.jsxs)(_,{style:{alignItems:`center`,gap:8},children:[(0,R.jsxs)(_,{style:{flexDirection:`row`,gap:18,alignItems:`center`},children:[(0,R.jsx)(ie,{name:e,size:20}),(0,R.jsx)(ie,{name:e,size:32}),(0,R.jsx)(ie,{name:e,size:64})]}),(0,R.jsx)(i,{variant:`caption`,children:e===`speed`?`speed (the rabbit, in profile)`:`turn-auto (even arrow head)`})]},e))})]})},ht=[{id:`h1`,name:`Harbour at dusk.mp4`,kind:`video`,thumbnail:de,detail:`1.2 GB · Ana · 14:02`,here:!0},{id:`h2`,name:`app-spaces-standard.md`,kind:`document`,detail:`14 KB · Sam · 13:40`,here:!0},I({id:`h3`,name:`Ridge photo.jpg`,kind:`image`,detail:`4.1 MB · Ana · 13:12`},V(48)),{id:`h4`,name:`transfer-speeds.csv`,kind:`document`,detail:`88 KB · Ana · 12:51`,status:`Not downloaded`,tone:`plain`},{id:`h5`,name:`old-build.zip`,kind:`file`,detail:`212 MB · Sam · Monday`,status:`Not downloaded`,tone:`plain`,dim:!0}],X={parameters:{layout:`padded`},render:()=>(0,R.jsx)(dt,{})},gt=[0,12,37,62,88],Z={parameters:{layout:`padded`},render:()=>(0,R.jsxs)(ue,{children:[[[`Grid tile`,66],[`Expanded row`,48],[`List line`,24]].map(([e,t])=>(0,R.jsxs)(S,{title:`${e} (${t} pt)`,className:`gap-5`,children:[gt.map(e=>(0,R.jsxs)(_,{style:{alignItems:`center`,gap:6},children:[(0,R.jsx)(A,{item:{id:String(e),name:`a.jpg`,kind:`image`,thumbnail:pe,download:e/100},size:t}),(0,R.jsxs)(i,{variant:`caption`,children:[e,`%`]})]},e)),(0,R.jsxs)(_,{style:{alignItems:`center`,gap:6},children:[(0,R.jsx)(A,{item:{id:`x`,name:`a.mov`,kind:`video`,download:.5},size:t}),(0,R.jsx)(i,{variant:`caption`,children:`no picture`})]}),(0,R.jsxs)(_,{style:{alignItems:`center`,gap:6},children:[(0,R.jsx)(A,{item:{id:`y`,name:`a.jpg`,kind:`image`,thumbnail:pe},size:t}),(0,R.jsx)(i,{variant:`caption`,children:`arrived`})]})]},e)),(0,R.jsx)(S,{title:`By itself, over anything an app draws`,children:(0,R.jsx)(_,{style:{width:120,height:120,borderRadius:24,backgroundColor:`#35508a`},children:(0,R.jsx)(Re,{fraction:.7,size:120,radius:24})})})]})},_t=[[`Giving a file, 12% sent`,B(12)],[`Giving a file, all of it sent`,B(100,!0)],[`Taking a file, 12% here`,V(12)],[`Taking a file, all of it here`,V(100,!0)],[`Taking a file, size not known yet`,{direction:`down`,percent:null,done:!1}]],Q={parameters:{layout:`padded`},render:()=>(0,R.jsx)(ue,{width:460,children:_t.map(([e,t])=>(0,R.jsxs)(_,{style:{flexDirection:`row`,justifyContent:`space-between`,gap:24},children:[(0,R.jsx)(i,{variant:`caption`,children:e}),(0,R.jsx)(i,{children:we(t)})]},e))})},vt={"disk:/Downloads":H.filter(e=>e.download==null).slice(0,6),"hyperdrive:9f3c…e21a":H.slice(0,5),"pearcore:space-family":H.slice(5,10)},yt={list:e=>new Promise(t=>{let n=e.from===`disk`?`disk:${e.folder}`:`${e.network}:${e.key}`;setTimeout(()=>t(vt[n]??[]),350)})},bt=[[`A folder on this device`,{from:`disk`,folder:`/Downloads`}],[`A Hyperdrive key`,{from:`key`,key:`9f3c…e21a`,network:`hyperdrive`}],[`A pearcore space`,{from:`key`,key:`space-family`,network:`pearcore`}]],$={render:()=>(0,R.jsx)(ft,{})},xt=[`Playground`,`List`,`Expanded`,`Grid`,`DropDown`,`OneButton`,`Icons`,`OnThisDevice`,`DownloadingPie`,`StatusWording`,`FromAPlace`],U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{}`,...U.parameters?.docs?.source},description:{story:`Press the three icons at the top right to change the view.`,...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  args: {
    mode: 'list'
  }
}`,...W.parameters?.docs?.source},description:{story:`One tight line for each file: a small picture, the name, the state.`,...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  args: {
    mode: 'expanded'
  }
}`,...G.parameters?.docs?.source},description:{story:`The roomy list. PearDrop keeps its own row here; this is the row other apps start from.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  args: {
    mode: 'grid'
  }
}`,...K.parameters?.docs?.source},description:{story:`Five across, with the name and the state in two small lines under each picture.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  args: {
    mode: 'expanded',
    menu: true
  }
}`,...q.parameters?.docs?.source},description:{story:`One button for a toolbar that needs its width: press it and the views drop down in a short list. PearDrop uses this.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  args: {
    mode: 'grid',
    compact: true
  }
}`,...J.parameters?.docs?.source},description:{story:`Where a toolbar has no room for three buttons: one, which steps to the next view.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  parameters: {
    layout: 'padded'
  },
  render: () => <Column>
      <Showcase title="The three views, at the sizes they are used" className="gap-8">
        {([16, 20, 24, 32, 48] as const).map(size => <View key={size} style={{
        alignItems: 'center',
        gap: 8
      }}>
            <View style={{
          flexDirection: 'row',
          gap: size * 0.6,
          alignItems: 'center'
        }}>
              <FileViewIcon name="view-list" size={size} />
              <FileViewIcon name="view-expanded" size={size} />
              <FileViewIcon name="view-grid" size={size} />
            </View>
            <Text variant="caption">{size} pt</Text>
          </View>)}
      </Showcase>
      <Showcase title="The switcher" className="gap-8">
        <SwitcherDemo />
        <SwitcherDemo compact />
      </Showcase>
      <Showcase title="Every file view icon" className="gap-5">
        {fileViewIconNames.map(name => <View key={name} style={{
        width: 96,
        alignItems: 'center',
        gap: 8
      }}>
            <FileViewIcon name={name} size={32} />
            <Text variant="caption">{name}</Text>
          </View>)}
      </Showcase>
      <Showcase title="Player icons redrawn in this round" className="gap-8">
        {(['speed', 'turn-auto'] as const).map(name => <View key={name} style={{
        alignItems: 'center',
        gap: 8
      }}>
            <View style={{
          flexDirection: 'row',
          gap: 18,
          alignItems: 'center'
        }}>
              <PlayerIcon name={name} size={20} />
              <PlayerIcon name={name} size={32} />
              <PlayerIcon name={name} size={64} />
            </View>
            <Text variant="caption">
              {name === 'speed' ? 'speed (the rabbit, in profile)' : 'turn-auto (even arrow head)'}
            </Text>
          </View>)}
      </Showcase>
    </Column>
}`,...Y.parameters?.docs?.source},description:{story:`The icons of the views, the icons that stand in for a file with no picture, and the two player icons redrawn with them.`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  parameters: {
    layout: 'padded'
  },
  render: () => <OnThisDeviceDemo />
}`,...X.parameters?.docs?.source},description:{story:"`here`: a small tick for a file that is on this device, in place of a word.",...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  parameters: {
    layout: 'padded'
  },
  render: () => <Column>
      {([['Grid tile', 66], ['Expanded row', 48], ['List line', 24]] as const).map(([title, size]) => <Showcase key={title} title={\`\${title} (\${size} pt)\`} className="gap-5">
          {PIE_STEPS.map(percent => <View key={percent} style={{
        alignItems: 'center',
        gap: 6
      }}>
              <FileThumb item={{
          id: String(percent),
          name: 'a.jpg',
          kind: 'image',
          thumbnail: photoHarbor,
          download: percent / 100
        }} size={size} />
              <Text variant="caption">{percent}%</Text>
            </View>)}
          <View style={{
        alignItems: 'center',
        gap: 6
      }}>
            <FileThumb item={{
          id: 'x',
          name: 'a.mov',
          kind: 'video',
          download: 0.5
        }} size={size} />
            <Text variant="caption">no picture</Text>
          </View>
          <View style={{
        alignItems: 'center',
        gap: 6
      }}>
            <FileThumb item={{
          id: 'y',
          name: 'a.jpg',
          kind: 'image',
          thumbnail: photoHarbor
        }} size={size} />
            <Text variant="caption">arrived</Text>
          </View>
        </Showcase>)}
      <Showcase title="By itself, over anything an app draws">
        <View style={{
        width: 120,
        height: 120,
        borderRadius: 24,
        backgroundColor: '#35508a'
      }}>
          <DownloadPie fraction={0.7} size={120} radius={24} />
        </View>
      </Showcase>
    </Column>
}`,...Z.parameters?.docs?.source},description:{story:`The pie over a file that is arriving, at the sizes of the three views. An upload never has one.`,...Z.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  parameters: {
    layout: 'padded'
  },
  render: () => <Column width={460}>
      {WORDING.map(([what, reading]) => <View key={what} style={{
      flexDirection: 'row',
      justifyContent: 'space-between',
      gap: 24
    }}>
          <Text variant="caption">{what}</Text>
          <Text>{transferStatus(reading)}</Text>
        </View>)}
    </Column>
}`,...Q.parameters?.docs?.source},description:{story:`The status line is one state at a time, never a chain of them.`,...Q.parameters?.docs?.description}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  render: () => <FromAPlaceDemo />
}`,...$.parameters?.docs?.source},description:{story:"The views do not care where files come from. An app writes one reader for each kind of place\n(a folder, a Hyperdrive key, a pearcore space) and `useFileItems` keeps the list current.",...$.parameters?.docs?.description}}}})))()}St();export{Z as DownloadingPie,q as DropDown,G as Expanded,$ as FromAPlace,K as Grid,Y as Icons,W as List,X as OnThisDevice,J as OneButton,U as Playground,Q as StatusWording,xt as __namedExportsOrder,mt as default};