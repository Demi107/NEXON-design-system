import{j as e}from"./jsx-runtime-BYYWji4R.js";import{r as y}from"./index-ClcD9ViR.js";import{A as K,C as p,a as W,b as _,M as z,Q as D,S as I}from"./Patterns-C_yZqkbW.js";import"./_commonjsHelpers-Cpj98o6Y.js";import"./Button-O6siQ7dE.js";import"./Icon-BDBSMS6i.js";import"./cx-DlPFGSwc.js";import"./Spinner-DsWDktfh.js";import"./AnswerOption-BhV-D1KV.js";import"./LessonCard-9aHjDNvn.js";import"./Tag-DPLuDwFH.js";import"./ProgressBar-B52y4u9K.js";import"./Input-BbQ8R7J8.js";import"./IconButton-CbHmIzjI.js";import"./Dialog-DI502p2h.js";const de={title:"Patterns/All patterns",parameters:{layout:"padded",controls:{disable:!0}}},r=({children:u,h:a})=>e.jsx("div",{style:{width:393,minHeight:a,position:"relative",background:"var(--color-bg-canvas)",border:"1px solid var(--color-border-default)",borderRadius:24,overflow:"hidden"},children:u}),s={name:"CTA Zone",render:()=>e.jsxs("div",{style:{display:"grid",gap:16},children:[e.jsx(r,{children:e.jsx(p,{primaryLabel:"Next"})}),e.jsx(r,{children:e.jsx(p,{primaryLabel:"Submit",secondaryLabel:"Back"})}),e.jsx("div",{style:{width:393,background:"var(--color-bg-brand)",borderRadius:24},children:e.jsx(p,{tone:"On Brand",primaryLabel:"Let's go!"})})]})},o={name:"Section Header",render:()=>e.jsx(r,{children:e.jsx("div",{style:{padding:20},children:e.jsx(I,{title:"Keep drawing",actionLabel:"See all"})})})},n={name:"Question Block",render:function(){const[a,t]=y.useState(null),[b,h]=y.useState(!1);return e.jsxs(r,{children:[e.jsx("div",{style:{padding:20},children:e.jsx(D,{question:"Which plane is red?",options:[{label:"The big one",correct:!0},{label:"The small one"},{label:"Both of them"}],selected:a,onSelect:E=>{t(E),h(!1)},revealed:b})}),e.jsx(p,{primaryLabel:b?"Next":"Check",primaryDisabled:a===null,onPrimary:()=>h(!0)})]})}},i={render:()=>e.jsx(r,{children:e.jsx("div",{style:{padding:20},children:e.jsx(D,{layout:"Grid",question:"How many squares?",options:[{label:"2"},{label:"3",correct:!0},{label:"4"},{label:"5"}],selected:1})})})},l={name:"Card Grid",render:()=>e.jsx(r,{children:e.jsx("div",{style:{padding:20},children:e.jsx(W,{title:"Lessons",actionLabel:"See all",cards:[{title:"Play with shapes",progress:40},{title:"Color logic",state:"Completed"},{title:"Animals",state:"Locked"},{title:"Night sky"}]})})})},d={name:"Auth Form",render:()=>e.jsx(r,{children:e.jsx("div",{style:{padding:20},children:e.jsx(K,{})})})},c={name:"Chat Composer",render:()=>e.jsx(r,{children:e.jsx(_,{})})},m={name:"Modal Overlay",render:function(){const[a,t]=y.useState(!0);return e.jsxs(r,{h:600,children:[e.jsx("div",{style:{padding:20},children:e.jsx("button",{onClick:()=>t(!0),children:"Open"})}),e.jsx(z,{open:a,onDismiss:()=>t(!1),title:"Doing great!",body:"Banana gives you a perfect 10!",primaryLabel:"Next lesson",onPrimary:()=>t(!1)})]})}};var v,g,S;s.parameters={...s.parameters,docs:{...(v=s.parameters)==null?void 0:v.docs,source:{originalSource:`{
  name: 'CTA Zone',
  render: () => <div style={{
    display: 'grid',
    gap: 16
  }}><Frame><CTAZone primaryLabel="Next" /></Frame><Frame><CTAZone primaryLabel="Submit" secondaryLabel="Back" /></Frame><div style={{
      width: 393,
      background: 'var(--color-bg-brand)',
      borderRadius: 24
    }}><CTAZone tone="On Brand" primaryLabel="Let's go!" /></div></div>
}`,...(S=(g=s.parameters)==null?void 0:g.docs)==null?void 0:S.source}}};var x,C,j;o.parameters={...o.parameters,docs:{...(x=o.parameters)==null?void 0:x.docs,source:{originalSource:`{
  name: 'Section Header',
  render: () => <Frame><div style={{
      padding: 20
    }}><SectionHeader title="Keep drawing" actionLabel="See all" /></div></Frame>
}`,...(j=(C=o.parameters)==null?void 0:C.docs)==null?void 0:j.source}}};var F,f,L;n.parameters={...n.parameters,docs:{...(F=n.parameters)==null?void 0:F.docs,source:{originalSource:`{
  name: 'Question Block',
  render: function R() {
    const [sel, setSel] = useState<number | null>(null);
    const [rev, setRev] = useState(false);
    return <Frame>
        <div style={{
        padding: 20
      }}>
          <QuestionBlock question="Which plane is red?" options={[{
          label: 'The big one',
          correct: true
        }, {
          label: 'The small one'
        }, {
          label: 'Both of them'
        }]} selected={sel} onSelect={i => {
          setSel(i);
          setRev(false);
        }} revealed={rev} />
        </div>
        <CTAZone primaryLabel={rev ? 'Next' : 'Check'} primaryDisabled={sel === null} onPrimary={() => setRev(true)} />
      </Frame>;
  }
}`,...(L=(f=n.parameters)==null?void 0:f.docs)==null?void 0:L.source}}};var k,A,O;i.parameters={...i.parameters,docs:{...(k=i.parameters)==null?void 0:k.docs,source:{originalSource:`{
  render: () => <Frame><div style={{
      padding: 20
    }}><QuestionBlock layout="Grid" question="How many squares?" options={[{
        label: '2'
      }, {
        label: '3',
        correct: true
      }, {
        label: '4'
      }, {
        label: '5'
      }]} selected={1} /></div></Frame>
}`,...(O=(A=i.parameters)==null?void 0:A.docs)==null?void 0:O.source}}};var B,T,R;l.parameters={...l.parameters,docs:{...(B=l.parameters)==null?void 0:B.docs,source:{originalSource:`{
  name: 'Card Grid',
  render: () => <Frame><div style={{
      padding: 20
    }}><CardGrid title="Lessons" actionLabel="See all" cards={[{
        title: 'Play with shapes',
        progress: 40
      }, {
        title: 'Color logic',
        state: 'Completed'
      }, {
        title: 'Animals',
        state: 'Locked'
      }, {
        title: 'Night sky'
      }]} /></div></Frame>
}`,...(R=(T=l.parameters)==null?void 0:T.docs)==null?void 0:R.source}}};var w,G,Q;d.parameters={...d.parameters,docs:{...(w=d.parameters)==null?void 0:w.docs,source:{originalSource:`{
  name: 'Auth Form',
  render: () => <Frame><div style={{
      padding: 20
    }}><AuthForm /></div></Frame>
}`,...(Q=(G=d.parameters)==null?void 0:G.docs)==null?void 0:Q.source}}};var H,Z,N;c.parameters={...c.parameters,docs:{...(H=c.parameters)==null?void 0:H.docs,source:{originalSource:`{
  name: 'Chat Composer',
  render: () => <Frame><ChatComposer /></Frame>
}`,...(N=(Z=c.parameters)==null?void 0:Z.docs)==null?void 0:N.source}}};var M,P,q;m.parameters={...m.parameters,docs:{...(M=m.parameters)==null?void 0:M.docs,source:{originalSource:`{
  name: 'Modal Overlay',
  render: function R() {
    const [open, setOpen] = useState(true);
    return <Frame h={600}><div style={{
        padding: 20
      }}><button onClick={() => setOpen(true)}>Open</button></div><ModalOverlay open={open} onDismiss={() => setOpen(false)} title="Doing great!" body="Banana gives you a perfect 10!" primaryLabel="Next lesson" onPrimary={() => setOpen(false)} /></Frame>;
  }
}`,...(q=(P=m.parameters)==null?void 0:P.docs)==null?void 0:q.source}}};const ce=["CTAZoneStory","SectionHeaderStory","QuestionBlockStory","QuestionGrid","CardGridStory","AuthFormStory","ChatComposerStory","ModalOverlayStory"];export{d as AuthFormStory,s as CTAZoneStory,l as CardGridStory,c as ChatComposerStory,m as ModalOverlayStory,n as QuestionBlockStory,i as QuestionGrid,o as SectionHeaderStory,ce as __namedExportsOrder,de as default};
