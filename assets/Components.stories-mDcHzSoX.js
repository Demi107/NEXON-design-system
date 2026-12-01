import{j as e}from"./jsx-runtime-DiklIkkE.js";import{r as n}from"./index-DRjF_FHU.js";import{B as c}from"./Button-CSmPX5Lc.js";import{I as z}from"./IconButton-BxIk_uBH.js";import{I as N}from"./Input-9R-4NXtO.js";import{C as G}from"./Chip-DVOEkCMG.js";import{A as mr}from"./AnswerOption-C1UpJ9_B.js";import{T as _}from"./Toggle-BhSC4l_h.js";import{T as q}from"./Tag-M_SaBfcw.js";import{T as pr}from"./Tabs-CSuDgPo3.js";import{P as Y}from"./ProgressBar-DZJV4r1g.js";import{L as V}from"./ListRow-B48CD0Kr.js";import{T as $}from"./TopBar-C8OE237y.js";import{B as hr}from"./BottomNav-BOrnzO4E.js";import{H as gr,L as d}from"./LessonCard-CjlL2tPB.js";import{D as F}from"./Dialog-DWco9Y2a.js";import{C as H}from"./ChatBubble-BHPdVvx2.js";import{T as W,D as br,C as yr,a as M,b as U,P as xr}from"./Drawing-Dv9t0KFA.js";import{L as Sr}from"./LessonPicker-DMSxIXNE.js";import{S as fr}from"./SearchBar-tWhK8ZLH.js";import{D as u,S as wr}from"./Streak-VZIrI9Un.js";import{V as Cr}from"./VocabularyCard-CLRZu0Dh.js";import{A as jr}from"./Avatar-BKvu82dP.js";import{E as K}from"./EmptyState-fNy9eeWF.js";import"./Icon-SjaEyqMz.js";import"./cx-DlPFGSwc.js";const Xr={title:"Components/All variants",parameters:{layout:"padded",controls:{disable:!0}}},t=({children:r,wrap:a=!0})=>e.jsx("div",{style:{display:"flex",gap:12,flexWrap:a?"wrap":"nowrap",alignItems:"center"},children:r}),o=({children:r,w:a=353})=>e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:12,width:a},children:r}),m={render:()=>e.jsxs(o,{children:[e.jsx(c,{label:"Primary - action blue"}),e.jsx(c,{label:"Secondary",variant:"Secondary"}),e.jsx(c,{label:"Ghost",variant:"Ghost"}),e.jsx(c,{label:"Disabled",disabled:!0}),e.jsx("div",{style:{background:"var(--color-bg-brand)",padding:16,borderRadius:16},children:e.jsx(c,{label:"On Brand - only on blue",variant:"On Brand",fullWidth:!0})})]})},p={render:()=>e.jsxs(t,{children:[["Primary","On Brand","Secondary","Ghost"].map(r=>e.jsx(z,{icon:"arrow-left",label:r,variant:r},r)),e.jsx(z,{icon:"brush",label:"Create",variant:"Primary",size:"L"})]})},h={render:function(){const[a,s]=n.useState("");return e.jsxs(o,{children:[e.jsx(N,{label:"What is the little artist's name?",placeholder:"Your child's name",helper:"We only use it for your parents.",value:a,onChange:i=>s(i.target.value)}),e.jsx(N,{label:"Email",defaultValue:"orion@",error:"That email looks unfinished."}),e.jsx(N,{label:"Disabled",disabled:!0,placeholder:"Can't type here"})]})}},g={render:function(){const[a,s]=n.useState(["Happy"]),i=["Happy","Bored","Sleepy","Excited"];return e.jsxs(t,{children:[i.map(l=>e.jsx(G,{label:l,size:"M",selected:a.includes(l),onClick:()=>s(E=>E.includes(l)?E.filter(ur=>ur!==l):[...E,l])},l)),e.jsx(G,{label:"Adventure",leadingIcon:"sparkle"})]})}},b={render:()=>e.jsx(o,{children:["Default","Selected","Correct","Incorrect","Disabled"].map((r,a)=>e.jsx(mr,{answerKey:"ABCDE"[a],label:`${r} - 3 squares`,state:r},r))})},y={render:function(){const[a,s]=n.useState(!0);return e.jsxs(t,{children:[e.jsx(_,{checked:a,onChange:s,label:"Music"}),e.jsx(_,{checked:!1,disabled:!0,label:"Disabled"})]})}},x={render:()=>e.jsxs(t,{children:[["Neutral","Brand","Violet","Pink","Lime","Sky","Peach","Success","Warning","Error","Inverse"].map(r=>e.jsx(q,{tone:r,label:r},r)),e.jsx(q,{tone:"Warning",label:"120",leadingIcon:"star"})]})},S={name:"Tabs",render:function(){const[a,s]=n.useState(1);return e.jsx(o,{children:e.jsx(pr,{items:["Tutorial","Practice","Vocabulary"],selected:a,onChange:s})})}},f={render:()=>e.jsxs(o,{children:[e.jsx(Y,{value:40,label:"Practice"}),e.jsx(Y,{value:75,size:"S",label:"Lesson progress"})]})},w={render:function(){const[a,s]=n.useState(!0);return e.jsxs(o,{children:[e.jsx(V,{label:"Background music",leadingIcon:"volume",trailing:"Toggle",checked:a,onToggle:s}),e.jsx(V,{label:"Language",leadingIcon:"book"}),e.jsx(V,{label:"Log out",trailing:"None"})]})}},C={render:()=>e.jsxs(o,{w:393,children:[e.jsx($,{title:"Stage 1",onBack:()=>{}}),e.jsx($,{type:"Large title",title:"Hi Orion!"})]})},j={name:"Bottom Nav",render:function(){const[a,s]=n.useState("home");return e.jsx(hr,{active:a,onNavigate:s})}},L={render:()=>e.jsxs(t,{children:[e.jsx(d,{title:"Play with shapes",meta:"Lesson 1-10",progress:40,hue:"violet"}),e.jsx(d,{title:"Color logic",state:"Completed",hue:"pink"}),e.jsx(d,{title:"Animals",state:"Locked",hue:"lime"}),e.jsx("div",{style:{width:353},children:e.jsx(d,{title:"Night sky",layout:"Horizontal",hue:"sky",meta:"Lesson 4",progress:10})})]})},v={render:()=>e.jsx(t,{children:gr.map((r,a)=>e.jsx(d,{title:`Stage ${a+1}`,hue:r,stageLabel:r},r))})},T={render:()=>e.jsxs(t,{children:[e.jsx(F,{title:"Doing great!",body:"Banana gives you a perfect 10!",primaryLabel:"Next lesson"}),e.jsx(F,{type:"Confirm",title:"Leave the lesson?",body:"Your drawing will be saved.",primaryLabel:"Stay",secondaryLabel:"Leave"})]})},k={render:()=>e.jsxs(o,{children:[e.jsx(H,{sender:"Kid",message:"How do I draw a moon?"}),e.jsx(H,{sender:"AI thinking"}),e.jsx(H,{sender:"AI",message:"Let's start with a dark blue sky, then add a big yellow moon!"})]})},R={render:function(){const[a,s]=n.useState("red");return e.jsxs(o,{w:393,children:[e.jsxs(t,{children:[e.jsx(W,{icon:"brush",label:"Brush",selected:!0}),e.jsx(W,{icon:"eraser",label:"Eraser"}),e.jsx(W,{icon:"magic-eye",label:"Magic Lens",layout:"Icon only"})]}),e.jsx(t,{children:br.map(i=>e.jsx(yr,{paint:i,selected:i===a,onClick:()=>s(i)},i))}),e.jsxs(t,{children:[e.jsx(M,{time:"60:00"}),e.jsx(M,{time:"00:30",state:"Low time"}),e.jsx(M,{time:"00:00",state:"Time's up"})]}),e.jsx(U,{paint:a,onPaint:s}),e.jsx(U,{mode:"Collapsed"}),e.jsx(xr,{})]})}},B={name:"Lesson Picker",render:function(){const[a,s]=n.useState("2");return e.jsx(o,{children:e.jsx(Sr,{title:`Lesson ${a}`,subtitle:"The Traffic Light",currentId:a,onSelect:s,lessons:[{id:"1",title:"Lesson 1",subtitle:"The Fruit Garden"},{id:"2",title:"Lesson 2",subtitle:"The Traffic Light"},{id:"3",title:"Lesson 3",subtitle:"The Rocket",locked:!0}]})})}},P={render:function(){const[a,s]=n.useState("");return e.jsx(o,{children:e.jsx(fr,{value:a,onChange:s,onCancel:()=>s("")})})}},I={render:()=>e.jsxs(o,{children:[e.jsxs(t,{wrap:!1,children:[e.jsx(u,{weekday:"Sun",date:"7",state:"Done"}),e.jsx(u,{weekday:"Mon",date:"8",state:"Missed"}),e.jsx(u,{weekday:"Tue",date:"9",state:"Today"}),e.jsx(u,{weekday:"Wed",date:"10"})]}),e.jsx(wr,{title:"Today",value:"100%",progress:100,body:"You finished all lessons today!",timeLeft:"2h left",points:30})]})},D={render:()=>e.jsx(Cr,{word:"square",partOfSpeech:"noun",ipa:"/skweər/",definition:"A flat shape with four equal sides and four corners."})},A={render:()=>e.jsx(t,{children:["S","M","L","XL"].map(r=>e.jsx(jr,{size:r,initials:"OR",online:r==="M"},r))})},O={render:()=>e.jsxs(t,{children:[e.jsx("div",{style:{width:353},children:e.jsx(K,{title:"Oh no!",body:"We can't find that. Try another word!",actionLabel:"Clear search"})}),e.jsx("div",{style:{width:353,background:"var(--color-bg-brand)",padding:16,borderRadius:16},children:e.jsx(K,{tone:"On Brand",title:"Oops!",body:"This page went on an adventure.",actionLabel:"Go home"})})]})};var X,J,Q;m.parameters={...m.parameters,docs:{...(X=m.parameters)==null?void 0:X.docs,source:{originalSource:`{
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
}`,...(Q=(J=m.parameters)==null?void 0:J.docs)==null?void 0:Q.source}}};var Z,ee,re;p.parameters={...p.parameters,docs:{...(Z=p.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  render: () => <Row>{(['Primary', 'On Brand', 'Secondary', 'Ghost'] as const).map(v => <IconButton key={v} icon="arrow-left" label={v} variant={v} />)}<IconButton icon="brush" label="Create" variant="Primary" size="L" /></Row>
}`,...(re=(ee=p.parameters)==null?void 0:ee.docs)==null?void 0:re.source}}};var ae,se,te;h.parameters={...h.parameters,docs:{...(ae=h.parameters)==null?void 0:ae.docs,source:{originalSource:`{
  render: function R() {
    const [v, setV] = useState('');
    return <Col><Input label="What is the little artist's name?" placeholder="Your child's name" helper="We only use it for your parents." value={v} onChange={e => setV(e.target.value)} /><Input label="Email" defaultValue="orion@" error="That email looks unfinished." /><Input label="Disabled" disabled placeholder="Can't type here" /></Col>;
  }
}`,...(te=(se=h.parameters)==null?void 0:se.docs)==null?void 0:te.source}}};var oe,ne,ie;g.parameters={...g.parameters,docs:{...(oe=g.parameters)==null?void 0:oe.docs,source:{originalSource:`{
  render: function R() {
    const [sel, setSel] = useState(['Happy']);
    const items = ['Happy', 'Bored', 'Sleepy', 'Excited'];
    return <Row>{items.map(i => <Chip key={i} label={i} size="M" selected={sel.includes(i)} onClick={() => setSel(s => s.includes(i) ? s.filter(x => x !== i) : [...s, i])} />)}<Chip label="Adventure" leadingIcon="sparkle" /></Row>;
  }
}`,...(ie=(ne=g.parameters)==null?void 0:ne.docs)==null?void 0:ie.source}}};var le,ce,de;b.parameters={...b.parameters,docs:{...(le=b.parameters)==null?void 0:le.docs,source:{originalSource:"{\n  render: () => <Col>{(['Default', 'Selected', 'Correct', 'Incorrect', 'Disabled'] as const).map((s, i) => <AnswerOption key={s} answerKey={'ABCDE'[i]} label={`${s} - 3 squares`} state={s} />)}</Col>\n}",...(de=(ce=b.parameters)==null?void 0:ce.docs)==null?void 0:de.source}}};var ue,me,pe;y.parameters={...y.parameters,docs:{...(ue=y.parameters)==null?void 0:ue.docs,source:{originalSource:`{
  render: function R() {
    const [on, setOn] = useState(true);
    return <Row><Toggle checked={on} onChange={setOn} label="Music" /><Toggle checked={false} disabled label="Disabled" /></Row>;
  }
}`,...(pe=(me=y.parameters)==null?void 0:me.docs)==null?void 0:pe.source}}};var he,ge,be;x.parameters={...x.parameters,docs:{...(he=x.parameters)==null?void 0:he.docs,source:{originalSource:`{
  render: () => <Row>{(['Neutral', 'Brand', 'Violet', 'Pink', 'Lime', 'Sky', 'Peach', 'Success', 'Warning', 'Error', 'Inverse'] as const).map(t => <Tag key={t} tone={t} label={t} />)}<Tag tone="Warning" label="120" leadingIcon="star" /></Row>
}`,...(be=(ge=x.parameters)==null?void 0:ge.docs)==null?void 0:be.source}}};var ye,xe,Se;S.parameters={...S.parameters,docs:{...(ye=S.parameters)==null?void 0:ye.docs,source:{originalSource:`{
  name: 'Tabs',
  render: function R() {
    const [i, setI] = useState(1);
    return <Col><Tabs items={['Tutorial', 'Practice', 'Vocabulary']} selected={i} onChange={setI} /></Col>;
  }
}`,...(Se=(xe=S.parameters)==null?void 0:xe.docs)==null?void 0:Se.source}}};var fe,we,Ce;f.parameters={...f.parameters,docs:{...(fe=f.parameters)==null?void 0:fe.docs,source:{originalSource:`{
  render: () => <Col><ProgressBar value={40} label="Practice" /><ProgressBar value={75} size="S" label="Lesson progress" /></Col>
}`,...(Ce=(we=f.parameters)==null?void 0:we.docs)==null?void 0:Ce.source}}};var je,Le,ve;w.parameters={...w.parameters,docs:{...(je=w.parameters)==null?void 0:je.docs,source:{originalSource:`{
  render: function R() {
    const [on, setOn] = useState(true);
    return <Col><ListRow label="Background music" leadingIcon="volume" trailing="Toggle" checked={on} onToggle={setOn} /><ListRow label="Language" leadingIcon="book" /><ListRow label="Log out" trailing="None" /></Col>;
  }
}`,...(ve=(Le=w.parameters)==null?void 0:Le.docs)==null?void 0:ve.source}}};var Te,ke,Re;C.parameters={...C.parameters,docs:{...(Te=C.parameters)==null?void 0:Te.docs,source:{originalSource:`{
  render: () => <Col w={393}><TopBar title="Stage 1" onBack={() => {}} /><TopBar type="Large title" title="Hi Orion!" /></Col>
}`,...(Re=(ke=C.parameters)==null?void 0:ke.docs)==null?void 0:Re.source}}};var Be,Pe,Ie;j.parameters={...j.parameters,docs:{...(Be=j.parameters)==null?void 0:Be.docs,source:{originalSource:`{
  name: 'Bottom Nav',
  render: function R() {
    const [a, setA] = useState('home');
    return <BottomNav active={a} onNavigate={setA} />;
  }
}`,...(Ie=(Pe=j.parameters)==null?void 0:Pe.docs)==null?void 0:Ie.source}}};var De,Ae,Oe;L.parameters={...L.parameters,docs:{...(De=L.parameters)==null?void 0:De.docs,source:{originalSource:`{
  render: () => <Row>
      <LessonCard title="Play with shapes" meta="Lesson 1-10" progress={40} hue="violet" />
      <LessonCard title="Color logic" state="Completed" hue="pink" />
      <LessonCard title="Animals" state="Locked" hue="lime" />
      <div style={{
      width: 353
    }}><LessonCard title="Night sky" layout="Horizontal" hue="sky" meta="Lesson 4" progress={10} /></div>
    </Row>
}`,...(Oe=(Ae=L.parameters)==null?void 0:Ae.docs)==null?void 0:Oe.source}}};var Ee,Ne,Ve;v.parameters={...v.parameters,docs:{...(Ee=v.parameters)==null?void 0:Ee.docs,source:{originalSource:"{\n  render: () => <Row>{HUE_ROTATION.map((h, i) => <LessonCard key={h} title={`Stage ${i + 1}`} hue={h} stageLabel={h} />)}</Row>\n}",...(Ve=(Ne=v.parameters)==null?void 0:Ne.docs)==null?void 0:Ve.source}}};var He,We,Me;T.parameters={...T.parameters,docs:{...(He=T.parameters)==null?void 0:He.docs,source:{originalSource:`{
  render: () => <Row><Dialog title="Doing great!" body="Banana gives you a perfect 10!" primaryLabel="Next lesson" /><Dialog type="Confirm" title="Leave the lesson?" body="Your drawing will be saved." primaryLabel="Stay" secondaryLabel="Leave" /></Row>
}`,...(Me=(We=T.parameters)==null?void 0:We.docs)==null?void 0:Me.source}}};var ze,Ge,_e;k.parameters={...k.parameters,docs:{...(ze=k.parameters)==null?void 0:ze.docs,source:{originalSource:`{
  render: () => <Col><ChatBubble sender="Kid" message="How do I draw a moon?" /><ChatBubble sender="AI thinking" /><ChatBubble sender="AI" message="Let's start with a dark blue sky, then add a big yellow moon!" /></Col>
}`,...(_e=(Ge=k.parameters)==null?void 0:Ge.docs)==null?void 0:_e.source}}};var qe,Ye,$e;R.parameters={...R.parameters,docs:{...(qe=R.parameters)==null?void 0:qe.docs,source:{originalSource:`{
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
}`,...(Qe=(Je=P.parameters)==null?void 0:Je.docs)==null?void 0:Qe.source}}};var Ze,er,rr;I.parameters={...I.parameters,docs:{...(Ze=I.parameters)==null?void 0:Ze.docs,source:{originalSource:`{
  render: () => <Col><Row wrap={false}><DayPill weekday="Sun" date="7" state="Done" /><DayPill weekday="Mon" date="8" state="Missed" /><DayPill weekday="Tue" date="9" state="Today" /><DayPill weekday="Wed" date="10" /></Row><StreakCard title="Today" value="100%" progress={100} body="You finished all lessons today!" timeLeft="2h left" points={30} /></Col>
}`,...(rr=(er=I.parameters)==null?void 0:er.docs)==null?void 0:rr.source}}};var ar,sr,tr;D.parameters={...D.parameters,docs:{...(ar=D.parameters)==null?void 0:ar.docs,source:{originalSource:`{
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
}`,...(dr=(cr=O.parameters)==null?void 0:cr.docs)==null?void 0:dr.source}}};const Jr=["ButtonVariants","IconButtons","Inputs","Chips","AnswerOptions","Toggles","Tags","TabsStory","Progress","ListRows","TopBars","BottomNavStory","LessonCards","HueRotation","Dialogs","ChatBubbles","Drawing","LessonPickerStory","Search","Streak","Vocabulary","Avatars","EmptyStates"];export{b as AnswerOptions,A as Avatars,j as BottomNavStory,m as ButtonVariants,k as ChatBubbles,g as Chips,T as Dialogs,R as Drawing,O as EmptyStates,v as HueRotation,p as IconButtons,h as Inputs,L as LessonCards,B as LessonPickerStory,w as ListRows,f as Progress,P as Search,I as Streak,S as TabsStory,x as Tags,y as Toggles,C as TopBars,D as Vocabulary,Jr as __namedExportsOrder,Xr as default};
