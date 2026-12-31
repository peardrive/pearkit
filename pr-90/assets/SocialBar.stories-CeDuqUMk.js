import{n as e,o as t}from"./rolldown-runtime-BCiCTKAo.js";import{t as n}from"./react-BWPDF9mI.js";import{n as r,t as i}from"./Text-Dh1t23PZ.js";import{r as a,t as o}from"./Icon-KzyvgvWh.js";import{C as s,I as c,M as l,N as u,S as d,V as f,_t as p,ht as m,w as h}from"./iframe-BfF8h5m1.js";import{o as g,r as _}from"./social-qjbEDY3o.js";import{i as v,r as y}from"./AddShared-CwtpIl7c.js";import{a as b,l as x,p as S,u as C}from"./reactionsLogic-3on8P2jo.js";import{n as w,t as T}from"./ReactionBox-BB9tfcEC.js";import{n as E,t as D}from"./EmojiReactions-Dl79v3M_.js";import{i as O,n as k,t as A}from"./helpers-Dck8h2PK.js";function j({counts:e,vertical:t=!1,onLike:n,reactions:r,onReact:a,recent:c,onComment:u,onShare:d,extra:h,color:g,shadow:y=t,className:b,style:S}){let w=s(),E=g??w.colors[`icon-strong`],O=!!e?.liked,{ref:k,anchor:A,measure:j}=v(),[P,F]=(0,M.useState)(!1),I=t?28:20,L=y?p.OS===`web`?{filter:`drop-shadow(0 1px 4px rgba(0,0,0,0.6))`}:{shadowColor:`#000`,shadowOpacity:.55,shadowRadius:6,shadowOffset:{width:0,height:1}}:null,R=(e,n,r,a=0,s=!1)=>{let c=_(a),u=s?w.colors.primary:E;return(0,N.jsxs)(f,{accessibilityRole:`button`,accessibilityLabel:c?`${n}, ${c}`:n,accessibilityState:{selected:s,disabled:!r},disabled:!r,hitSlop:10,onPress:r,className:l(t?`items-center gap-0.5`:`flex-row items-center gap-1.5 rounded-control px-2.5 py-1.5 hover:bg-overlay/5`,p.OS===`web`&&r&&`cursor-pointer`),style:L,children:[(0,N.jsx)(o,{name:e,size:I,color:u,strokeWidth:1.8}),c?(0,N.jsx)(i,{variant:t?`caption`:`label`,weight:`semibold`,style:{color:u,fontVariant:[`tabular-nums`]},children:c}):null]},n)},z=e===null?null:R(`message`,`Comment`,u,e?.comments),B=d?R(`share`,`Share`,d):null,V=l(t?`items-center gap-6`:`flex-row items-center gap-1`,b);if(!a)return(0,N.jsxs)(m,{className:V,style:S,children:[e===null?null:R(O?`heart-bold`:`heart`,O?`Liked`:`Like`,n,e?.likes,O),z,B,h]});if(!t)return(0,N.jsxs)(m,{className:V,style:S,children:[z,(0,N.jsx)(m,{className:`shrink px-1`,children:(0,N.jsx)(D,{reactions:r,onToggle:a,recent:c,size:`lg`,wrap:!1})}),B,h]});let H=_(C(r)),U=x(r),W=U?w.colors.gold:E;return(0,N.jsxs)(N.Fragment,{children:[(0,N.jsxs)(m,{className:V,style:S,children:[z,(0,N.jsx)(m,{ref:k,collapsable:!1,children:(0,N.jsxs)(f,{accessibilityRole:`button`,accessibilityLabel:H?`React, ${H}`:`React`,accessibilityState:{selected:U,expanded:P},"aria-pressed":U,hitSlop:10,onPress:()=>P?F(!1):void j().then(()=>F(!0)),className:l(`items-center gap-0.5`,p.OS===`web`&&`cursor-pointer`),style:L,children:[(0,N.jsx)(o,{name:`emoji-add`,solid:!0,size:I,color:W}),H?(0,N.jsx)(i,{variant:`caption`,weight:`semibold`,style:{color:W,fontVariant:[`tabular-nums`]},children:H}):null]})}),B,h]}),(0,N.jsx)(T,{open:P,onClose:()=>F(!1),onPick:a,anchor:A,recent:c,reactions:r})]})}var M,N;function P(){return(P=e((()=>{M=t(n()),c(),u(),a(),d(),r(),y(),E(),w(),b(),N=h(),j.__docgenInfo={description:"The bar under a post or a file. With `onReact` (the owner, 2026-12-31): Comment with its number, the reactions as\nchips with the add button (`EmojiReactions`, the size a finger presses), then Share. On the rail over a full-screen\npicture (`vertical`) the reactions are one mark, the add icon with their total under it, gold when one is mine; a\npress opens the same emoji pill. Without `onReact` it is the bar as it was: the heart (filled in the primary colour\nwhen it is yours), Comment, Share.",methods:[],displayName:`SocialBar`,props:{counts:{required:!1,tsType:{name:`union`,raw:`SocialCounts | null`,elements:[{name:`SocialCounts`},{name:`null`}]},description:"The numbers beside the marks. `null`: there is nothing to like or comment on (a notice, a card of\nseveral things), so only Share is drawn (and the reactions, if the app still passes `onReact`). Left out: the\nmarks with no numbers. With `onReact`, `likes` and `liked` are not read: the reactions carry their own counts."},vertical:{required:!1,tsType:{name:`boolean`},description:`A column of larger marks, for the rail over a full-screen picture or video.`,defaultValue:{value:`false`,computed:!1}},onLike:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:"The lone heart was pressed. Not read when `onReact` is given: the reactions stand in the heart's place."},reactions:{required:!1,tsType:{name:`union`,raw:`readonly Reaction[] | null`,elements:[{name:`unknown`},{name:`null`}]},description:"What people gave: `{ c, n, me }`, the heart as '+'. Drawn when `onReact` is given: in the row as chips (emoji and\ncount, mine gold) followed by the add button; on the rail as one mark with their total under it."},onReact:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(c: string) => void`,signature:{arguments:[{type:{name:`string`},name:`c`}],return:{name:`void`}}},description:"Give an emoji, or take mine back (the heart is '+'). With it the bar is Comment, the reactions, Share: the emoji\nreactions every app has (`EmojiReactions`), in place of the lone heart. The app sends it and passes the new\n`reactions`."},recent:{required:!1,tsType:{name:`unknown`},description:`The person's recent emoji, first on the emoji pill. The app keeps them.`},onComment:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},onShare:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:`Left out: no Share mark.`},extra:{required:!1,tsType:{name:`ReactReactNode`,raw:`React.ReactNode`},description:`More marks after Share (keep, a menu…).`},color:{required:!1,tsType:{name:`string`},description:"The colour of the marks at rest. Defaults to the `icon-strong` token; over a picture pass white."},shadow:{required:!1,tsType:{name:`boolean`},description:"A soft shadow under each mark, so it reads over a picture. Defaults to `vertical`.",defaultValue:{value:`vertical = false`,computed:!1}},className:{required:!1,tsType:{name:`string`},description:``},style:{required:!1,tsType:{name:`StyleProp`,elements:[{name:`ViewStyle`}],raw:`StyleProp<ViewStyle>`},description:``}}}})))()}function F({vertical:e,start:t=G}){let[n,r]=(0,L.useState)(t),[a,o]=(0,L.useState)(``),s=(0,R.jsx)(j,{vertical:e,color:e?`#fff`:void 0,counts:{likes:0,liked:!1,comments:48},reactions:n,onReact:e=>{r(t=>S(t,e)),o(`Reacted: ${e}`)},onComment:()=>o(`Comment`),onShare:()=>o(`Share`)});return(0,R.jsxs)(m,{style:{gap:8,paddingTop:e?0:70},children:[e?(0,R.jsx)(m,{className:`h-96 w-56 items-end justify-end rounded-card bg-[#1d2733] p-4`,children:s}):(0,R.jsx)(m,{style:{maxWidth:420},children:s}),(0,R.jsx)(i,{variant:`caption`,tone:`muted`,children:a||`Nothing pressed yet.`})]})}function I({vertical:e}){let[t,n]=(0,L.useState)({likes:1299,liked:!1,comments:48});return(0,R.jsx)(j,{vertical:e,color:e?`#fff`:void 0,counts:t,onLike:()=>n(e=>g(e,!e.liked)),onComment:()=>{},onShare:()=>{}})}var L,R,z,B,V,H,U,W,G,K,q,J,Y,X;function Z(){return(Z=e((()=>{L=t(n()),c(),P(),O(),r(),b(),R=h(),{expect:z,userEvent:B,waitFor:V,within:H}=__STORYBOOK_MODULE_TEST__,U={title:`Social/SocialBar`,tags:[`use/conversation/reactions`,`use/conversation/comments`],component:j,parameters:{docs:{description:{component:"**The bar under a post or a file.** With `onReact` it is **Comment, the reactions, Share**: the comment mark with its number, then the emoji reactions every app has (`EmojiReactions` at the size a finger presses: each emoji given with its count, yours lit gold, and the add button, which opens the one emoji pill), then Share and anything in `extra`. `vertical` is the rail over a full-screen picture or video: there the reactions are one mark, the add icon with the total of all reactions under it, gold when one of them is yours; a press opens the same pill. Never a row of tools (Reply, Copy, Delete) under a post: those belong to a held comment. Without `onReact` it is the older bar, a lone heart (filled in the primary colour when the like is yours), Comment, Share. The bar keeps no numbers of its own: the app hands in `counts` and `reactions` and changes them."}}},args:{counts:{likes:12,liked:!1,comments:3},onLike:()=>{},onComment:()=>{},onShare:()=>{}}},W={},G=[{c:`+`,n:12,me:!0},{c:`😂`,n:3},{c:`🔥`,n:1}],K={render:()=>(0,R.jsx)(F,{}),play:async({canvasElement:e})=>{let t=H(e),n=H(e.ownerDocument.body);await z(t.getAllByRole(`button`).map(e=>e.getAttribute(`aria-label`)).filter(Boolean)).toEqual([`Comment, 48`,`Heart, 12, yours`,`😂, 3`,`🔥, 1`,`React`,`Share`]),await z(t.queryByRole(`button`,{name:/^Like/})).toBeNull();for(let e of[`Reply`,`Copy`,`Delete`])await z(t.queryByRole(`button`,{name:e})).toBeNull();let r=t.getByRole(`button`,{name:`Heart, 12, yours`}).getBoundingClientRect();await z(Math.round(r.height)).toBe(30),await B.click(t.getByRole(`button`,{name:`Heart, 12, yours`})),await z(await t.findByRole(`button`,{name:`Heart, 11`})).toBeInTheDocument(),await B.click(t.getByRole(`button`,{name:`React`}));let i=await n.findByRole(`toolbar`,{name:`React`});await B.click(H(i).getByRole(`button`,{name:`🤔`})),await V(()=>z(n.queryByRole(`toolbar`,{name:`React`})).toBeNull()),await z(t.getByRole(`button`,{name:`🤔, 1, yours`})).toBeInTheDocument();let a=e=>{let n=t.getByRole(`button`,{name:e}).getBoundingClientRect();return n.top+n.height/2};for(let e of[`React`,`Share`,`Heart, 11`])await z(Math.abs(a(e)-a(`Comment, 48`))).toBeLessThan(6);await B.click(t.getByRole(`button`,{name:`Comment, 48`})),await z(t.getByText(`Comment`)).toBeInTheDocument(),await B.click(t.getByRole(`button`,{name:`Share`})),await z(t.getByText(`Share`)).toBeInTheDocument()}},q={render:()=>(0,R.jsx)(F,{vertical:!0,start:[{c:`🔥`,n:1299}]}),play:async({canvasElement:e})=>{let t=H(e),n=H(e.ownerDocument.body),r=e.ownerDocument.defaultView;await z(t.getAllByRole(`button`).map(e=>e.getAttribute(`aria-label`))).toEqual([`Comment, 48`,`React, 1.2k`,`Share`]);let i=t.getByRole(`button`,{name:`React, 1.2k`});await z(i).toHaveAttribute(`aria-pressed`,`false`),await B.click(i);let a=await n.findByRole(`toolbar`,{name:`React`});await V(()=>{let e=a.getBoundingClientRect();z(e.left).toBeGreaterThanOrEqual(0),z(e.right).toBeLessThanOrEqual(r.innerWidth),z(e.top).toBeGreaterThanOrEqual(0)}),await B.click(H(a).getByRole(`button`,{name:`Heart`})),await V(()=>z(n.queryByRole(`toolbar`,{name:`React`})).toBeNull()),await z(t.getByText(`Reacted: +`)).toBeInTheDocument(),await z(t.getByRole(`button`,{name:`React, 1.3k`})).toHaveAttribute(`aria-pressed`,`true`)}},J={render:()=>(0,R.jsxs)(A,{children:[(0,R.jsx)(k,{title:`Under a post`,children:(0,R.jsx)(F,{start:[]})}),(0,R.jsx)(k,{title:`On the rail`,children:(0,R.jsx)(F,{vertical:!0,start:[]})})]})},Y={render:()=>(0,R.jsxs)(A,{children:[(0,R.jsx)(k,{title:`Nothing yet`,children:(0,R.jsx)(j,{counts:{likes:0,liked:!1,comments:0},onLike:()=>{},onComment:()=>{},onShare:()=>{}})}),(0,R.jsx)(k,{title:`Liked, with numbers`,children:(0,R.jsx)(j,{counts:{likes:7,liked:!0,comments:2},onLike:()=>{},onComment:()=>{},onShare:()=>{}})}),(0,R.jsx)(k,{title:`Large numbers (tap the heart)`,children:(0,R.jsx)(I,{})}),(0,R.jsx)(k,{title:`Numbers not read yet`,children:(0,R.jsx)(j,{onLike:()=>{},onComment:()=>{},onShare:()=>{}})}),(0,R.jsx)(k,{title:`Nothing to like or comment on (counts null)`,children:(0,R.jsx)(j,{counts:null,onShare:()=>{}})}),(0,R.jsx)(k,{title:`Vertical, over a picture`,children:(0,R.jsx)(m,{className:`h-80 w-48 items-end justify-end rounded-card bg-[#1d2733] p-4`,children:(0,R.jsx)(I,{vertical:!0})})})]})},X=[`Playground`,`WithReactions`,`RailWithReactions`,`NoReactionsYet`,`Variants`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{}`,...W.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: () => <Reacting />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const page = within(canvasElement.ownerDocument.body);
    // the order: Comment, the reactions with the add button after them, Share. No Like, and no row of tools.
    await expect(canvas.getAllByRole('button').map(b => b.getAttribute('aria-label')).filter(Boolean)).toEqual(['Comment, 48', 'Heart, 12, yours', '😂, 3', '🔥, 1', 'React', 'Share']); // emoji-ok: reaction content
    await expect(canvas.queryByRole('button', {
      name: /^Like/
    })).toBeNull();
    for (const tool of ['Reply', 'Copy', 'Delete']) await expect(canvas.queryByRole('button', {
      name: tool
    })).toBeNull();
    // large enough for a finger
    const chip = canvas.getByRole('button', {
      name: 'Heart, 12, yours'
    }).getBoundingClientRect();
    await expect(Math.round(chip.height)).toBe(30);
    // a chip takes mine back
    await userEvent.click(canvas.getByRole('button', {
      name: 'Heart, 12, yours'
    }));
    await expect(await canvas.findByRole('button', {
      name: 'Heart, 11'
    })).toBeInTheDocument();
    // the add button opens the one pill; a pick gives the emoji
    await userEvent.click(canvas.getByRole('button', {
      name: 'React'
    }));
    const pill = await page.findByRole('toolbar', {
      name: 'React'
    });
    await userEvent.click(within(pill).getByRole('button', {
      name: '🤔'
    })); // emoji-ok: reaction content
    await waitFor(() => expect(page.queryByRole('toolbar', {
      name: 'React'
    })).toBeNull());
    await expect(canvas.getByRole('button', {
      name: '🤔, 1, yours'
    })).toBeInTheDocument(); // emoji-ok: reaction content
    // with one chip more the bar is still one line: the add button stays beside the chips, never alone under them
    const middle = (name: string) => {
      const r = canvas.getByRole('button', {
        name
      }).getBoundingClientRect();
      return r.top + r.height / 2;
    };
    for (const name of ['React', 'Share', 'Heart, 11']) await expect(Math.abs(middle(name) - middle('Comment, 48'))).toBeLessThan(6);
    // Comment and Share still answer
    await userEvent.click(canvas.getByRole('button', {
      name: 'Comment, 48'
    }));
    await expect(canvas.getByText('Comment')).toBeInTheDocument();
    await userEvent.click(canvas.getByRole('button', {
      name: 'Share'
    }));
    await expect(canvas.getByText('Share')).toBeInTheDocument();
  }
}`,...K.parameters?.docs?.source},description:{story:"Under a post, with reactions (`onReact`): Comment, the reactions and the add button, Share. No lone heart. A chip\ngives that emoji or takes mine back; the add button opens the one emoji pill.",...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: () => <Reacting vertical start={[{
    c: '🔥',
    n: 1299
  }]} />,
  // emoji-ok: reaction content
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const page = within(canvasElement.ownerDocument.body);
    const win = canvasElement.ownerDocument.defaultView!;
    await expect(canvas.getAllByRole('button').map(b => b.getAttribute('aria-label'))).toEqual(['Comment, 48', 'React, 1.2k', 'Share']);
    const mark = canvas.getByRole('button', {
      name: 'React, 1.2k'
    });
    await expect(mark).toHaveAttribute('aria-pressed', 'false'); // none of them mine: white
    await userEvent.click(mark);
    const pill = await page.findByRole('toolbar', {
      name: 'React'
    });
    await waitFor(() => {
      const box = pill.getBoundingClientRect();
      expect(box.left).toBeGreaterThanOrEqual(0);
      expect(box.right).toBeLessThanOrEqual(win.innerWidth);
      expect(box.top).toBeGreaterThanOrEqual(0);
    });
    await userEvent.click(within(pill).getByRole('button', {
      name: 'Heart'
    }));
    await waitFor(() => expect(page.queryByRole('toolbar', {
      name: 'React'
    })).toBeNull());
    await expect(canvas.getByText('Reacted: +')).toBeInTheDocument();
    // one more, and now one is mine: gold
    await expect(canvas.getByRole('button', {
      name: 'React, 1.3k'
    })).toHaveAttribute('aria-pressed', 'true');
  }
}`,...q.parameters?.docs?.source},description:{story:`The rail over a full-screen picture, with reactions: one mark, the add icon with the total under it, gold when one
is mine. A press opens the same emoji pill beside it, inside the window.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: () => <Column>
      <Showcase title="Under a post">
        <Reacting start={[]} />
      </Showcase>
      <Showcase title="On the rail">
        <Reacting vertical start={[]} />
      </Showcase>
    </Column>
}`,...J.parameters?.docs?.source},description:{story:`Nobody has reacted yet: Comment, the add button alone, Share. On the rail: the mark with no number.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: () => <Column>
      <Showcase title="Nothing yet">
        <SocialBar counts={{
        likes: 0,
        liked: false,
        comments: 0
      }} onLike={() => {}} onComment={() => {}} onShare={() => {}} />
      </Showcase>
      <Showcase title="Liked, with numbers">
        <SocialBar counts={{
        likes: 7,
        liked: true,
        comments: 2
      }} onLike={() => {}} onComment={() => {}} onShare={() => {}} />
      </Showcase>
      <Showcase title="Large numbers (tap the heart)">
        <Live />
      </Showcase>
      <Showcase title="Numbers not read yet">
        <SocialBar onLike={() => {}} onComment={() => {}} onShare={() => {}} />
      </Showcase>
      <Showcase title="Nothing to like or comment on (counts null)">
        <SocialBar counts={null} onShare={() => {}} />
      </Showcase>
      <Showcase title="Vertical, over a picture">
        <View className="h-80 w-48 items-end justify-end rounded-card bg-[#1d2733] p-4">
          <Live vertical />
        </View>
      </Showcase>
    </Column>
}`,...Y.parameters?.docs?.source},description:{story:"The older bar, without `onReact`: a lone heart, Comment, Share.",...Y.parameters?.docs?.description}}}})))()}Z();export{J as NoReactionsYet,W as Playground,q as RailWithReactions,Y as Variants,K as WithReactions,X as __namedExportsOrder,U as default};