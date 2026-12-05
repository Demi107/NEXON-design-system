import{j as e}from"./jsx-runtime-BYYWji4R.js";import{r as n}from"./index-ClcD9ViR.js";import{B as l}from"./Button-Dh29T7SB.js";import{I as N}from"./IconButton-DXSzXeT2.js";import{I as V}from"./Input-BbQ8R7J8.js";import{C as _}from"./Chip--sud6kDe.js";import{A as pr}from"./AnswerOption-BhV-D1KV.js";import{T as q}from"./Toggle-xFPcCNGn.js";import{T as Y}from"./Tag-DPLuDwFH.js";import{T as mr}from"./Tabs-CRXtEIc5.js";import{P as $}from"./ProgressBar-Cnskm0Sp.js";import{L as H}from"./ListRow-IbuKHiE6.js";import{T as F}from"./TopBar-BV6cDcTu.js";import{B as br}from"./BottomNav-DUw8D7p7.js";import{H as gr,L as d}from"./LessonCard-DuTE3sDi.js";import{D as U}from"./Dialog-BuVjvaxA.js";import{C as W}from"./ChatBubble-CiOMF5Fo.js";import{T as M,D as hr,C as yr,a as z,b as G,P as xr}from"./Drawing-DOArz9O5.js";import{L as Sr}from"./LessonPicker-BjmcHUzg.js";import{S as fr}from"./SearchBar-CTe5VvLG.js";import{D as u,S as wr}from"./Streak-9X7ZE4We.js";import{V as jr}from"./VocabularyCard-CX28yGBK.js";import{A as Cr}from"./Avatar-CxgtfBPe.js";import{E as K}from"./EmptyState-Ckfz1Gjl.js";import"./_commonjsHelpers-Cpj98o6Y.js";import"./Icon-BDBSMS6i.js";import"./cx-DlPFGSwc.js";import"./Spinner-n1H87xBw.js";const Qr={title:"Components/All variants",parameters:{layout:"padded",controls:{disable:!0}}},t=({children:r,wrap:a=!0})=>e.jsx("div",{style:{display:"flex",gap:12,flexWrap:a?"wrap":"nowrap",alignItems:"center"},children:r}),o=({children:r,w:a=353})=>e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:12,width:a},children:r}),p={render:()=>e.jsxs(o,{children:[e.jsx(l,{label:"Primary - action blue"}),e.jsx(l,{label:"Secondary",variant:"Secondary"}),e.jsx(l,{label:"Tertiary",variant:"Tertiary"}),e.jsx(l,{label:"Continue with Apple",variant:"Social",provider:"apple"}),e.jsx(l,{label:"Loading",loading:!0}),e.jsx(l,{label:"Disabled",disabled:!0}),e.jsx("div",{style:{background:"var(--color-bg-brand)",padding:16,borderRadius:16},children:e.jsx(l,{label:"Primary Inverse - only on blue",variant:"Primary",appearance:"Inverse",fullWidth:!0})})]})},m={render:()=>e.jsxs(t,{children:[["Primary","Secondary","Tertiary"].map(r=>e.jsx(N,{icon:"arrow-left",label:r,variant:r,appearance:"Default"},r)),e.jsx(N,{icon:"arrow-left",label:"Back"}),e.jsx(N,{icon:"brush",label:"Create",variant:"Primary",size:"L"})]})},b={render:function(){const[a,s]=n.useState("");return e.jsxs(o,{children:[e.jsx(V,{label:"What is the little artist's name?",placeholder:"Your child's name",helper:"We only use it for your parents.",value:a,onChange:i=>s(i.target.value)}),e.jsx(V,{label:"Email",defaultValue:"orion@",error:"That email looks unfinished."}),e.jsx(V,{label:"Disabled",disabled:!0,placeholder:"Can't type here"})]})}},g={render:function(){const[a,s]=n.useState(["Happy"]),i=["Happy","Bored","Sleepy","Excited"];return e.jsxs(t,{children:[i.map(c=>e.jsx(_,{label:c,size:"M",selected:a.includes(c),onClick:()=>s(E=>E.includes(c)?E.filter(ur=>ur!==c):[...E,c])},c)),e.jsx(_,{label:"Adventure",leadingIcon:"sparkle"})]})}},h={render:()=>e.jsx(o,{children:["Default","Selected","Correct","Incorrect","Disabled"].map((r,a)=>e.jsx(pr,{answerKey:"ABCDE"[a],label:`${r} - 3 squares`,state:r},r))})},y={render:function(){const[a,s]=n.useState(!0);return e.jsxs(t,{children:[e.jsx(q,{checked:a,onChange:s,label:"Music"}),e.jsx(q,{checked:!1,disabled:!0,label:"Disabled"})]})}},x={render:()=>e.jsxs(t,{children:[["Neutral","Brand","Violet","Pink","Lime","Sky","Peach","Success","Warning","Error","Inverse"].map(r=>e.jsx(Y,{tone:r,label:r},r)),e.jsx(Y,{tone:"Warning",label:"120",leadingIcon:"star"})]})},S={name:"Tabs",render:function(){const[a,s]=n.useState(1);return e.jsx(o,{children:e.jsx(mr,{items:["Tutorial","Practice","Vocabulary"],selected:a,onChange:s})})}},f={render:()=>e.jsxs(o,{children:[e.jsx($,{value:40,label:"Practice"}),e.jsx($,{value:75,size:"S",label:"Lesson progress"})]})},w={render:function(){const[a,s]=n.useState(!0);return e.jsxs(o,{children:[e.jsx(H,{label:"Background music",leadingIcon:"volume",trailing:"Toggle",checked:a,onToggle:s}),e.jsx(H,{label:"Language",leadingIcon:"book"}),e.jsx(H,{label:"Log out",trailing:"None"})]})}},j={render:()=>e.jsxs(o,{w:393,children:[e.jsx(F,{title:"Stage 1",onBack:()=>{}}),e.jsx(F,{type:"Large title",title:"Hi Orion!"})]})},C={name:"Bottom Nav",render:function(){const[a,s]=n.useState("home");return e.jsx(br,{active:a,onNavigate:s})}},v={render:()=>e.jsxs(t,{children:[e.jsx(d,{title:"Play with shapes",meta:"Lesson 1-10",progress:40,hue:"violet"}),e.jsx(d,{title:"Color logic",state:"Completed",hue:"pink"}),e.jsx(d,{title:"Animals",state:"Locked",hue:"lime"}),e.jsx("div",{style:{width:353},children:e.jsx(d,{title:"Night sky",layout:"Horizontal",hue:"sky",meta:"Lesson 4",progress:10})})]})},L={render:()=>e.jsx(t,{children:gr.map((r,a)=>e.jsx(d,{title:`Stage ${a+1}`,hue:r,stageLabel:r},r))})},T={render:()=>e.jsxs(t,{children:[e.jsx(U,{title:"Doing great!",body:"Banana gives you a perfect 10!",primaryLabel:"Next lesson"}),e.jsx(U,{type:"Confirm",title:"Leave the lesson?",body:"Your drawing will be saved.",primaryLabel:"Stay",secondaryLabel:"Leave"})]})},k={render:()=>e.jsxs(o,{children:[e.jsx(W,{sender:"Kid",message:"How do I draw a moon?"}),e.jsx(W,{sender:"AI thinking"}),e.jsx(W,{sender:"AI",message:"Let's start with a dark blue sky, then add a big yellow moon!"})]})},R={render:function(){const[a,s]=n.useState("red");return e.jsxs(o,{w:393,children:[e.jsxs(t,{children:[e.jsx(M,{icon:"brush",label:"Brush",selected:!0}),e.jsx(M,{icon:"eraser",label:"Eraser"}),e.jsx(M,{icon:"magic-eye",label:"Magic Lens",layout:"Icon only"})]}),e.jsx(t,{children:hr.map(i=>e.jsx(yr,{paint:i,selected:i===a,onClick:()=>s(i)},i))}),e.jsxs(t,{children:[e.jsx(z,{time:"60:00"}),e.jsx(z,{time:"00:30",state:"Low time"}),e.jsx(z,{time:"00:00",state:"Time's up"})]}),e.jsx(G,{paint:a,onPaint:s}),e.jsx(G,{mode:"Collapsed"}),e.jsx(xr,{})]})}},B={name:"Lesson Picker",render:function(){const[a,s]=n.useState("2");return e.jsx(o,{children:e.jsx(Sr,{title:`Lesson ${a}`,subtitle:"The Traffic Light",currentId:a,onSelect:s,lessons:[{id:"1",title:"Lesson 1",subtitle:"The Fruit Garden"},{id:"2",title:"Lesson 2",subtitle:"The Traffic Light"},{id:"3",title:"Lesson 3",subtitle:"The Rocket",locked:!0}]})})}},I={render:function(){const[a,s]=n.useState("");return e.jsx(o,{children:e.jsx(fr,{value:a,onChange:s,onCancel:()=>s("")})})}},P={render:()=>e.jsxs(o,{children:[e.jsxs(t,{wrap:!1,children:[e.jsx(u,{weekday:"Sun",date:"7",state:"Done"}),e.jsx(u,{weekday:"Mon",date:"8",state:"Missed"}),e.jsx(u,{weekday:"Tue",date:"9",state:"Today"}),e.jsx(u,{weekday:"Wed",date:"10"})]}),e.jsx(wr,{title:"Today",value:"100%",progress:100,body:"You finished all lessons today!",timeLeft:"2h left",points:30})]})},D={render:()=>e.jsx(jr,{word:"square",partOfSpeech:"noun",ipa:"/skweər/",definition:"A flat shape with four equal sides and four corners."})},A={render:()=>e.jsx(t,{children:["S","M","L","XL"].map(r=>e.jsx(Cr,{size:r,initials:"OR",online:r==="M"},r))})},O={render:()=>e.jsxs(t,{children:[e.jsx("div",{style:{width:353},children:e.jsx(K,{title:"Oh no!",body:"We can't find that. Try another word!",actionLabel:"Clear search"})}),e.jsx("div",{style:{width:353,background:"var(--color-bg-brand)",padding:16,borderRadius:16},children:e.jsx(K,{tone:"On Brand",title:"Oops!",body:"This page went on an adventure.",actionLabel:"Go home"})})]})};var X,J,Q;p.parameters={...p.parameters,docs:{...(X=p.parameters)==null?void 0:X.docs,source:{originalSource:`{
  render: () => <Col>
      <Button label="Primary - action blue" />
      <Button label="Secondary" variant="Secondary" />
      <Button label="Tertiary" variant="Tertiary" />
      <Button label="Continue with Apple" variant="Social" provider="apple" />
      <Button label="Loading" loading />
      <Button label="Disabled" disabled />
      <div style={{
      background: 'var(--color-bg-brand)',
      padding: 16,
      borderRadius: 16
    }}><Button label="Primary Inverse - only on blue" variant="Primary" appearance="Inverse" fullWidth /></div>
    </Col>
}`,...(Q=(J=p.parameters)==null?void 0:J.docs)==null?void 0:Q.source}}};var Z,ee,re;m.parameters={...m.parameters,docs:{...(Z=m.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  render: () => <Row>{(['Primary', 'Secondary', 'Tertiary'] as const).map(v => <IconButton key={v} icon="arrow-left" label={v} variant={v} appearance="Default" />)}<IconButton icon="arrow-left" label="Back" /><IconButton icon="brush" label="Create" variant="Primary" size="L" /></Row>
}`,...(re=(ee=m.parameters)==null?void 0:ee.docs)==null?void 0:re.source}}};var ae,se,te;b.parameters={...b.parameters,docs:{...(ae=b.parameters)==null?void 0:ae.docs,source:{originalSource:`{
  render: function R() {
    const [v, setV] = useState('');
    return <Col><Input label="What is the little artist's name?" placeholder="Your child's name" helper="We only use it for your parents." value={v} onChange={e => setV(e.target.value)} /><Input label="Email" defaultValue="orion@" error="That email looks unfinished." /><Input label="Disabled" disabled placeholder="Can't type here" /></Col>;
  }
}`,...(te=(se=b.parameters)==null?void 0:se.docs)==null?void 0:te.source}}};var oe,ne,ie;g.parameters={...g.parameters,docs:{...(oe=g.parameters)==null?void 0:oe.docs,source:{originalSource:`{
  render: function R() {
    const [sel, setSel] = useState(['Happy']);
    const items = ['Happy', 'Bored', 'Sleepy', 'Excited'];
    return <Row>{items.map(i => <Chip key={i} label={i} size="M" selected={sel.includes(i)} onClick={() => setSel(s => s.includes(i) ? s.filter(x => x !== i) : [...s, i])} />)}<Chip label="Adventure" leadingIcon="sparkle" /></Row>;
  }
}`,...(ie=(ne=g.parameters)==null?void 0:ne.docs)==null?void 0:ie.source}}};var le,ce,de;h.parameters={...h.parameters,docs:{...(le=h.parameters)==null?void 0:le.docs,source:{originalSource:"{\n  render: () => <Col>{(['Default', 'Selected', 'Correct', 'Incorrect', 'Disabled'] as const).map((s, i) => <AnswerOption key={s} answerKey={'ABCDE'[i]} label={`${s} - 3 squares`} state={s} />)}</Col>\n}",...(de=(ce=h.parameters)==null?void 0:ce.docs)==null?void 0:de.source}}};var ue,pe,me;y.parameters={...y.parameters,docs:{...(ue=y.parameters)==null?void 0:ue.docs,source:{originalSource:`{
  render: function R() {
    const [on, setOn] = useState(true);
    return <Row><Toggle checked={on} onChange={setOn} label="Music" /><Toggle checked={false} disabled label="Disabled" /></Row>;
  }
}`,...(me=(pe=y.parameters)==null?void 0:pe.docs)==null?void 0:me.source}}};var be,ge,he;x.parameters={...x.parameters,docs:{...(be=x.parameters)==null?void 0:be.docs,source:{originalSource:`{
  render: () => <Row>{(['Neutral', 'Brand', 'Violet', 'Pink', 'Lime', 'Sky', 'Peach', 'Success', 'Warning', 'Error', 'Inverse'] as const).map(t => <Tag key={t} tone={t} label={t} />)}<Tag tone="Warning" label="120" leadingIcon="star" /></Row>
}`,...(he=(ge=x.parameters)==null?void 0:ge.docs)==null?void 0:he.source}}};var ye,xe,Se;S.parameters={...S.parameters,docs:{...(ye=S.parameters)==null?void 0:ye.docs,source:{originalSource:`{
  name: 'Tabs',
  render: function R() {
    const [i, setI] = useState(1);
    return <Col><Tabs items={['Tutorial', 'Practice', 'Vocabulary']} selected={i} onChange={setI} /></Col>;
  }
}`,...(Se=(xe=S.parameters)==null?void 0:xe.docs)==null?void 0:Se.source}}};var fe,we,je;f.parameters={...f.parameters,docs:{...(fe=f.parameters)==null?void 0:fe.docs,source:{originalSource:`{
  render: () => <Col><ProgressBar value={40} label="Practice" /><ProgressBar value={75} size="S" label="Lesson progress" /></Col>
}`,...(je=(we=f.parameters)==null?void 0:we.docs)==null?void 0:je.source}}};var Ce,ve,Le;w.parameters={...w.parameters,docs:{...(Ce=w.parameters)==null?void 0:Ce.docs,source:{originalSource:`{
  render: function R() {
    const [on, setOn] = useState(true);
    return <Col><ListRow label="Background music" leadingIcon="volume" trailing="Toggle" checked={on} onToggle={setOn} /><ListRow label="Language" leadingIcon="book" /><ListRow label="Log out" trailing="None" /></Col>;
  }
}`,...(Le=(ve=w.parameters)==null?void 0:ve.docs)==null?void 0:Le.source}}};var Te,ke,Re;j.parameters={...j.parameters,docs:{...(Te=j.parameters)==null?void 0:Te.docs,source:{originalSource:`{
  render: () => <Col w={393}><TopBar title="Stage 1" onBack={() => {}} /><TopBar type="Large title" title="Hi Orion!" /></Col>
}`,...(Re=(ke=j.parameters)==null?void 0:ke.docs)==null?void 0:Re.source}}};var Be,Ie,Pe;C.parameters={...C.parameters,docs:{...(Be=C.parameters)==null?void 0:Be.docs,source:{originalSource:`{
  name: 'Bottom Nav',
  render: function R() {
    const [a, setA] = useState('home');
    return <BottomNav active={a} onNavigate={setA} />;
  }
}`,...(Pe=(Ie=C.parameters)==null?void 0:Ie.docs)==null?void 0:Pe.source}}};var De,Ae,Oe;v.parameters={...v.parameters,docs:{...(De=v.parameters)==null?void 0:De.docs,source:{originalSource:`{
  render: () => <Row>
      <LessonCard title="Play with shapes" meta="Lesson 1-10" progress={40} hue="violet" />
      <LessonCard title="Color logic" state="Completed" hue="pink" />
      <LessonCard title="Animals" state="Locked" hue="lime" />
      <div style={{
      width: 353
    }}><LessonCard title="Night sky" layout="Horizontal" hue="sky" meta="Lesson 4" progress={10} /></div>
    </Row>
}`,...(Oe=(Ae=v.parameters)==null?void 0:Ae.docs)==null?void 0:Oe.source}}};var Ee,Ne,Ve;L.parameters={...L.parameters,docs:{...(Ee=L.parameters)==null?void 0:Ee.docs,source:{originalSource:"{\n  render: () => <Row>{HUE_ROTATION.map((h, i) => <LessonCard key={h} title={`Stage ${i + 1}`} hue={h} stageLabel={h} />)}</Row>\n}",...(Ve=(Ne=L.parameters)==null?void 0:Ne.docs)==null?void 0:Ve.source}}};var He,We,Me;T.parameters={...T.parameters,docs:{...(He=T.parameters)==null?void 0:He.docs,source:{originalSource:`{
  render: () => <Row><Dialog title="Doing great!" body="Banana gives you a perfect 10!" primaryLabel="Next lesson" /><Dialog type="Confirm" title="Leave the lesson?" body="Your drawing will be saved." primaryLabel="Stay" secondaryLabel="Leave" /></Row>
}`,...(Me=(We=T.parameters)==null?void 0:We.docs)==null?void 0:Me.source}}};var ze,_e,qe;k.parameters={...k.parameters,docs:{...(ze=k.parameters)==null?void 0:ze.docs,source:{originalSource:`{
  render: () => <Col><ChatBubble sender="Kid" message="How do I draw a moon?" /><ChatBubble sender="AI thinking" /><ChatBubble sender="AI" message="Let's start with a dark blue sky, then add a big yellow moon!" /></Col>
}`,...(qe=(_e=k.parameters)==null?void 0:_e.docs)==null?void 0:qe.source}}};var Ye,$e,Fe;R.parameters={...R.parameters,docs:{...(Ye=R.parameters)==null?void 0:Ye.docs,source:{originalSource:`{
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
}`,...(Fe=($e=R.parameters)==null?void 0:$e.docs)==null?void 0:Fe.source}}};var Ue,Ge,Ke;B.parameters={...B.parameters,docs:{...(Ue=B.parameters)==null?void 0:Ue.docs,source:{originalSource:`{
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
}`,...(Ke=(Ge=B.parameters)==null?void 0:Ge.docs)==null?void 0:Ke.source}}};var Xe,Je,Qe;I.parameters={...I.parameters,docs:{...(Xe=I.parameters)==null?void 0:Xe.docs,source:{originalSource:`{
  render: function R() {
    const [v, setV] = useState('');
    return <Col><SearchBar value={v} onChange={setV} onCancel={() => setV('')} /></Col>;
  }
}`,...(Qe=(Je=I.parameters)==null?void 0:Je.docs)==null?void 0:Qe.source}}};var Ze,er,rr;P.parameters={...P.parameters,docs:{...(Ze=P.parameters)==null?void 0:Ze.docs,source:{originalSource:`{
  render: () => <Col><Row wrap={false}><DayPill weekday="Sun" date="7" state="Done" /><DayPill weekday="Mon" date="8" state="Missed" /><DayPill weekday="Tue" date="9" state="Today" /><DayPill weekday="Wed" date="10" /></Row><StreakCard title="Today" value="100%" progress={100} body="You finished all lessons today!" timeLeft="2h left" points={30} /></Col>
}`,...(rr=(er=P.parameters)==null?void 0:er.docs)==null?void 0:rr.source}}};var ar,sr,tr;D.parameters={...D.parameters,docs:{...(ar=D.parameters)==null?void 0:ar.docs,source:{originalSource:`{
  render: () => <VocabularyCard word="square" partOfSpeech="noun" ipa="/skweər/" definition="A flat shape with four equal sides and four corners." />
}`,...(tr=(sr=D.parameters)==null?void 0:sr.docs)==null?void 0:tr.source}}};var or,nr,ir;A.parameters={...A.parameters,docs:{...(or=A.parameters)==null?void 0:or.docs,source:{originalSource:`{
  render: () => <Row>{(['S', 'M', 'L', 'XL'] as const).map(s => <Avatar key={s} size={s} initials="OR" online={s === 'M'} />)}</Row>
}`,...(ir=(nr=A.parameters)==null?void 0:nr.docs)==null?void 0:ir.source}}};var lr,cr,dr;O.parameters={...O.parameters,docs:{...(lr=O.parameters)==null?void 0:lr.docs,source:{originalSource:`{
  render: () => <Row><div style={{
      width: 353
    }}><EmptyState title="Oh no!" body="We can't find that. Try another word!" actionLabel="Clear search" /></div><div style={{
      width: 353,
      background: 'var(--color-bg-brand)',
      padding: 16,
      borderRadius: 16
    }}><EmptyState tone="On Brand" title="Oops!" body="This page went on an adventure." actionLabel="Go home" /></div></Row>
}`,...(dr=(cr=O.parameters)==null?void 0:cr.docs)==null?void 0:dr.source}}};const Zr=["ButtonVariants","IconButtons","Inputs","Chips","AnswerOptions","Toggles","Tags","TabsStory","Progress","ListRows","TopBars","BottomNavStory","LessonCards","HueRotation","Dialogs","ChatBubbles","Drawing","LessonPickerStory","Search","Streak","Vocabulary","Avatars","EmptyStates"];export{h as AnswerOptions,A as Avatars,C as BottomNavStory,p as ButtonVariants,k as ChatBubbles,g as Chips,T as Dialogs,R as Drawing,O as EmptyStates,L as HueRotation,m as IconButtons,b as Inputs,v as LessonCards,B as LessonPickerStory,w as ListRows,f as Progress,I as Search,P as Streak,S as TabsStory,x as Tags,y as Toggles,j as TopBars,D as Vocabulary,Zr as __namedExportsOrder,Qr as default};
