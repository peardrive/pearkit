import{n as e}from"./rolldown-runtime-BCiCTKAo.js";import{t}from"./react-BWPDF9mI.js";import{n,t as r}from"./Text-B172ExIJ.js";import{ct as i,k as a,w as o}from"./iframe-qDWEzegH.js";import{n as s,t as c}from"./Button-DYu40gV8.js";import{n as l,t as u}from"./EmptyState-C0m1EjQY.js";import{i as d}from"./emoji-WeVVYoAQ.js";import{n as f,r as p}from"./EmojiPicker-C3rkc0XF.js";import{a as m,i as h,o as g,r as _}from"./HeldMessage-OCeDDl0c.js";import{n as v,t as y}from"./MessageList-CcTIS-Tj.js";import{n as b,t as x}from"./Composer-C7DCwwyb.js";import{i as S,n as C,t as w}from"./helpers-s-MoqcJK.js";function T({compact:e,replyTo:t,disabled:n}){let[r,i]=(0,E.useState)(``),[a,o]=(0,E.useState)(!1),[s,c]=(0,E.useState)(t??null);return(0,D.jsx)(x,{value:r,onChangeText:i,compact:e,disabled:n,sending:a,replyTo:s,onCancelReply:()=>c(null),onAttach:O(),onSend:()=>{o(!0),setTimeout(()=>{o(!1),i(``),c(null)},600)}})}var E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z;function Q(){return(Q=e((()=>{E=t(),a(),b(),v(),h(),g(),s(),p(),l(),n(),S(),D=o(),{fn:O}=__STORYBOOK_MODULE_TEST__,k={id:`me`,name:`Sam`},A={id:`ana`,name:`Ana`},j={id:`tomas`,name:`Tomás`},M={id:`pear`,name:`Pear`,agent:!0},N={id:`system`,name:``},P=6e4,F=Date.now(),I=F-1560*P,L=F-40*P,R=`data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22264%22%20height%3D%22168%22%3E%3Crect%20width%3D%22264%22%20height%3D%22168%22%20fill%3D%22%2310151a%22%2F%3E%3Crect%20x%3D%2272%22%20y%3D%2262%22%20width%3D%22120%22%20height%3D%2244%22%20rx%3D%2210%22%20fill%3D%22%2358c47a%22%2F%3E%3C%2Fsvg%3E`,z=[{id:`r0`,author:N,text:`Ana added Tomás to the room`,ts:I-P,system:!0},{id:`r1`,author:A,text:`New drag bar is in the library. Bolder, 75% of the gap.`,ts:I,reactions:[{emoji:`🎉`,count:2,mine:!0}]},{id:`r2`,author:j,text:`Tried it on the tablet, the grab area is finally big enough.`,ts:I+2*P},{id:`r3`,author:j,text:`One thing: it disappears on the light theme.`,ts:I+2.4*P,reactions:[{emoji:`👀`,count:1}]},{id:`r4`,author:k,text:`Good catch. It should use the overlay colour, not white.`,ts:I+6*P,re:[`r3`]},{id:`r5`,author:A,text:`Morning. Chat pieces today?`,ts:L},{id:`r6`,author:k,text:`Yes. One set for the sidebar chats and for rooms like this one.`,ts:L+P},{id:`r7`,author:k,text:`Same messages, same composer. The sidebar just switches most of it off.`,ts:L+1.3*P,reactions:[{emoji:`👍`,count:1}]},{id:`r8`,author:A,text:`Here is the mock and the recording from the tablet.`,ts:L+4*P,attachments:[{name:`drag-bar.png`,size:184e3,url:R,kind:`image`},{name:`tablet-run.mov`,size:423e5}]},{id:`r9`,author:j,text:`never mind, wrong room`,ts:L+5*P,redacted:!0},{id:`r10`,author:M,text:`I can keep a summary of this room pinned at the top if that helps. Say "@Pear summarize".`,ts:L+6*P},{id:`r12`,author:M,text:`**So far**

- The new drag bar shipped: \`ResizeHandle\`, 75% of the gap
- It vanishes on the light theme; Sam moves it to the *overlay* colour

To check it:

\`\`\`sh
npm run storybook
\`\`\`

More in [the handle's story](https://peardrive.github.io/pearkit).`,ts:L+7*P},{id:`r11`,author:k,text:`@Pear summarize`,ts:F-5e3,pending:!0}],B=[`Makes sense.`,`Can you show it on the phone width too?`,`I like the compact one for sidebars.`,`Replies need to show who is being answered.`,`ok, trying it now`,`That works for me 🍐`],V={title:`Chat`,tags:[`use/conversation/chat`,`project/rkeychat`],component:y,parameters:{docs:{description:{component:"The chat pieces for every app: `MessageList` (messages grouped by author within five minutes, a line per day, the agent's mark, system lines, struck redacted rows, lighter pending rows; stays at the newest message unless you scrolled up) and `Composer` (a growing pill field; Enter sends, Shift+Enter is a new line on a keyboard). Both are controlled: the app owns the messages and the text. `MessageRow` is one message on its own."}}},argTypes:{look:{control:`inline-radio`,options:[`bubbles`,`flat`]}},args:{messages:z,currentUserId:`me`,look:`bubbles`,compact:!1,showDays:!0,showTimes:!0,onReact:O(),onReply:O(),onOpenAttachment:O()}},H=(e=420,t=560)=>[n=>(0,D.jsx)(i,{className:`overflow-hidden rounded-card border border-overlay/[0.08] bg-background`,style:{width:e,height:t},children:(0,D.jsx)(n,{})})],U={decorators:H()},W={name:`Flat rows`,args:{look:`flat`},decorators:H()},G={name:`Compact, for a sidebar`,args:{compact:!0,showDays:!1},decorators:H(320)},K={args:{messages:[],emptyState:(0,D.jsx)(u,{icon:`message`,title:`Nothing here yet`,description:`Say hello, or drop a file in.`})},decorators:H()},q={name:`MessageRow variants`,render:()=>(0,D.jsxs)(w,{width:420,children:[(0,D.jsx)(C,{title:`A person, first and last of a group`,children:(0,D.jsx)(i,{className:`w-full`,children:(0,D.jsx)(_,{message:z[1],onReact:O(),onReply:O()})})}),(0,D.jsx)(C,{title:`Mine, answering`,children:(0,D.jsx)(i,{className:`w-full`,children:(0,D.jsx)(_,{message:z[4],mine:!0,quoted:[z[3]]})})}),(0,D.jsx)(C,{title:`An agent`,children:(0,D.jsx)(i,{className:`w-full`,children:(0,D.jsx)(_,{message:z[10]})})}),(0,D.jsx)(C,{title:`System, redacted, pending`,children:(0,D.jsxs)(i,{className:`w-full`,children:[(0,D.jsx)(_,{message:z[0]}),(0,D.jsx)(_,{message:z[9]}),(0,D.jsx)(_,{message:z[12],mine:!0})]})}),(0,D.jsx)(C,{title:`Markdown, in a bubble and flat`,children:(0,D.jsxs)(i,{className:`w-full`,children:[(0,D.jsx)(_,{message:z[11],onLinkPress:O()}),(0,D.jsx)(_,{message:{...z[11],id:`mine-md`,author:k},mine:!0,onLinkPress:O()}),(0,D.jsx)(_,{message:z[11],look:`flat`,onLinkPress:O()})]})}),(0,D.jsx)(C,{title:`Attachments`,children:(0,D.jsx)(i,{className:`w-full`,children:(0,D.jsx)(_,{message:z[8],onOpenAttachment:O()})})}),(0,D.jsx)(C,{title:`Flat`,children:(0,D.jsxs)(i,{className:`w-full`,children:[(0,D.jsx)(_,{message:z[1],look:`flat`}),(0,D.jsx)(_,{message:z[2],look:`flat`})]})})]})},J={name:`Composer`,render:()=>(0,D.jsxs)(w,{width:420,children:[(0,D.jsx)(C,{title:`Default`,children:(0,D.jsx)(i,{className:`w-full`,children:(0,D.jsx)(T,{})})}),(0,D.jsx)(C,{title:`Answering someone`,children:(0,D.jsx)(i,{className:`w-full`,children:(0,D.jsx)(T,{replyTo:{name:`Tomás`,text:`One thing: it disappears on the light theme.`}})})}),(0,D.jsx)(C,{title:`Compact`,children:(0,D.jsx)(i,{className:`w-full`,children:(0,D.jsx)(T,{compact:!0})})}),(0,D.jsx)(C,{title:`Disabled`,children:(0,D.jsx)(i,{className:`w-full`,children:(0,D.jsx)(T,{disabled:!0})})})]})},Y={name:`Mixed conversation, bubbles`,decorators:H(),render:()=>{let[e,t]=(0,E.useState)(z.slice(0,12)),[n,a]=(0,E.useState)(``),[o,s]=(0,E.useState)(null),[l,u]=(0,E.useState)(null),[p,h]=(0,E.useState)(null),[g,_]=(0,E.useState)([`🍐`,`✅`]),v=o?e.find(e=>e.id===o):void 0,b=()=>{let e=`m${Date.now()}`;t(t=>[...t,{id:e,author:k,text:(l?`> ${l}\n\n`:``)+n.trim(),ts:Date.now(),re:o?[o]:void 0,pending:!0}]),a(``),s(null),u(null),setTimeout(()=>t(t=>t.map(t=>t.id===e?{...t,pending:!1}:t)),700),setTimeout(()=>t(t=>[...t,{id:`${e}a`,author:A,text:`Makes sense.`,ts:Date.now()}]),2200)},S=(e,n)=>t(t=>t.map(t=>{if(t.id!==e)return t;let r=t.reactions?.find(e=>e.emoji===n),i=(t.reactions??[]).filter(e=>e.emoji!==n),a=r?r.mine?{...r,count:r.count-1,mine:!1}:{...r,count:r.count+1,mine:!0}:{emoji:n,count:1,mine:!0};return{...t,reactions:[...i,a]}}));return(0,D.jsxs)(D.Fragment,{children:[(0,D.jsxs)(i,{className:`flex-row items-center gap-2 border-b border-overlay/[0.06] px-3 py-2`,children:[(0,D.jsxs)(i,{className:`flex-1`,children:[(0,D.jsx)(r,{variant:`label`,weight:`bold`,truncate:!0,children:`Pearkit crew · 4 people`}),(0,D.jsx)(r,{variant:`micro`,tone:`muted`,truncate:!0,children:`A room: people and an agent`})]}),(0,D.jsx)(c,{size:`sm`,variant:`ghost`,icon:`refresh`,accessibilityLabel:`Start over`,onPress:()=>t(z.slice(0,12))})]}),(0,D.jsx)(y,{messages:e,currentUserId:`me`,onReact:S,onReply:e=>{s(e),u(null)},onReplyToSelection:(e,t)=>{s(e.id),u(t)},onMore:h,quickReactions:[...g,...m.filter(e=>!g.includes(e))].slice(0,6),onOpenAttachment:O()}),(0,D.jsx)(x,{value:n,onChangeText:a,onSend:b,onAttach:O(),replyTo:v?{name:v.author.name,text:l??v.text}:null,onCancelReply:()=>{s(null),u(null)},placeholder:`Message Pearkit crew`}),(0,D.jsx)(f,{open:!!p,onClose:()=>h(null),recent:g,onPick:e=>{p&&S(p.id,e),_(t=>d(t,e))}})]})}},X={name:`Older history`,decorators:H(),render:()=>{let[e,t]=(0,E.useState)(z),[n,i]=(0,E.useState)(!1),[a,o]=(0,E.useState)(0),s=a>=3;return(0,D.jsx)(y,{messages:e,currentUserId:`me`,onReachTop:()=>{n||s||(i(!0),setTimeout(()=>{t(e=>{let t=e[0].ts;return[...Array.from({length:20},(e,n)=>({id:`old-${a}-${n}`,author:[A,j,k][n%3],text:`${B[n%B.length]} (${a*20+20-n} back)`,ts:t-(20-n)*7*P})),...e]}),o(e=>e+1),i(!1)},700))},loadingOlder:n,header:s?(0,D.jsx)(r,{variant:`micro`,tone:`subtle`,className:`py-2 text-center`,children:`The beginning of the room`}):null})}},Z=[`Playground`,`Flat`,`Compact`,`Empty`,`Rows`,`ComposerStory`,`Conversation`,`OlderHistory`],U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  decorators: framed()
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Flat rows',
  args: {
    look: 'flat'
  },
  decorators: framed()
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Compact, for a sidebar',
  args: {
    compact: true,
    showDays: false
  },
  decorators: framed(320)
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  args: {
    messages: [],
    emptyState: <EmptyState icon="message" title="Nothing here yet" description="Say hello, or drop a file in." />
  },
  decorators: framed()
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'MessageRow variants',
  render: () => <Column width={420}>
      <Showcase title="A person, first and last of a group">
        <View className="w-full">
          <MessageRow message={ROOM[1]!} onReact={fn()} onReply={fn()} />
        </View>
      </Showcase>
      <Showcase title="Mine, answering">
        <View className="w-full">
          <MessageRow message={ROOM[4]!} mine quoted={[ROOM[3]!]} />
        </View>
      </Showcase>
      <Showcase title="An agent">
        <View className="w-full">
          <MessageRow message={ROOM[10]!} />
        </View>
      </Showcase>
      <Showcase title="System, redacted, pending">
        <View className="w-full">
          <MessageRow message={ROOM[0]!} />
          <MessageRow message={ROOM[9]!} />
          <MessageRow message={ROOM[12]!} mine />
        </View>
      </Showcase>
      <Showcase title="Markdown, in a bubble and flat">
        <View className="w-full">
          <MessageRow message={ROOM[11]!} onLinkPress={fn()} />
          <MessageRow message={{
          ...ROOM[11]!,
          id: 'mine-md',
          author: ME
        }} mine onLinkPress={fn()} />
          <MessageRow message={ROOM[11]!} look="flat" onLinkPress={fn()} />
        </View>
      </Showcase>
      <Showcase title="Attachments">
        <View className="w-full">
          <MessageRow message={ROOM[8]!} onOpenAttachment={fn()} />
        </View>
      </Showcase>
      <Showcase title="Flat">
        <View className="w-full">
          <MessageRow message={ROOM[1]!} look="flat" />
          <MessageRow message={ROOM[2]!} look="flat" />
        </View>
      </Showcase>
    </Column>
}`,...q.parameters?.docs?.source},description:{story:`Every kind of row, on its own.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Composer',
  render: () => <Column width={420}>
      <Showcase title="Default">
        <View className="w-full">
          <ComposerDemo />
        </View>
      </Showcase>
      <Showcase title="Answering someone">
        <View className="w-full">
          <ComposerDemo replyTo={{
          name: 'Tomás',
          text: 'One thing: it disappears on the light theme.'
        }} />
        </View>
      </Showcase>
      <Showcase title="Compact">
        <View className="w-full">
          <ComposerDemo compact />
        </View>
      </Showcase>
      <Showcase title="Disabled">
        <View className="w-full">
          <ComposerDemo disabled />
        </View>
      </Showcase>
    </Column>
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Mixed conversation, bubbles',
  decorators: framed(),
  render: () => {
    const [messages, setMessages] = useState<ChatMessage[]>(ROOM.slice(0, 12));
    const [value, setValue] = useState('');
    const [replyTo, setReplyTo] = useState<string | null>(null);
    const [quoteText, setQuoteText] = useState<string | null>(null);
    const [more, setMore] = useState<ChatMessage | null>(null);
    const [recent, setRecent] = useState<string[]>(['🍐', '✅']); // emoji-ok: reaction and message content
    const quoted = replyTo ? messages.find(m => m.id === replyTo) : undefined;
    const send = () => {
      const id = \`m\${Date.now()}\`;
      setMessages(all => [...all, {
        id,
        author: ME,
        text: (quoteText ? \`> \${quoteText}\\n\\n\` : '') + value.trim(),
        ts: Date.now(),
        re: replyTo ? [replyTo] : undefined,
        pending: true
      }]);
      setValue('');
      setReplyTo(null);
      setQuoteText(null);
      setTimeout(() => setMessages(all => all.map(m => m.id === id ? {
        ...m,
        pending: false
      } : m)), 700);
      setTimeout(() => setMessages(all => [...all, {
        id: \`\${id}a\`,
        author: ANA,
        text: 'Makes sense.',
        ts: Date.now()
      }]), 2200);
    };
    const react = (id: string, emoji: string) => setMessages(all => all.map(m => {
      if (m.id !== id) return m;
      const have = m.reactions?.find(r => r.emoji === emoji);
      const rest = (m.reactions ?? []).filter(r => r.emoji !== emoji);
      const next = have ? have.mine ? {
        ...have,
        count: have.count - 1,
        mine: false
      } : {
        ...have,
        count: have.count + 1,
        mine: true
      } : {
        emoji,
        count: 1,
        mine: true
      };
      return {
        ...m,
        reactions: [...rest, next]
      };
    }));
    return <>
        <View className="flex-row items-center gap-2 border-b border-overlay/[0.06] px-3 py-2">
          <View className="flex-1">
            <Text variant="label" weight="bold" truncate>
              Pearkit crew · 4 people
            </Text>
            <Text variant="micro" tone="muted" truncate>
              A room: people and an agent
            </Text>
          </View>
          <Button size="sm" variant="ghost" icon="refresh" accessibilityLabel="Start over" onPress={() => setMessages(ROOM.slice(0, 12))} />
        </View>
        <MessageList messages={messages} currentUserId="me" onReact={react} onReply={id => {
        setReplyTo(id);
        setQuoteText(null);
      }} onReplyToSelection={(m, text) => {
        setReplyTo(m.id);
        setQuoteText(text);
      }} onMore={setMore} quickReactions={[...recent, ...QUICK_REACTIONS.filter(e => !recent.includes(e))].slice(0, 6)} onOpenAttachment={fn()} />
        <Composer value={value} onChangeText={setValue} onSend={send} onAttach={fn()} replyTo={quoted ? {
        name: quoted.author.name,
        text: quoteText ?? quoted.text
      } : null} onCancelReply={() => {
        setReplyTo(null);
        setQuoteText(null);
      }} placeholder="Message Pearkit crew" />
        <EmojiPicker open={!!more} onClose={() => setMore(null)} recent={recent} onPick={e => {
        if (more) react(more.id, e);
        setRecent(r => pushRecent(r, e));
      }} />
      </>;
  }
}`,...Y.parameters?.docs?.source},description:{story:`A mixed conversation in bubbles, the list and the composer together, with the messages owned by the page around
them. Press a message for its action row (the quick emoji, + for the full list, reply, copy); on the web, select
words inside a message for "Reply to this".`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Older history',
  decorators: framed(),
  render: () => {
    const [messages, setMessages] = useState<ChatMessage[]>(ROOM);
    const [loading, setLoading] = useState(false);
    const [pages, setPages] = useState(0);
    const done = pages >= 3;
    const loadOlder = () => {
      if (loading || done) return;
      setLoading(true);
      setTimeout(() => {
        setMessages(all => {
          const oldest = all[0]!.ts;
          const older = Array.from({
            length: 20
          }, (_, i) => ({
            id: \`old-\${pages}-\${i}\`,
            author: [ANA, TOMAS, ME][i % 3]!,
            text: \`\${LINES[i % LINES.length]} (\${pages * 20 + 20 - i} back)\`,
            ts: oldest - (20 - i) * 7 * min
          }));
          return [...older, ...all];
        });
        setPages(p => p + 1);
        setLoading(false);
      }, 700);
    };
    return <MessageList messages={messages} currentUserId="me" onReachTop={loadOlder} loadingOlder={loading} header={done ? <Text variant="micro" tone="subtle" className="py-2 text-center">
              The beginning of the room
            </Text> : null} />;
  }
}`,...X.parameters?.docs?.source},description:{story:`Scroll to the top: a page of twenty older messages is put in front, and the view stays where it was.`,...X.parameters?.docs?.description}}}})))()}Q();export{G as Compact,J as ComposerStory,Y as Conversation,K as Empty,W as Flat,X as OlderHistory,U as Playground,q as Rows,Z as __namedExportsOrder,V as default};