import{n as e,o as t}from"./rolldown-runtime-BCiCTKAo.js";import{t as n}from"./react-BWPDF9mI.js";import{n as r,t as i}from"./Text-BeKWNIvs.js";import{n as a,t as o}from"./Icon-p7CpcDsG.js";import{E as s,P as c,T as l,ct as u,k as d,w as f}from"./iframe-EuOuuVBS.js";import{n as p,t as m}from"./Button-BTXaTazD.js";import{n as h,t as g}from"./EmptyState-Bi3KUT-r.js";function _({onScan:e,accept:t,active:n=!0,title:r,description:i,onPaste:a,pasteLabel:o,onClose:s,facing:c=`back`,aspectRatio:l,renderCamera:d,permission:f,className:p,style:h}){let _=(0,x.useRef)(!1);(0,x.useEffect)(()=>{_.current=!1},[n]);let C=(0,x.useCallback)(r=>{if(!n||_.current)return;let i=String(r??``);(!t||t(i))&&(_.current=!0,e(i))},[n,t,e]),w={title:r,description:i,onPaste:a,pasteLabel:o};return d?f&&!f.granted?(0,S.jsxs)(u,{className:p,style:h,children:[(0,S.jsx)(v,{aspectRatio:l,onClose:s,children:(0,S.jsx)(u,{className:`flex-1 items-center justify-center px-6`,children:(0,S.jsx)(g,{icon:`scan-barcode`,title:`The camera is off for this app`,description:f.canAskAgain===!1?`Allow the camera in Settings to scan a code.`:`Allow the camera to scan a code.`,actions:f.canAskAgain===!1?void 0:(0,S.jsx)(m,{variant:`secondary`,size:`sm`,label:`Allow the camera`,onPress:()=>void f.ask()})})})}),(0,S.jsx)(y,{...w})]}):(0,S.jsxs)(u,{className:p,style:h,children:[(0,S.jsxs)(v,{aspectRatio:l,onClose:s,children:[d({facing:c,active:n,onScan:C}),(0,S.jsx)(u,{pointerEvents:`none`,className:`absolute inset-0 items-center justify-center`,children:(0,S.jsx)(u,{className:`h-[62%] w-[62%] rounded-2xl border-2 border-white/70`})})]}),(0,S.jsx)(y,{...w})]}):(0,S.jsx)(b,{...w,onClose:s,aspectRatio:l,className:p,style:h})}function v({aspectRatio:e=1,className:t,style:n,onClose:r,children:i}){return(0,S.jsxs)(u,{className:l(`overflow-hidden rounded-2xl bg-inset`,t),style:[{aspectRatio:e},n],children:[i,r?(0,S.jsx)(c,{onPress:r,accessibilityRole:`button`,accessibilityLabel:`Close the scanner`,className:`absolute right-3 top-3 h-9 w-9 items-center justify-center rounded-full bg-black/50`,children:(0,S.jsx)(o,{name:`close`,size:18,color:`#ffffff`})}):null]})}function y({title:e,description:t,onPaste:n,pasteLabel:r=`Paste a code instead`}){return!e&&!t&&!n?null:(0,S.jsxs)(u,{className:`items-center gap-2 pt-3`,children:[e?(0,S.jsx)(i,{variant:`body`,weight:`semibold`,children:e}):null,t?(0,S.jsx)(i,{variant:`caption`,tone:`muted`,className:`text-center`,children:t}):null,n?(0,S.jsx)(m,{variant:`subtle`,size:`sm`,label:r,onPress:n}):null]})}function b({title:e,description:t,onPaste:n,pasteLabel:r=`Paste a code`,onClose:i,aspectRatio:a,className:o,style:s}){return(0,S.jsxs)(u,{className:o,style:s,children:[(0,S.jsx)(v,{aspectRatio:a,onClose:i,children:(0,S.jsx)(u,{className:`flex-1 items-center justify-center px-6`,children:(0,S.jsx)(g,{icon:`scan-barcode`,title:`No camera here`,description:`Scanning needs a phone. Paste the code instead.`,actions:n?(0,S.jsx)(m,{variant:`secondary`,size:`sm`,label:r,onPress:n}):void 0})})}),(0,S.jsx)(y,{title:e,description:t})]})}var x,S;function C(){return(C=e((()=>{x=t(n()),d(),s(),r(),a(),p(),h(),S=f(),_.__docgenInfo={description:``,methods:[],displayName:`QRScanner`,props:{onScan:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(data: string) => void`,signature:{arguments:[{type:{name:`string`},name:`data`}],return:{name:`void`}}},description:"Called with the code's text once `accept` says it is one of ours. Scanning pauses until `active` goes false and true again, or the key changes."},accept:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(data: string) => boolean`,signature:{arguments:[{type:{name:`string`},name:`data`}],return:{name:`boolean`}}},description:`Which codes count. Default: any. A code that is refused keeps the scanner open.`},active:{required:!1,tsType:{name:`boolean`},description:`Scan while true. Default true.`,defaultValue:{value:`true`,computed:!1}},title:{required:!1,tsType:{name:`string`},description:`What to tell the person.`},description:{required:!1,tsType:{name:`string`},description:``},onPaste:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:`The paste alternative under the frame; absent, no paste button.`},pasteLabel:{required:!1,tsType:{name:`string`},description:``},onClose:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:`A close button in the corner of the frame.`},facing:{required:!1,tsType:{name:`union`,raw:`'back' | 'front'`,elements:[{name:`literal`,value:`'back'`},{name:`literal`,value:`'front'`}]},description:"The camera to use. Default `back`.",defaultValue:{value:`'back'`,computed:!1}},aspectRatio:{required:!1,tsType:{name:`number`},description:`Width : height of the frame. Default 1 (square).`},renderCamera:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(camera: QRCameraProps) => ReactNode`,signature:{arguments:[{type:{name:`QRCameraProps`},name:`camera`}],return:{name:`ReactNode`}}},description:`The camera itself, drawn inside the frame. Absent: "No camera here" and the paste button.`},permission:{required:!1,tsType:{name:`QRCameraPermission`},description:`The camera's permission. Absent: no permission gate (the app asked already).`},className:{required:!1,tsType:{name:`string`},description:``},style:{required:!1,tsType:{name:`StyleProp`,elements:[{name:`ViewStyle`}],raw:`StyleProp<ViewStyle>`},description:``}}}})))()}function w({active:e,onScan:t}){return(0,E.jsxs)(c,{disabled:!e,onPress:()=>t(`pear://space/9e7c55e0b2a811ad`),accessibilityRole:`button`,accessibilityLabel:`Pretend the camera read a code`,className:`flex-1 items-center justify-center gap-2 bg-[#0d1216]`,children:[(0,E.jsx)(o,{name:`scan-barcode`,size:40,color:`#ffffff`}),(0,E.jsx)(i,{variant:`caption`,tone:`muted`,children:e?`Tap to read a code`:`Paused`})]})}var T,E,D,O,k,A,j,M,N;function P(){return(P=e((()=>{T=n(),d(),C(),r(),a(),E=f(),D={title:`QRScanner`,tags:[`use/connect`,`project/peardrop`],component:_,parameters:{docs:{description:{component:"The camera as a QR reader, the counterpart of `QRCode`: a framed viewfinder with a close button, a title and description under it, and a paste alternative. The camera itself is the app’s own module, handed in through `renderCamera` (`expo-camera` on a phone, a fake in a story), with its `permission`; pearkit never imports it, so the module stays optional. Without `renderCamera` the frame says there is no camera and offers the paste button, so the screen around it is the same screen everywhere."}}},args:{title:`Scan the project code`,description:`From the Project panel on the Mac.`,pasteLabel:`Paste the code instead`},decorators:[e=>(0,E.jsx)(u,{style:{width:320},children:(0,E.jsx)(e,{})})]},O={args:{onScan:()=>{},onPaste:()=>{},onClose:()=>{}}},k={args:{onScan:()=>{},onPaste:void 0,onClose:()=>{}}},A={args:{onScan:()=>{},onPaste:()=>{},aspectRatio:16/10}},j={args:{onPaste:()=>{},onClose:()=>{},renderCamera:e=>(0,E.jsx)(w,{...e}),permission:{granted:!0,ask:()=>{}}},render:function(e){let[t,n]=(0,T.useState)(null);return(0,E.jsxs)(u,{className:`gap-3`,children:[(0,E.jsx)(_,{...e,active:t===null,onScan:e=>n(e),description:t?`Read ${t}`:e.description}),t?(0,E.jsx)(c,{onPress:()=>n(null),accessibilityRole:`button`,className:`self-center py-2`,children:(0,E.jsx)(i,{variant:`label`,tone:`primary-text`,children:`Scan again`})}):null]})}},M={args:{onScan:()=>{},onPaste:()=>{},renderCamera:e=>(0,E.jsx)(w,{...e}),permission:{granted:!1,canAskAgain:!1,ask:()=>{}}}},N=[`Playground`,`NoPaste`,`Wide`,`WithACamera`,`CameraOff`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    onScan: () => {},
    onPaste: () => {},
    onClose: () => {}
  }
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    onScan: () => {},
    onPaste: undefined,
    onClose: () => {}
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    onScan: () => {},
    onPaste: () => {},
    aspectRatio: 16 / 10
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    onPaste: () => {},
    onClose: () => {},
    renderCamera: camera => <FakeCamera {...camera} />,
    permission: {
      granted: true,
      ask: () => {}
    }
  },
  render: function Render(args) {
    const [code, setCode] = useState<string | null>(null);
    return <View className="gap-3">
        <QRScanner {...args} active={code === null} onScan={data => setCode(data)} description={code ? \`Read \${code}\` : args.description} />
        {code ? <Pressable onPress={() => setCode(null)} accessibilityRole="button" className="self-center py-2">
            <Text variant="label" tone="primary-text">
              Scan again
            </Text>
          </Pressable> : null}
      </View>;
  }
}`,...j.parameters?.docs?.source},description:{story:`The app's camera inside pearkit's frame, and the one-code-per-run rule.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    onScan: () => {},
    onPaste: () => {},
    renderCamera: camera => <FakeCamera {...camera} />,
    permission: {
      granted: false,
      canAskAgain: false,
      ask: () => {}
    }
  }
}`,...M.parameters?.docs?.source},description:{story:`The permission the person refused: the frame says where to change it.`,...M.parameters?.docs?.description}}}})))()}P();export{M as CameraOff,k as NoPaste,O as Playground,A as Wide,j as WithACamera,N as __namedExportsOrder,D as default};