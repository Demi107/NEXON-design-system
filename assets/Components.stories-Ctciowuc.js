import{j as e}from"./jsx-runtime-DiklIkkE.js";import{r as n}from"./index-DRjF_FHU.js";import{B as c}from"./Button-CeXQaj2d.js";import{A as pa,D as z,H as ma,L as d,I as G,a as N,P as _,T as q}from"./Input-D8iHiPeO.js";import{A as ha,B as ga,C as V,a as Y,T as H,D as ba,b as ya,c as W,d as $,P as xa,E as F,L as Sa,e as M,f as u,S as wa,g as ja,h as U,i as K,V as Ca}from"./LessonPicker-2WHsFzNR.js";import{S as La}from"./SearchBar-D8UCmUK-.js";import"./Icon-SjaEyqMz.js";const Ia={title:"Components",parameters:{layout:"padded"}},t=({children:a,wrap:s=!0})=>e.jsx("div",{style:{display:"flex",gap:12,flexWrap:s?"wrap":"nowrap",alignItems:"center"},children:a}),o=({children:a,w:s=353})=>e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:12,width:s},children:a}),p={render:()=>e.jsxs(o,{children:[e.jsx(c,{label:"Primary - action blue"}),e.jsx(c,{label:"Secondary",variant:"Secondary"}),e.jsx(c,{label:"Ghost",variant:"Ghost"}),e.jsx(c,{label:"Disabled",disabled:!0}),e.jsx("div",{style:{background:"var(--color-bg-brand)",padding:16,borderRadius:16},children:e.jsx(c,{label:"On Brand - only on blue",variant:"On Brand",fullWidth:!0})})]})},m={render:()=>e.jsxs(t,{children:[["Primary","On Brand","Secondary","Ghost"].map(a=>e.jsx(G,{icon:"arrow-left",label:a,variant:a},a)),e.jsx(G,{icon:"brush",label:"Create",variant:"Primary",size:"L"})]})},h={render:function(){const[s,r]=n.useState("");return e.jsxs(o,{children:[e.jsx(N,{label:"What is the little artist's name?",placeholder:"Your child's name",helper:"We only use it for your parents.",value:s,onChange:l=>r(l.target.value)}),e.jsx(N,{label:"Email",defaultValue:"orion@",error:"That email looks unfinished."}),e.jsx(N,{label:"Disabled",disabled:!0,placeholder:"Can't type here"})]})}},g={render:function(){const[s,r]=n.useState(["Happy"]),l=["Happy","Bored","Sleepy","Excited"];return e.jsxs(t,{children:[l.map(i=>e.jsx(Y,{label:i,size:"M",selected:s.includes(i),onClick:()=>r(E=>E.includes(i)?E.filter(ua=>ua!==i):[...E,i])},i)),e.jsx(Y,{label:"Adventure",leadingIcon:"sparkle"})]})}},b={render:()=>e.jsx(o,{children:["Default","Selected","Correct","Incorrect","Disabled"].map((a,s)=>e.jsx(pa,{answerKey:"ABCDE"[s],label:`${a} - 3 squares`,state:a},a))})},y={render:function(){const[s,r]=n.useState(!0);return e.jsxs(t,{children:[e.jsx(U,{checked:s,onChange:r,label:"Music"}),e.jsx(U,{checked:!1,disabled:!0,label:"Disabled"})]})}},x={render:()=>e.jsxs(t,{children:[["Neutral","Brand","Violet","Pink","Lime","Sky","Peach","Success","Warning","Error","Inverse"].map(a=>e.jsx(q,{tone:a,label:a},a)),e.jsx(q,{tone:"Warning",label:"120",leadingIcon:"star"})]})},S={name:"Tabs",render:function(){const[s,r]=n.useState(1);return e.jsx(o,{children:e.jsx(ja,{items:["Tutorial","Practice","Vocabulary"],selected:s,onChange:r})})}},w={render:()=>e.jsxs(o,{children:[e.jsx(_,{value:40,label:"Practice"}),e.jsx(_,{value:75,size:"S",label:"Lesson progress"})]})},j={render:function(){const[s,r]=n.useState(!0);return e.jsxs(o,{children:[e.jsx(M,{label:"Background music",leadingIcon:"volume",trailing:"Toggle",checked:s,onToggle:r}),e.jsx(M,{label:"Language",leadingIcon:"book"}),e.jsx(M,{label:"Log out",trailing:"None"})]})}},C={render:()=>e.jsxs(o,{w:393,children:[e.jsx(K,{title:"Stage 1",onBack:()=>{}}),e.jsx(K,{type:"Large title",title:"Hi Orion!"})]})},L={name:"Bottom Nav",render:function(){const[s,r]=n.useState("home");return e.jsx(ga,{active:s,onNavigate:r})}},v={render:()=>e.jsxs(t,{children:[e.jsx(d,{title:"Play with shapes",meta:"Lesson 1-10",progress:40,hue:"violet"}),e.jsx(d,{title:"Color logic",state:"Completed",hue:"pink"}),e.jsx(d,{title:"Animals",state:"Locked",hue:"lime"}),e.jsx("div",{style:{width:353},children:e.jsx(d,{title:"Night sky",layout:"Horizontal",hue:"sky",meta:"Lesson 4",progress:10})})]})},f={render:()=>e.jsx(t,{children:ma.map((a,s)=>e.jsx(d,{title:`Stage ${s+1}`,hue:a,stageLabel:a},a))})},k={render:()=>e.jsxs(t,{children:[e.jsx(z,{title:"Doing great!",body:"Banana gives you a perfect 10!",primaryLabel:"Next lesson"}),e.jsx(z,{type:"Confirm",title:"Leave the lesson?",body:"Your drawing will be saved.",primaryLabel:"Stay",secondaryLabel:"Leave"})]})},T={render:()=>e.jsxs(o,{children:[e.jsx(V,{sender:"Kid",message:"How do I draw a moon?"}),e.jsx(V,{sender:"AI thinking"}),e.jsx(V,{sender:"AI",message:"Let's start with a dark blue sky, then add a big yellow moon!"})]})},R={render:function(){const[s,r]=n.useState("red");return e.jsxs(o,{w:393,children:[e.jsxs(t,{children:[e.jsx(H,{icon:"brush",label:"Brush",selected:!0}),e.jsx(H,{icon:"eraser",label:"Eraser"}),e.jsx(H,{icon:"magic-eye",label:"Magic Lens",layout:"Icon only"})]}),e.jsx(t,{children:ba.map(l=>e.jsx(ya,{paint:l,selected:l===s,onClick:()=>r(l)},l))}),e.jsxs(t,{children:[e.jsx(W,{time:"60:00"}),e.jsx(W,{time:"00:30",state:"Low time"}),e.jsx(W,{time:"00:00",state:"Time's up"})]}),e.jsx($,{paint:s,onPaint:r}),e.jsx($,{mode:"Collapsed"}),e.jsx(xa,{})]})}},B={name:"Lesson Picker",render:function(){const[s,r]=n.useState("2");return e.jsx(o,{children:e.jsx(Sa,{title:`Lesson ${s}`,subtitle:"The Traffic Light",currentId:s,onSelect:r,lessons:[{id:"1",title:"Lesson 1",subtitle:"The Fruit Garden"},{id:"2",title:"Lesson 2",subtitle:"The Traffic Light"},{id:"3",title:"Lesson 3",subtitle:"The Rocket",locked:!0}]})})}},P={render:function(){const[s,r]=n.useState("");return e.jsx(o,{children:e.jsx(La,{value:s,onChange:r,onCancel:()=>r("")})})}},I={render:()=>e.jsxs(o,{children:[e.jsxs(t,{wrap:!1,children:[e.jsx(u,{weekday:"Sun",date:"7",state:"Done"}),e.jsx(u,{weekday:"Mon",date:"8",state:"Missed"}),e.jsx(u,{weekday:"Tue",date:"9",state:"Today"}),e.jsx(u,{weekday:"Wed",date:"10"})]}),e.jsx(wa,{title:"Today",value:"100%",progress:100,body:"You finished all lessons today!",timeLeft:"2h left",points:30})]})},D={render:()=>e.jsx(Ca,{word:"square",partOfSpeech:"noun",ipa:"/skweər/",definition:"A flat shape with four equal sides and four corners."})},A={render:()=>e.jsx(t,{children:["S","M","L","XL"].map(a=>e.jsx(ha,{size:a,initials:"OR",online:a==="M"},a))})},O={render:()=>e.jsxs(t,{children:[e.jsx("div",{style:{width:353},children:e.jsx(F,{title:"Oh no!",body:"We can't find that. Try another word!",actionLabel:"Clear search"})}),e.jsx("div",{style:{width:353,background:"var(--color-bg-brand)",padding:16,borderRadius:16},children:e.jsx(F,{tone:"On Brand",title:"Oops!",body:"This page went on an adventure.",actionLabel:"Go home"})})]})};var X,J,Q;p.parameters={...p.parameters,docs:{...(X=p.parameters)==null?void 0:X.docs,source:{originalSource:`{
  render: () => <Col>
      <Button label="Primary - action blue" />
      <Button label="Secondary" variant="Secondary" />
      <Button label="Ghost" variant="Ghost" />
      <Button label="Disabled" disabled />
      <div style={{
      background: 'var(--color-bg-brand)',
      padding: 16,
      borderRadius: 16
    }}><Button label="On Brand - only on blue" variant="On Brand" fullWidth /></div>
    </Col>
}`,...(Q=(J=p.parameters)==null?void 0:J.docs)==null?void 0:Q.source}}};var Z,ee,ae;m.parameters={...m.parameters,docs:{...(Z=m.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  render: () => <Row>{(['Primary', 'On Brand', 'Secondary', 'Ghost'] as const).map(v => <IconButton key={v} icon="arrow-left" label={v} variant={v} />)}<IconButton icon="brush" label="Create" variant="Primary" size="L" /></Row>
}`,...(ae=(ee=m.parameters)==null?void 0:ee.docs)==null?void 0:ae.source}}};var se,re,te;h.parameters={...h.parameters,docs:{...(se=h.parameters)==null?void 0:se.docs,source:{originalSource:`{
  render: function R() {
    const [v, setV] = useState('');
    return <Col><Input label="What is the little artist's name?" placeholder="Your child's name" helper="We only use it for your parents." value={v} onChange={e => setV(e.target.value)} /><Input label="Email" defaultValue="orion@" error="That email looks unfinished." /><Input label="Disabled" disabled placeholder="Can't type here" /></Col>;
  }
}`,...(te=(re=h.parameters)==null?void 0:re.docs)==null?void 0:te.source}}};var oe,ne,le;g.parameters={...g.parameters,docs:{...(oe=g.parameters)==null?void 0:oe.docs,source:{originalSource:`{
  render: function R() {
    const [sel, setSel] = useState(['Happy']);
    const items = ['Happy', 'Bored', 'Sleepy', 'Excited'];
    return <Row>{items.map(i => <Chip key={i} label={i} size="M" selected={sel.includes(i)} onClick={() => setSel(s => s.includes(i) ? s.filter(x => x !== i) : [...s, i])} />)}<Chip label="Adventure" leadingIcon="sparkle" /></Row>;
  }
}`,...(le=(ne=g.parameters)==null?void 0:ne.docs)==null?void 0:le.source}}};var ie,ce,de;b.parameters={...b.parameters,docs:{...(ie=b.parameters)==null?void 0:ie.docs,source:{originalSource:"{\n  render: () => <Col>{(['Default', 'Selected', 'Correct', 'Incorrect', 'Disabled'] as const).map((s, i) => <AnswerOption key={s} answerKey={'ABCDE'[i]} label={`${s} - 3 squares`} state={s} />)}</Col>\n}",...(de=(ce=b.parameters)==null?void 0:ce.docs)==null?void 0:de.source}}};var ue,pe,me;y.parameters={...y.parameters,docs:{...(ue=y.parameters)==null?void 0:ue.docs,source:{originalSource:`{
  render: function R() {
    const [on, setOn] = useState(true);
    return <Row><Toggle checked={on} onChange={setOn} label="Music" /><Toggle checked={false} disabled label="Disabled" /></Row>;
  }
}`,...(me=(pe=y.parameters)==null?void 0:pe.docs)==null?void 0:me.source}}};var he,ge,be;x.parameters={...x.parameters,docs:{...(he=x.parameters)==null?void 0:he.docs,source:{originalSource:`{
  render: () => <Row>{(['Neutral', 'Brand', 'Violet', 'Pink', 'Lime', 'Sky', 'Peach', 'Success', 'Warning', 'Error', 'Inverse'] as const).map(t => <Tag key={t} tone={t} label={t} />)}<Tag tone="Warning" label="120" leadingIcon="star" /></Row>
}`,...(be=(ge=x.parameters)==null?void 0:ge.docs)==null?void 0:be.source}}};var ye,xe,Se;S.parameters={...S.parameters,docs:{...(ye=S.parameters)==null?void 0:ye.docs,source:{originalSource:`{
  name: 'Tabs',
  render: function R() {
    const [i, setI] = useState(1);
    return <Col><Tabs items={['Tutorial', 'Practice', 'Vocabulary']} selected={i} onChange={setI} /></Col>;
  }
}`,...(Se=(xe=S.parameters)==null?void 0:xe.docs)==null?void 0:Se.source}}};var we,je,Ce;w.parameters={...w.parameters,docs:{...(we=w.parameters)==null?void 0:we.docs,source:{originalSource:`{
  render: () => <Col><ProgressBar value={40} label="Practice" /><ProgressBar value={75} size="S" label="Lesson progress" /></Col>
}`,...(Ce=(je=w.parameters)==null?void 0:je.docs)==null?void 0:Ce.source}}};var Le,ve,fe;j.parameters={...j.parameters,docs:{...(Le=j.parameters)==null?void 0:Le.docs,source:{originalSource:`{
  render: function R() {
    const [on, setOn] = useState(true);
    return <Col><ListRow label="Background music" leadingIcon="volume" trailing="Toggle" checked={on} onToggle={setOn} /><ListRow label="Language" leadingIcon="book" /><ListRow label="Log out" trailing="None" /></Col>;
  }
}`,...(fe=(ve=j.parameters)==null?void 0:ve.docs)==null?void 0:fe.source}}};var ke,Te,Re;C.parameters={...C.parameters,docs:{...(ke=C.parameters)==null?void 0:ke.docs,source:{originalSource:`{
  render: () => <Col w={393}><TopBar title="Stage 1" onBack={() => {}} /><TopBar type="Large title" title="Hi Orion!" /></Col>
}`,...(Re=(Te=C.parameters)==null?void 0:Te.docs)==null?void 0:Re.source}}};var Be,Pe,Ie;L.parameters={...L.parameters,docs:{...(Be=L.parameters)==null?void 0:Be.docs,source:{originalSource:`{
  name: 'Bottom Nav',
  render: function R() {
    const [a, setA] = useState('home');
    return <BottomNav active={a} onNavigate={setA} />;
  }
}`,...(Ie=(Pe=L.parameters)==null?void 0:Pe.docs)==null?void 0:Ie.source}}};var De,Ae,Oe;v.parameters={...v.parameters,docs:{...(De=v.parameters)==null?void 0:De.docs,source:{originalSource:`{
  render: () => <Row>
      <LessonCard title="Play with shapes" meta="Lesson 1-10" progress={40} hue="violet" />
      <LessonCard title="Color logic" state="Completed" hue="pink" />
      <LessonCard title="Animals" state="Locked" hue="lime" />
      <div style={{
      width: 353
    }}><LessonCard title="Night sky" layout="Horizontal" hue="sky" meta="Lesson 4" progress={10} /></div>
    </Row>
}`,...(Oe=(Ae=v.parameters)==null?void 0:Ae.docs)==null?void 0:Oe.source}}};var Ee,Ne,Ve;f.parameters={...f.parameters,docs:{...(Ee=f.parameters)==null?void 0:Ee.docs,source:{originalSource:"{\n  render: () => <Row>{HUE_ROTATION.map((h, i) => <LessonCard key={h} title={`Stage ${i + 1}`} hue={h} stageLabel={h} />)}</Row>\n}",...(Ve=(Ne=f.parameters)==null?void 0:Ne.docs)==null?void 0:Ve.source}}};var He,We,Me;k.parameters={...k.parameters,docs:{...(He=k.parameters)==null?void 0:He.docs,source:{originalSource:`{
  render: () => <Row><Dialog title="Doing great!" body="Banana gives you a perfect 10!" primaryLabel="Next lesson" /><Dialog type="Confirm" title="Leave the lesson?" body="Your drawing will be saved." primaryLabel="Stay" secondaryLabel="Leave" /></Row>
}`,...(Me=(We=k.parameters)==null?void 0:We.docs)==null?void 0:Me.source}}};var ze,Ge,_e;T.parameters={...T.parameters,docs:{...(ze=T.parameters)==null?void 0:ze.docs,source:{originalSource:`{
  render: () => <Col><ChatBubble sender="Kid" message="How do I draw a moon?" /><ChatBubble sender="AI thinking" /><ChatBubble sender="AI" message="Let's start with a dark blue sky, then add a big yellow moon!" /></Col>
}`,...(_e=(Ge=T.parameters)==null?void 0:Ge.docs)==null?void 0:_e.source}}};var qe,Ye,$e;R.parameters={...R.parameters,docs:{...(qe=R.parameters)==null?void 0:qe.docs,source:{originalSource:`{
  render: function R() {
    const [paint, setPaint] = useState<(typeof DEFAULT_PAINTS)[number]>('red');
    return <Col w={393}>
        <Row><ToolButton icon="brush" label="Brush" selected /><ToolButton icon="eraser" label="Eraser" /><ToolButton icon="magic-eye" label="Magic Lens" layout="Icon only" /></Row>
        <Row>{DEFAULT_PAINTS.map(p => <ColorSwatch key={p} paint={p} selected={p === paint} onClick={() => setPaint(p)} />)}</Row>
        <Row><Timer time="60:00" /><Timer time="00:30" state="Low time" /><Timer time="00:00" state="Time's up" /></Row>
        <ToolDock paint={paint} onPaint={setPaint} />
        <ToolDock mode="Collapsed" />
        <PracticeCanvas />
      </Col>;
  }
}`,...($e=(Ye=R.parameters)==null?void 0:Ye.docs)==null?void 0:$e.source}}};var Fe,Ue,Ke;B.parameters={...B.parameters,docs:{...(Fe=B.parameters)==null?void 0:Fe.docs,source:{originalSource:`{
  name: 'Lesson Picker',
  render: function R() {
    const [c, setC] = useState('2');
    return <Col><LessonPicker title={\`Lesson \${c}\`} subtitle="The Traffic Light" currentId={c} onSelect={setC} lessons={[{
        id: '1',
        title: 'Lesson 1',
        subtitle: 'The Fruit Garden'
      }, {
        id: '2',
        title: 'Lesson 2',
        subtitle: 'The Traffic Light'
      }, {
        id: '3',
        title: 'Lesson 3',
        subtitle: 'The Rocket',
        locked: true
      }]} /></Col>;
  }
}`,...(Ke=(Ue=B.parameters)==null?void 0:Ue.docs)==null?void 0:Ke.source}}};var Xe,Je,Qe;P.parameters={...P.parameters,docs:{...(Xe=P.parameters)==null?void 0:Xe.docs,source:{originalSource:`{
  render: function R() {
    const [v, setV] = useState('');
    return <Col><SearchBar value={v} onChange={setV} onCancel={() => setV('')} /></Col>;
  }
}`,...(Qe=(Je=P.parameters)==null?void 0:Je.docs)==null?void 0:Qe.source}}};var Ze,ea,aa;I.parameters={...I.parameters,docs:{...(Ze=I.parameters)==null?void 0:Ze.docs,source:{originalSource:`{
  render: () => <Col><Row wrap={false}><DayPill weekday="Sun" date="7" state="Done" /><DayPill weekday="Mon" date="8" state="Missed" /><DayPill weekday="Tue" date="9" state="Today" /><DayPill weekday="Wed" date="10" /></Row><StreakCard title="Today" value="100%" progress={100} body="You finished all lessons today!" timeLeft="2h left" points={30} /></Col>
}`,...(aa=(ea=I.parameters)==null?void 0:ea.docs)==null?void 0:aa.source}}};var sa,ra,ta;D.parameters={...D.parameters,docs:{...(sa=D.parameters)==null?void 0:sa.docs,source:{originalSource:`{
  render: () => <VocabularyCard word="square" partOfSpeech="noun" ipa="/skweər/" definition="A flat shape with four equal sides and four corners." />
}`,...(ta=(ra=D.parameters)==null?void 0:ra.docs)==null?void 0:ta.source}}};var oa,na,la;A.parameters={...A.parameters,docs:{...(oa=A.parameters)==null?void 0:oa.docs,source:{originalSource:`{
  render: () => <Row>{(['S', 'M', 'L', 'XL'] as const).map(s => <Avatar key={s} size={s} initials="OR" online={s === 'M'} />)}</Row>
}`,...(la=(na=A.parameters)==null?void 0:na.docs)==null?void 0:la.source}}};var ia,ca,da;O.parameters={...O.parameters,docs:{...(ia=O.parameters)==null?void 0:ia.docs,source:{originalSource:`{
  render: () => <Row><div style={{
      width: 353
    }}><EmptyState title="Oh no!" body="We can't find that. Try another word!" actionLabel="Clear search" /></div><div style={{
      width: 353,
      background: 'var(--color-bg-brand)',
      padding: 16,
      borderRadius: 16
    }}><EmptyState tone="On Brand" title="Oops!" body="This page went on an adventure." actionLabel="Go home" /></div></Row>
}`,...(da=(ca=O.parameters)==null?void 0:ca.docs)==null?void 0:da.source}}};const Da=["ButtonVariants","IconButtons","Inputs","Chips","AnswerOptions","Toggles","Tags","TabsStory","Progress","ListRows","TopBars","BottomNavStory","LessonCards","HueRotation","Dialogs","ChatBubbles","Drawing","LessonPickerStory","Search","Streak","Vocabulary","Avatars","EmptyStates"];export{b as AnswerOptions,A as Avatars,L as BottomNavStory,p as ButtonVariants,T as ChatBubbles,g as Chips,k as Dialogs,R as Drawing,O as EmptyStates,f as HueRotation,m as IconButtons,h as Inputs,v as LessonCards,B as LessonPickerStory,j as ListRows,w as Progress,P as Search,I as Streak,S as TabsStory,x as Tags,y as Toggles,C as TopBars,D as Vocabulary,Da as __namedExportsOrder,Ia as default};
