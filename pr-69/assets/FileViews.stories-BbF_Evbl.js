import{n as e,o as t}from"./rolldown-runtime-BCiCTKAo.js";import{t as n}from"./react-BWPDF9mI.js";import{n as r,t as i}from"./Text-Dx0yNE9v.js";import{a,r as o,s,t as c}from"./Icon-C5bmVbqB.js";import{Et as l,I as u,R as ee,V as d,_t as f,ht as p,lt as te,rt as m,tt as h,w as g}from"./iframe-JdloxNHh.js";import{d as ne,n as _,s as re,t as ie}from"./module-Bl1vGIs8.js";import{n as ae,t as oe}from"./AppModal-eOfjeMt6.js";import{n as v,t as y}from"./PlayerIcon-Dm0DEnvm.js";import{i as se,n as ce,r as le}from"./shareState-QHm8DpNI.js";import{a as ue,c as de,d as fe,f as pe,h as me,i as he,l as b,m as ge,n as _e,o as ve,p as ye,r as be,s as xe,t as Se,u as Ce}from"./fileViewLogic-BR05IYm8.js";import{n as we,t as Te}from"./ShareProgressBar-BHpia09J.js";import{i as Ee,n as x,t as De}from"./helpers-CXpwVDph.js";import{n as Oe,t as ke}from"./video-dusk-BP8JZpOW.js";import{i as Ae,n as je,r as Me,t as Ne}from"./photo-ridge-BJu2UWUk.js";import{n as Pe,t as Fe}from"./album-ember-CCE21bhd.js";function S({name:e,size:t=24,color:n=`#fff`}){return(0,Ie.jsx)(c,{name:`file-${e}`,size:t,color:n})}var Ie,Le;function C(){return(C=e((()=>{n(),o(),s(),Ie=g(),Le=a.filter(e=>e.startsWith(`file-`)).map(e=>e.slice(5)),S.__docgenInfo={description:``,methods:[],displayName:`FileViewIcon`,props:{name:{required:!0,tsType:{name:`unknown`},description:``},size:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`24`,computed:!1}},color:{required:!1,tsType:{name:`string`},description:``,defaultValue:{value:`'#fff'`,computed:!1}}}}})))()}function Re({fraction:e,size:t,radius:n=0,color:r=`#fff`}){let i=t/2,a=Math.max(5,t*.29),o=Math.max(1.25,t*.035),s=Math.max(1,a-o*1.9),c=fe(e,s,i,i);return(0,w.jsx)(p,{style:[ze.cover,{borderRadius:n}],pointerEvents:`none`,accessibilityRole:`progressbar`,accessibilityLabel:`Downloading`,accessibilityValue:{min:0,max:100,now:Math.round(Math.min(1,Math.max(0,e))*100)},children:(0,w.jsxs)(ne,{width:t,height:t,viewBox:`0 0 ${t} ${t}`,children:[(0,w.jsx)(_,{cx:i,cy:i,r:a,stroke:r,strokeWidth:o,fill:`none`,opacity:.95}),c?(0,w.jsx)(re,{d:c,fill:r,opacity:.95}):null]})})}var w,ze;function Be(){return(Be=e((()=>{n(),u(),ie(),b(),w=g(),ze=l.create({cover:{position:`absolute`,top:0,right:0,bottom:0,left:0,overflow:`hidden`,backgroundColor:`rgba(0,0,0,0.52)`,alignItems:`center`,justifyContent:`center`}}),Re.__docgenInfo={description:``,methods:[],displayName:`DownloadPie`,props:{fraction:{required:!0,tsType:{name:`number`},description:`How much has arrived, 0 to 1.`},size:{required:!0,tsType:{name:`number`},description:`The side of the square it covers.`},radius:{required:!1,tsType:{name:`number`},description:`The corner of the picture underneath, so the dimming does not spill past it.`,defaultValue:{value:`0`,computed:!1}},color:{required:!1,tsType:{name:`string`},description:``,defaultValue:{value:`'#fff'`,computed:!1}}}}})))()}function T({value:e,onChange:t,modes:n,compact:r=!1,size:i=32,color:a=`rgba(255,255,255,0.72)`,accent:o=`#fff`,onAccent:s=`#111`,track:c=`rgba(255,255,255,0.10)`,style:l}){let u=he(n),ee=Math.round(i*.56),f=Math.round(i*.28);if(r){let r=u.find(t=>t.value===e)??u[0];return r?(0,E.jsx)(d,{style:[Ve.one,{width:i+6,height:i+6,borderRadius:f+3,backgroundColor:c},l],onPress:()=>t(Ce(e,n)),accessibilityRole:`button`,accessibilityLabel:`${r.label}. Change view`,hitSlop:6,children:(0,E.jsx)(S,{name:r.icon,size:ee,color:a})}):null}return(0,E.jsx)(p,{style:[Ve.strip,{borderRadius:f+3,backgroundColor:c},l],accessibilityRole:`tablist`,children:u.map(n=>{let r=n.value===e;return(0,E.jsx)(d,{style:[Ve.button,{width:i,height:i,borderRadius:f},r&&{backgroundColor:o}],onPress:()=>t(n.value),accessibilityRole:`tab`,accessibilityLabel:n.label,accessibilityState:{selected:r},"aria-selected":r,hitSlop:{top:6,bottom:6},children:(0,E.jsx)(S,{name:n.icon,size:ee,color:r?s:a})},n.value)})})}var E,Ve;function He(){return(He=e((()=>{n(),u(),C(),b(),E=g(),Ve=l.create({strip:{flexDirection:`row`,padding:3,gap:2,alignSelf:`flex-start`},button:{alignItems:`center`,justifyContent:`center`},one:{alignItems:`center`,justifyContent:`center`}}),T.__docgenInfo={description:``,methods:[],displayName:`ViewSwitcher`,props:{value:{required:!0,tsType:{name:`union`,raw:`'list' | 'expanded' | 'grid'`,elements:[{name:`literal`,value:`'list'`},{name:`literal`,value:`'expanded'`},{name:`literal`,value:`'grid'`}]},description:``},onChange:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(mode: FileViewMode) => void`,signature:{arguments:[{type:{name:`union`,raw:`'list' | 'expanded' | 'grid'`,elements:[{name:`literal`,value:`'list'`},{name:`literal`,value:`'expanded'`},{name:`literal`,value:`'grid'`}]},name:`mode`}],return:{name:`void`}}},description:``},modes:{required:!1,tsType:{name:`unknown`},description:`The views this app offers. All of them when left out.`},compact:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`false`,computed:!1}},size:{required:!1,tsType:{name:`number`},description:`The side of one button.`,defaultValue:{value:`32`,computed:!1}},color:{required:!1,tsType:{name:`string`},description:`The colour of an icon that is not chosen.`,defaultValue:{value:`'rgba(255,255,255,0.72)'`,computed:!1}},accent:{required:!1,tsType:{name:`string`},description:`The colour behind the chosen icon.`,defaultValue:{value:`'#fff'`,computed:!1}},onAccent:{required:!1,tsType:{name:`string`},description:`The colour of the chosen icon, on the accent.`,defaultValue:{value:`'#111'`,computed:!1}},track:{required:!1,tsType:{name:`string`},description:`The colour of the strip the buttons sit on.`,defaultValue:{value:`'rgba(255,255,255,0.10)'`,computed:!1}},style:{required:!1,tsType:{name:`StyleProp`,elements:[{name:`ViewStyle`}],raw:`StyleProp<ViewStyle>`},description:``}}}})))()}function Ue({value:e,onChange:t,modes:n,cover:r,size:i=38,color:a=`#fff`,quiet:o=`rgba(255,255,255,0.62)`,accent:s=`#fff`,track:c=`rgba(255,255,255,0.10)`,surface:l=`rgb(28,28,30)`,base:u,line:f=`rgba(255,255,255,0.18)`,style:te,iconsOnly:m}){let g=m?56:O,ne=he(n),_=ne.find(t=>t.value===e)??ne[0],re=(0,We.useRef)(null),[ie,ae]=(0,We.useState)(null),oe=ee(),v=(0,We.useCallback)(()=>ae(null),[]);if(!_)return null;let y=ie!==null,se=()=>{if(y)return v();if(!r||!re.current)return ae({x:0,y:0,width:0,height:i});re.current.measureInWindow((e,t,n,r)=>ae({x:e,y:t,width:n,height:r}))},ce=(0,D.jsxs)(p,{style:[k.list,{backgroundColor:u??l,borderColor:f}],accessibilityRole:`menu`,onStartShouldSetResponder:()=>!0,children:[u?(0,D.jsx)(p,{style:[k.wash,{backgroundColor:l}],pointerEvents:`none`}):null,ne.map(n=>{let r=n.value===e;return(0,D.jsxs)(d,{style:({pressed:e})=>[m?k.cell:k.line,m&&r&&{backgroundColor:f},e&&{backgroundColor:f}],onPress:()=>{v(),r||t(n.value)},accessibilityRole:`menuitem`,accessibilityLabel:n.label,accessibilityState:{selected:r},children:[(0,D.jsx)(S,{name:n.icon,size:m?22:18,color:r?s:o}),m?null:(0,D.jsx)(h,{style:[k.name,{color:r?s:a}],numberOfLines:1,children:n.name}),r&&!m?(0,D.jsx)(S,{name:`tick`,size:15,color:s}):null]},n.value)})]}),le=ie?me(ie,oe.width,g):null;return(0,D.jsxs)(p,{style:k.wrap,children:[(0,D.jsxs)(d,{ref:re,style:[k.button,{height:i,borderRadius:Math.round(i*.27),backgroundColor:c},te],onPress:se,accessibilityRole:`button`,accessibilityLabel:`${_.label}. Change view`,accessibilityState:{expanded:y},hitSlop:4,children:[(0,D.jsx)(S,{name:_.icon,size:Math.round(i*.47),color:a}),(0,D.jsx)(S,{name:`caret`,size:Math.round(i*.29),color:o})]}),r?(0,D.jsxs)(r,{visible:y,transparent:!0,animationType:`fade`,statusBarTranslucent:!0,onRequestClose:v,children:[(0,D.jsx)(d,{style:k.cover,onPress:v,accessibilityRole:`button`,accessibilityLabel:`Close view list`}),le?(0,D.jsx)(p,{style:[k.placed,{width:g},le],children:ce}):null]}):y?(0,D.jsx)(p,{style:[k.inPlace,{top:i+6,width:g}],children:ce}):null]})}var We,D,O,Ge,Ke,qe,k;function Je(){return(Je=e((()=>{We=t(n()),u(),C(),b(),D=g(),O=168,Ge=42,Ke=5,qe=46,k=l.create({wrap:{zIndex:30},button:{minWidth:44,paddingHorizontal:9,flexDirection:`row`,alignItems:`center`,justifyContent:`center`,gap:3},cover:{position:`absolute`,top:0,right:0,bottom:0,left:0},placed:{position:`absolute`,width:O},inPlace:{position:`absolute`,right:0,width:O,zIndex:30},list:{borderRadius:14,borderWidth:l.hairlineWidth*2,paddingVertical:Ke,overflow:`hidden`,shadowColor:`#000`,shadowOpacity:.35,shadowRadius:14,shadowOffset:{width:0,height:6},elevation:12},wash:{position:`absolute`,top:0,right:0,bottom:0,left:0},line:{height:Ge,paddingHorizontal:13,flexDirection:`row`,alignItems:`center`,gap:11},name:{flex:1,fontSize:15,fontWeight:`600`},cell:{width:qe,height:qe,marginHorizontal:Ke,marginVertical:1,borderRadius:11,alignItems:`center`,justifyContent:`center`}}),Ue.__docgenInfo={description:``,methods:[],displayName:`ViewMenu`,props:{value:{required:!0,tsType:{name:`union`,raw:`'list' | 'expanded' | 'grid'`,elements:[{name:`literal`,value:`'list'`},{name:`literal`,value:`'expanded'`},{name:`literal`,value:`'grid'`}]},description:``},onChange:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(mode: FileViewMode) => void`,signature:{arguments:[{type:{name:`union`,raw:`'list' | 'expanded' | 'grid'`,elements:[{name:`literal`,value:`'list'`},{name:`literal`,value:`'expanded'`},{name:`literal`,value:`'grid'`}]},name:`mode`}],return:{name:`void`}}},description:``},modes:{required:!1,tsType:{name:`unknown`},description:`The views this app offers. All of them when left out.`},cover:{required:!1,tsType:{name:`ComponentType`,elements:[{name:`signature`,type:`object`,raw:`{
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
the list show through the list.`},line:{required:!1,tsType:{name:`string`},description:`The edge of the list.`,defaultValue:{value:`'rgba(255,255,255,0.18)'`,computed:!1}},style:{required:!1,tsType:{name:`StyleProp`,elements:[{name:`ViewStyle`}],raw:`StyleProp<ViewStyle>`},description:`The button's own shape, to match the buttons beside it.`},iconsOnly:{required:!1,tsType:{name:`boolean`},description:`The list as a column of icons with no names: the icon is enough once the button has been pressed once (the owner,
2026-12-05: "I don't even think we need the text, just a vertical set of icons"). The names stay for screen
readers.`}}}})))()}function Ye(e,t){return e===`good`?t.good:e===`busy`?t.busy:e===`bad`?t.bad:t.muted}function Xe(e){return e.bar??se({busy:e.busy,good:e.good})}function A({item:e,size:t,radius:n=Math.round(t*.2),colors:r=M,renderThumb:i}){let a=i?i(e,t):null,o=Math.max(14,Math.round(t*.3));return(0,j.jsxs)(p,{style:{width:t,height:t},children:[(0,j.jsxs)(p,{style:[N.thumb,{width:t,height:t,borderRadius:n,backgroundColor:r.tile}],children:[a??(e.thumbnail?(0,j.jsx)(m,{source:{uri:e.thumbnail},style:N.cover,resizeMode:`cover`}):(0,j.jsx)(S,{name:tt[e.kind],size:Math.round(t*.58),color:r.glyph})),e.download==null?null:(0,j.jsx)(Re,{fraction:e.download,size:t,radius:n})]}),e.selected?(0,j.jsx)(p,{style:[N.tick,{width:o,height:o,borderRadius:o/2,backgroundColor:r.accent}],children:(0,j.jsx)(S,{name:`tick`,size:Math.round(o*.62),color:r.onAccent})}):null]})}function Ze({item:e,index:t,colors:n=M,onPress:r,onLongPress:i,renderThumb:a}){return(0,j.jsxs)(d,{style:[N.listRow,t%2==1&&{backgroundColor:n.stripe},e.dim&&N.dim],onPress:r,onLongPress:i,accessibilityRole:e.selected==null?`button`:`checkbox`,accessibilityState:e.selected==null?void 0:{checked:e.selected},accessibilityLabel:nt(e),children:[(0,j.jsx)(A,{item:e,size:24,radius:5,colors:n,renderThumb:a}),(0,j.jsx)(h,{style:[N.listName,{color:n.text}],numberOfLines:1,ellipsizeMode:`middle`,maxFontSizeMultiplier:1.2,children:e.name}),e.status?(0,j.jsx)(h,{style:[N.listStatus,{color:Ye(e.tone,n)}],numberOfLines:1,maxFontSizeMultiplier:1.2,children:e.status}):null,e.here?(0,j.jsx)(S,{name:`tick`,size:et,color:n.text}):null]})}function Qe({item:e,tile:t,colors:n=M,onPress:r,onLongPress:i,renderThumb:a}){let o=de(t),s=e.shortStatus??e.status??` `,c=f.OS===`web`?ve(s,t+8,o.status):o.status;return(0,j.jsxs)(d,{style:[{width:t},e.dim&&N.dim],onPress:r,onLongPress:i,accessibilityRole:e.selected==null?`button`:`checkbox`,accessibilityState:e.selected==null?void 0:{checked:e.selected},accessibilityLabel:nt(e),children:[(0,j.jsx)(A,{item:e,size:t,colors:n,renderThumb:a}),(0,j.jsx)(h,{style:[N.gridName,{color:n.text,fontSize:o.name,lineHeight:o.nameLine}],numberOfLines:1,ellipsizeMode:`middle`,maxFontSizeMultiplier:1.15,children:e.name}),e.here&&!(e.shortStatus??e.status)?(0,j.jsx)(p,{style:[N.gridHere,{height:o.statusLine}],children:(0,j.jsx)(S,{name:`tick`,size:Math.round(o.status),color:n.text})}):(0,j.jsx)(h,{style:[N.gridStatus,{color:Ye(e.tone,n),fontSize:c,lineHeight:o.statusLine}],numberOfLines:1,adjustsFontSizeToFit:!0,minimumFontScale:Se,maxFontSizeMultiplier:1.15,children:s})]})}function $e({item:e,divider:t=!0,colors:n=M,onPress:r,onLongPress:i,onMore:a,renderThumb:o}){let s=e.status??e.detail??``,c=s?(0,j.jsxs)(h,{style:[N.expandedUnder,e.here&&N.expandedUnderBeside,{color:n.muted}],numberOfLines:1,children:[e.status?(0,j.jsx)(h,{style:{color:Ye(e.tone,n)},children:e.status}):null,e.status&&e.detail?` · ${e.detail}`:e.status?null:s]}):null;return(0,j.jsxs)(p,{style:[N.expandedOuter,t&&{borderTopWidth:l.hairlineWidth,borderTopColor:n.line},e.dim&&N.dim],children:[(0,j.jsxs)(d,{style:N.expandedRow,onPress:r,onLongPress:i,accessibilityRole:e.selected==null?`button`:`checkbox`,accessibilityState:e.selected==null?void 0:{checked:e.selected},accessibilityLabel:nt(e),children:[(0,j.jsx)(A,{item:e,size:48,radius:10,colors:n,renderThumb:o}),(0,j.jsxs)(p,{style:N.expandedText,children:[(0,j.jsx)(h,{style:[N.expandedName,{color:n.text}],numberOfLines:1,ellipsizeMode:`middle`,children:e.name}),e.here?(0,j.jsxs)(p,{style:N.expandedHere,children:[(0,j.jsx)(S,{name:`tick`,size:et,color:n.text}),c]}):c,e.bar?(0,j.jsx)(Te,{value:e.bar.value,look:e.bar.look,colors:Xe(n),style:N.expandedBar}):null]})]}),a?(0,j.jsx)(d,{style:N.more,onPress:a,hitSlop:8,accessibilityRole:`button`,accessibilityLabel:`More options for ${e.name}`,children:(0,j.jsx)(S,{name:`more`,size:20,color:n.muted})}):null]})}var j,M,et,tt,nt,N;function rt(){return(rt=e((()=>{n(),u(),we(),le(),Be(),C(),b(),j=g(),M={text:`#ffffff`,muted:`rgba(255,255,255,0.56)`,good:`#a8cf3a`,busy:`#f2b84b`,bad:`#ff6b6b`,tile:`rgba(255,255,255,0.09)`,glyph:`rgba(255,255,255,0.88)`,line:`rgba(255,255,255,0.08)`,stripe:`rgba(255,255,255,0.045)`,accent:`#a8cf3a`,onAccent:`#111111`},et=13,tt={image:`kind-image`,video:`kind-video`,audio:`kind-audio`,document:`kind-document`,folder:`kind-folder`,file:`kind-file`},nt=ue,N=l.create({thumb:{overflow:`hidden`,alignItems:`center`,justifyContent:`center`},cover:{position:`absolute`,top:0,right:0,bottom:0,left:0,width:`100%`,height:`100%`},tick:{position:`absolute`,right:-3,bottom:-3,alignItems:`center`,justifyContent:`center`},dim:{opacity:.55},listRow:{height:40,paddingHorizontal:14,flexDirection:`row`,alignItems:`center`,gap:10},listName:{flex:1,fontSize:14,fontWeight:`500`},listStatus:{maxWidth:`44%`,fontSize:12,fontWeight:`500`,textAlign:`right`},gridName:{marginTop:5,marginHorizontal:-4,fontWeight:`600`,textAlign:`center`},gridHere:{alignItems:`center`,justifyContent:`center`},gridStatus:{marginHorizontal:-4,fontWeight:`500`,letterSpacing:-.2,textAlign:`center`},expandedOuter:{minHeight:72,paddingHorizontal:16,flexDirection:`row`,alignItems:`center`},expandedRow:{flex:1,minHeight:72,flexDirection:`row`,alignItems:`center`,gap:12},expandedText:{flex:1,gap:3},expandedName:{fontSize:16,fontWeight:`600`},expandedUnder:{fontSize:13,fontWeight:`500`},expandedHere:{flexDirection:`row`,alignItems:`center`,gap:5},expandedUnderBeside:{flexShrink:1},expandedBar:{marginTop:3},more:{width:32,height:32,alignItems:`center`,justifyContent:`center`}}),A.__docgenInfo={description:`The square picture of a file: its thumbnail, or an icon for what kind of file it is, with the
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
either here (the tick) or it is not (its \`status\` says so).`},{key:`selected`,value:{name:`boolean`,required:!1},description:`Ticked, while the app is letting the user pick several.`},{key:`extra`,value:{name:`Extra`,required:!1}}]}},name:`item`},{type:{name:`number`},name:`size`}],return:{name:`ReactNode`}}},description:``}}},Ze.__docgenInfo={description:`The list view: one tight line, the way Finder lists a folder. A small picture, the name, and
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
}`,computed:!1}},onPress:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},onLongPress:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(e?: GestureResponderEvent) => void`,signature:{arguments:[{type:{name:`GestureResponderEvent`},name:`e`}],return:{name:`void`}}},description:`A long press: the app's menu for this file.`},renderThumb:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(item: FileViewItem<Extra>, size: number) => ReactNode`,signature:{arguments:[{type:{name:`signature`,type:`object`,raw:`{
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
either here (the tick) or it is not (its \`status\` says so).`},{key:`selected`,value:{name:`boolean`,required:!1},description:`Ticked, while the app is letting the user pick several.`},{key:`extra`,value:{name:`Extra`,required:!1}}]}},name:`item`},{type:{name:`number`},name:`size`}],return:{name:`ReactNode`}}},description:``},index:{required:!0,tsType:{name:`number`},description:``}}},Qe.__docgenInfo={description:`The grid view: the picture, then two small lines under it, the name (shortened in the middle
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
}`,computed:!1}},onPress:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},onLongPress:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(e?: GestureResponderEvent) => void`,signature:{arguments:[{type:{name:`GestureResponderEvent`},name:`e`}],return:{name:`void`}}},description:`A long press: the app's menu for this file.`},renderThumb:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(item: FileViewItem<Extra>, size: number) => ReactNode`,signature:{arguments:[{type:{name:`signature`,type:`object`,raw:`{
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
either here (the tick) or it is not (its \`status\` says so).`},{key:`selected`,value:{name:`boolean`,required:!1},description:`Ticked, while the app is letting the user pick several.`},{key:`extra`,value:{name:`Extra`,required:!1}}]}},name:`item`},{type:{name:`number`},name:`size`}],return:{name:`ReactNode`}}},description:``},tile:{required:!0,tsType:{name:`number`},description:``}}},$e.__docgenInfo={description:"The expanded view: a roomy row with a larger picture, the name, and a line under it (the\nstate in its colour, then the detail in grey), and the progress bar under that while a\ntransfer is not finished. An app that already has a row of its own for\nthis view keeps it, and passes it to `FileViews` as `renderExpanded`.",methods:[],displayName:`FileExpandedRow`,props:{item:{required:!0,tsType:{name:`signature`,type:`object`,raw:`{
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
}`,computed:!1}},onPress:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},onLongPress:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(e?: GestureResponderEvent) => void`,signature:{arguments:[{type:{name:`GestureResponderEvent`},name:`e`}],return:{name:`void`}}},description:`A long press: the app's menu for this file.`},renderThumb:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(item: FileViewItem<Extra>, size: number) => ReactNode`,signature:{arguments:[{type:{name:`signature`,type:`object`,raw:`{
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
either here (the tick) or it is not (its \`status\` says so).`},{key:`selected`,value:{name:`boolean`,required:!1},description:`Ticked, while the app is letting the user pick several.`},{key:`extra`,value:{name:`Extra`,required:!1}}]}},name:`item`},{type:{name:`number`},name:`size`}],return:{name:`ReactNode`}}},description:``},divider:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`true`,computed:!1}},onMore:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(e?: GestureResponderEvent) => void`,signature:{arguments:[{type:{name:`GestureResponderEvent`},name:`e`}],return:{name:`void`}}},description:``}}}})))()}function it({items:e,mode:t,onOpen:n,onMore:r,colors:i=M,columns:a=5,renderThumb:o,renderExpanded:s,header:c,empty:l,bottomRoom:u=0,style:ee}){let[d,f]=(0,P.useState)(0),m=(0,P.useCallback)(e=>f(e.nativeEvent.layout.width),[]),h=xe(d,{columns:a}),g=t===`grid`;return(0,F.jsx)(p,{style:[ot.fill,ee],onLayout:m,children:d>0?(0,F.jsx)(te,{data:e,keyExtractor:e=>e.id,numColumns:g?h.columns:1,columnWrapperStyle:g?{gap:h.gap,paddingHorizontal:h.edge}:void 0,contentContainerStyle:[g?{gap:h.gap+4,paddingTop:h.edge}:null,{paddingBottom:u},e.length===0?ot.emptyContent:null],ListHeaderComponent:c?(0,F.jsx)(F.Fragment,{children:c}):void 0,ListEmptyComponent:l?(0,F.jsx)(F.Fragment,{children:l}):void 0,showsVerticalScrollIndicator:!1,renderItem:({item:e,index:a})=>{let c=n?()=>n(e):void 0,l=r?t=>r(e,t):void 0;return g?(0,F.jsx)(Qe,{item:e,tile:h.tile,colors:i,onPress:c,onLongPress:l,renderThumb:o}):t===`list`?(0,F.jsx)(Ze,{item:e,index:a,colors:i,onPress:c,onLongPress:l,renderThumb:o}):s?.(e,a)??(0,F.jsx)($e,{item:e,divider:a!==0,colors:i,onPress:c,onLongPress:l,onMore:l,renderThumb:o})}},g?`grid-${h.columns}`:t):null})}function at(e,t){let[n,r]=(0,P.useState)({items:[],loading:!!t,error:null}),[i,a]=(0,P.useState)(0),o=t?be(t):``,s=(0,P.useRef)({reader:e,source:t});s.current={reader:e,source:t},(0,P.useEffect)(()=>{let{reader:e,source:t}=s.current;if(!t){r({items:[],loading:!1,error:null});return}let n=!0,i=()=>{e.list(t).then(e=>{n&&r({items:e,loading:!1,error:null})}).catch(e=>{n&&r(t=>({items:t.items,loading:!1,error:e instanceof Error?e.message:String(e)}))})};r(e=>({...e,loading:!0})),i();let a=e.watch?.(t,i);return()=>{n=!1,a?.()}},[o,i]);let c=(0,P.useCallback)(()=>a(e=>e+1),[]);return{...n,reload:c}}var P,F,ot;function st(){return(st=e((()=>{P=t(n()),u(),rt(),b(),F=g(),ot=l.create({fill:{flex:1},emptyContent:{flexGrow:1,justifyContent:`center`}}),it.__docgenInfo={description:``,methods:[],displayName:`FileViews`,props:{items:{required:!0,tsType:{name:`unknown`},description:``},mode:{required:!0,tsType:{name:`union`,raw:`'list' | 'expanded' | 'grid'`,elements:[{name:`literal`,value:`'list'`},{name:`literal`,value:`'expanded'`},{name:`literal`,value:`'grid'`}]},description:``},onOpen:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(item: FileViewItem<Extra>) => void`,signature:{arguments:[{type:{name:`signature`,type:`object`,raw:`{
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
either here (the tick) or it is not (its \`status\` says so).`},{key:`selected`,value:{name:`boolean`,required:!1},description:`Ticked, while the app is letting the user pick several.`},{key:`extra`,value:{name:`Extra`,required:!1}}]}},name:`item`}],return:{name:`void`}}},description:`A touch on a file.`},onMore:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(item: FileViewItem<Extra>, e?: GestureResponderEvent) => void`,signature:{arguments:[{type:{name:`signature`,type:`object`,raw:`{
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
either here (the tick) or it is not (its \`status\` says so).`},{key:`selected`,value:{name:`boolean`,required:!1},description:`Ticked, while the app is letting the user pick several.`},{key:`extra`,value:{name:`Extra`,required:!1}}]}},name:`item`},{type:{name:`GestureResponderEvent`},name:`e`}],return:{name:`void`}}},description:`A long press (or the row's more button): the press event says where the finger is, to open a menu there.`},colors:{required:!1,tsType:{name:`signature`,type:`object`,raw:`{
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
either here (the tick) or it is not (its \`status\` says so).`},{key:`selected`,value:{name:`boolean`,required:!1},description:`Ticked, while the app is letting the user pick several.`},{key:`extra`,value:{name:`Extra`,required:!1}}]}},name:`item`},{type:{name:`number`},name:`index`}],return:{name:`union`,raw:`ReactElement | null`,elements:[{name:`ReactElement`},{name:`null`}]}}},description:`The app's own row for the expanded view, when it already has one.`},header:{required:!1,tsType:{name:`ReactNode`},description:`Shown above the files, and scrolls with them.`},empty:{required:!1,tsType:{name:`ReactNode`},description:`Shown when there are no files.`},bottomRoom:{required:!1,tsType:{name:`number`},description:`Room left under the last file, for a toolbar that floats over the list.`,defaultValue:{value:`0`,computed:!1}},style:{required:!1,tsType:{name:`StyleProp`,elements:[{name:`ViewStyle`}],raw:`StyleProp<ViewStyle>`},description:``}}}})))()}function I(e,t){return{...e,status:ye(t),shortStatus:ye(t,{short:!0}),download:_e(t),tone:ge(t),bar:pe(t)}}function ct({mode:e,columns:t,compact:n,menu:r,width:a,height:o,onOpen:s,onMore:c}){let[l,u]=(0,L.useState)(e);return(0,L.useEffect)(()=>u(e),[e]),(0,R.jsxs)(p,{style:{width:a,height:o,backgroundColor:`#0f1110`,borderRadius:28,overflow:`hidden`},children:[(0,R.jsxs)(p,{style:{paddingHorizontal:14,paddingTop:18,paddingBottom:10,flexDirection:`row`,alignItems:`center`,justifyContent:`space-between`},children:[(0,R.jsx)(i,{variant:`title`,children:`Files`}),r?(0,R.jsx)(Ue,{value:l,onChange:u,cover:oe,accent:`#a8cf3a`}):(0,R.jsx)(T,{value:l,onChange:u,compact:n,accent:`#a8cf3a`,onAccent:`#111`})]}),(0,R.jsx)(it,{items:H,mode:l,columns:t,onOpen:s,onMore:c,bottomRoom:24})]})}function lt({compact:e=!1}){let[t,n]=(0,L.useState)(`expanded`);return(0,R.jsxs)(p,{style:{alignItems:`center`,gap:8},children:[(0,R.jsx)(T,{value:t,onChange:n,compact:e,accent:`#a8cf3a`,onAccent:`#111`}),(0,R.jsx)(i,{variant:`caption`,children:e?`one button`:`three buttons`})]})}function ut(){return(0,R.jsx)(p,{style:{flexDirection:`row`,gap:24,flexWrap:`wrap`},children:[`list`,`expanded`,`grid`].map(e=>(0,R.jsx)(p,{style:{width:360,height:420,backgroundColor:`#111`,borderRadius:16,overflow:`hidden`},children:(0,R.jsx)(it,{items:mt,mode:e})},e))})}function dt(){let[e,t]=(0,L.useState)(0),n=(0,L.useMemo)(()=>yt[e]?.[1]??null,[e]),{items:r,loading:a}=at(vt,n),[o,s]=(0,L.useState)(`grid`);return(0,R.jsxs)(p,{style:{width:390,height:620,backgroundColor:`#0f1110`,borderRadius:28,overflow:`hidden`},children:[(0,R.jsxs)(p,{style:{padding:14,gap:10},children:[(0,R.jsx)(p,{style:{flexDirection:`row`,flexWrap:`wrap`,gap:6},children:yt.map(([n],r)=>(0,R.jsx)(d,{onPress:()=>t(r),style:{paddingHorizontal:10,paddingVertical:6,borderRadius:999,backgroundColor:r===e?`#a8cf3a`:`rgba(255,255,255,0.10)`},children:(0,R.jsx)(i,{variant:`caption`,style:{color:r===e?`#111`:`#fff`},children:n})},n))}),(0,R.jsxs)(p,{style:{flexDirection:`row`,alignItems:`center`,justifyContent:`space-between`},children:[(0,R.jsx)(i,{variant:`caption`,children:a?`Reading…`:`${r.length} files`}),(0,R.jsx)(T,{value:o,onChange:s,accent:`#a8cf3a`,onAccent:`#111`,size:28})]})]}),(0,R.jsx)(it,{items:r,mode:o})]})}var L,R,ft,z,B,V,H,pt,U,W,G,K,q,J,Y,mt,X,ht,Z,gt,Q,_t,vt,yt,$,bt;function xt(){return(xt=e((()=>{L=t(n()),u(),ae(),r(),Ee(),Pe(),Me(),Ne(),ke(),v(),le(),Be(),rt(),C(),st(),Je(),He(),b(),R=g(),{fn:ft}=__STORYBOOK_MODULE_TEST__,z=ce({kind:`paused`,percent:61}),B=(e,t=!1)=>({direction:`up`,percent:e,done:t}),V=(e,t=!1)=>({direction:`down`,percent:e,done:t}),H=[I({id:`a`,name:`Harbour at dusk.mp4`,kind:`video`,thumbnail:Oe,detail:`1.2 GB`},V(37)),I({id:`b`,name:`Ridge photo.jpg`,kind:`image`,thumbnail:je,detail:`4.1 MB`},B(12)),I({id:`c`,name:`Ember (album).m4a`,kind:`audio`,thumbnail:Fe,detail:`9.8 MB`},B(100,!0)),I({id:`d`,name:`Lease agreement 2026 signed copy.pdf`,kind:`document`,detail:`310 KB`},V(100,!0)),I({id:`e`,name:`Interview take 3.mov`,kind:`video`,detail:`842 MB`},V(4)),I({id:`f`,name:`Harbour.jpg`,kind:`image`,thumbnail:Ae,detail:`2.6 MB`},V(100,!0)),I({id:`g`,name:`Family photos`,kind:`folder`,detail:`12 files`},B(100,!0)),I({id:`h`,name:`Test tone.m4a`,kind:`audio`,detail:`120 KB`},V(88)),{id:`i`,name:`backup-2026-11.zip`,kind:`file`,status:z.label,shortStatus:z.shortLabel,tone:z.tone,bar:z.bar,download:.61,detail:`3.4 GB`},I({id:`j`,name:`Notes.txt`,kind:`document`,detail:`2 KB`},V(100,!0)),{id:`k`,name:`Old share.mp4`,kind:`video`,status:`Off`,dim:!0,detail:`75 MB`},I({id:`l`,name:`Dawn.png`,kind:`image`,thumbnail:je,detail:`6.0 MB`},B(64))],pt={title:`FileViews`,tags:[`use/files/browsing`,`project/peardrop`],component:ct,parameters:{layout:`centered`,docs:{description:{component:`The same files shown three ways: a tight **list** (like a folder in Finder), the roomy **expanded** list, and a **grid** of five across. One switcher chooses; every view draws from the same file record, so nothing is lost by switching. A file that is still arriving has a **pie** over its picture; an upload says how far it is in its status line ("Uploading 12%", then "Sharing").`}}},argTypes:{mode:{control:`inline-radio`,options:[`list`,`expanded`,`grid`]},columns:{control:{type:`number`,min:2,max:8},description:`Pictures across in the grid.`},compact:{control:`boolean`,description:`One button that steps through the views.`},menu:{control:`boolean`,description:`One button that drops a list of the views.`},width:{control:{type:`number`,min:320,max:820}},height:{control:{type:`number`,min:480,max:960}}},args:{mode:`expanded`,columns:5,compact:!1,menu:!1,width:390,height:760,onOpen:ft(),onMore:ft()}},U={},W={args:{mode:`list`}},G={args:{mode:`expanded`}},K={args:{mode:`grid`}},q={args:{mode:`expanded`,menu:!0}},J={args:{mode:`grid`,compact:!0}},Y={parameters:{layout:`padded`},render:()=>(0,R.jsxs)(De,{children:[(0,R.jsx)(x,{title:`The three views, at the sizes they are used`,className:`gap-8`,children:[16,20,24,32,48].map(e=>(0,R.jsxs)(p,{style:{alignItems:`center`,gap:8},children:[(0,R.jsxs)(p,{style:{flexDirection:`row`,gap:e*.6,alignItems:`center`},children:[(0,R.jsx)(S,{name:`view-list`,size:e}),(0,R.jsx)(S,{name:`view-expanded`,size:e}),(0,R.jsx)(S,{name:`view-grid`,size:e})]}),(0,R.jsxs)(i,{variant:`caption`,children:[e,` pt`]})]},e))}),(0,R.jsxs)(x,{title:`The switcher`,className:`gap-8`,children:[(0,R.jsx)(lt,{}),(0,R.jsx)(lt,{compact:!0})]}),(0,R.jsx)(x,{title:`Every file view icon`,className:`gap-5`,children:Le.map(e=>(0,R.jsxs)(p,{style:{width:96,alignItems:`center`,gap:8},children:[(0,R.jsx)(S,{name:e,size:32}),(0,R.jsx)(i,{variant:`caption`,children:e})]},e))}),(0,R.jsx)(x,{title:`Player icons redrawn in this round`,className:`gap-8`,children:[`speed`,`turn-auto`].map(e=>(0,R.jsxs)(p,{style:{alignItems:`center`,gap:8},children:[(0,R.jsxs)(p,{style:{flexDirection:`row`,gap:18,alignItems:`center`},children:[(0,R.jsx)(y,{name:e,size:20}),(0,R.jsx)(y,{name:e,size:32}),(0,R.jsx)(y,{name:e,size:64})]}),(0,R.jsx)(i,{variant:`caption`,children:e===`speed`?`speed (the rabbit, in profile)`:`turn-auto (even arrow head)`})]},e))})]})},mt=[{id:`h1`,name:`Harbour at dusk.mp4`,kind:`video`,thumbnail:Oe,detail:`1.2 GB · Ana · 14:02`,here:!0},{id:`h2`,name:`app-spaces-standard.md`,kind:`document`,detail:`14 KB · Sam · 13:40`,here:!0},I({id:`h3`,name:`Ridge photo.jpg`,kind:`image`,detail:`4.1 MB · Ana · 13:12`},V(48)),{id:`h4`,name:`transfer-speeds.csv`,kind:`document`,detail:`88 KB · Ana · 12:51`,status:`Not downloaded`,tone:`plain`},{id:`h5`,name:`old-build.zip`,kind:`file`,detail:`212 MB · Sam · Monday`,status:`Not downloaded`,tone:`plain`,dim:!0}],X={parameters:{layout:`padded`},render:()=>(0,R.jsx)(ut,{})},ht=[0,12,37,62,88],Z={parameters:{layout:`padded`},render:()=>(0,R.jsxs)(De,{children:[[[`Grid tile`,66],[`Expanded row`,48],[`List line`,24]].map(([e,t])=>(0,R.jsxs)(x,{title:`${e} (${t} pt)`,className:`gap-5`,children:[ht.map(e=>(0,R.jsxs)(p,{style:{alignItems:`center`,gap:6},children:[(0,R.jsx)(A,{item:{id:String(e),name:`a.jpg`,kind:`image`,thumbnail:Ae,download:e/100},size:t}),(0,R.jsxs)(i,{variant:`caption`,children:[e,`%`]})]},e)),(0,R.jsxs)(p,{style:{alignItems:`center`,gap:6},children:[(0,R.jsx)(A,{item:{id:`x`,name:`a.mov`,kind:`video`,download:.5},size:t}),(0,R.jsx)(i,{variant:`caption`,children:`no picture`})]}),(0,R.jsxs)(p,{style:{alignItems:`center`,gap:6},children:[(0,R.jsx)(A,{item:{id:`y`,name:`a.jpg`,kind:`image`,thumbnail:Ae},size:t}),(0,R.jsx)(i,{variant:`caption`,children:`arrived`})]})]},e)),(0,R.jsx)(x,{title:`By itself, over anything an app draws`,children:(0,R.jsx)(p,{style:{width:120,height:120,borderRadius:24,backgroundColor:`#35508a`},children:(0,R.jsx)(Re,{fraction:.7,size:120,radius:24})})})]})},gt=[[`Giving a file, 12% sent`,B(12)],[`Giving a file, all of it sent`,B(100,!0)],[`Taking a file, 12% here`,V(12)],[`Taking a file, all of it here`,V(100,!0)],[`Taking a file, size not known yet`,{direction:`down`,percent:null,done:!1}]],Q={parameters:{layout:`padded`},render:()=>(0,R.jsx)(De,{width:460,children:gt.map(([e,t])=>(0,R.jsxs)(p,{style:{flexDirection:`row`,justifyContent:`space-between`,gap:24},children:[(0,R.jsx)(i,{variant:`caption`,children:e}),(0,R.jsx)(i,{children:ye(t)})]},e))})},_t={"disk:/Downloads":H.filter(e=>e.download==null).slice(0,6),"hyperdrive:9f3c…e21a":H.slice(0,5),"pearcore:space-family":H.slice(5,10)},vt={list:e=>new Promise(t=>{let n=e.from===`disk`?`disk:${e.folder}`:`${e.network}:${e.key}`;setTimeout(()=>t(_t[n]??[]),350)})},yt=[[`A folder on this device`,{from:`disk`,folder:`/Downloads`}],[`A Hyperdrive key`,{from:`key`,key:`9f3c…e21a`,network:`hyperdrive`}],[`A pearcore space`,{from:`key`,key:`space-family`,network:`pearcore`}]],$={render:()=>(0,R.jsx)(dt,{})},bt=[`Playground`,`List`,`Expanded`,`Grid`,`DropDown`,`OneButton`,`Icons`,`OnThisDevice`,`DownloadingPie`,`StatusWording`,`FromAPlace`],U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{}`,...U.parameters?.docs?.source},description:{story:`Press the three icons at the top right to change the view.`,...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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
}`,...$.parameters?.docs?.source},description:{story:"The views do not care where files come from. An app writes one reader for each kind of place\n(a folder, a Hyperdrive key, a pearcore space) and `useFileItems` keeps the list current.",...$.parameters?.docs?.description}}}})))()}xt();export{Z as DownloadingPie,q as DropDown,G as Expanded,$ as FromAPlace,K as Grid,Y as Icons,W as List,X as OnThisDevice,J as OneButton,U as Playground,Q as StatusWording,bt as __namedExportsOrder,pt as default};