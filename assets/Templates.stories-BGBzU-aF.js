import{j as e}from"./jsx-runtime-DiklIkkE.js";import{r as f}from"./index-DRjF_FHU.js";import{C as ye,F as xe,L,a as Se,O as me,Q as ve,S as we,b as fe,c as ge,T as Le}from"./Templates-CAY8W2L4.js";import{Q as be,S as w,a as Te}from"./Patterns-DCMhvjl3.js";import{C as v,d as he,c as je,P as ke,V as Ce,a as s,e as o,S as Oe}from"./LessonPicker-2WHsFzNR.js";import{T as Be,L as Re}from"./Input-D8iHiPeO.js";import"./Button-CeXQaj2d.js";import"./Icon-SjaEyqMz.js";const Ge={title:"Templates",parameters:{layout:"centered",docs:{description:{component:"Every template's slots are ReactNode props named exactly like the Figma SLOT properties."}}},decorators:[a=>e.jsx("div",{style:{width:393,border:"1px solid var(--color-border-default)",borderRadius:32,overflow:"hidden","--dd-safe-top":"54px","--dd-safe-bottom":"20px"},children:e.jsx(a,{})})]},T=({h:a=240,label:r="Illustration"})=>e.jsx("div",{role:"img","aria-label":r,style:{height:a,width:"100%",borderRadius:"var(--radius-xl)",background:"var(--color-accent-cream-bg)",display:"grid",placeItems:"center",color:"var(--color-text-tertiary)",font:"600 14px Manrope"},children:r}),i={render:function(){const[r,t]=f.useState("home");return e.jsx(Le,{title:"Hi Orion!",activeNav:r,onNavigate:t,sections:e.jsxs(e.Fragment,{children:[e.jsxs("section",{style:{display:"flex",flexDirection:"column",gap:12},children:[e.jsx(w,{title:"How are you today?"}),e.jsxs("div",{style:{display:"flex",gap:8,flexWrap:"wrap"},children:[e.jsx(s,{size:"M",label:"Happy",selected:!0}),e.jsx(s,{size:"M",label:"Bored"}),e.jsx(s,{size:"M",label:"Sleepy"})]})]}),e.jsx(Oe,{title:"Today",value:"60%",progress:60,body:"2 lessons left - you can do it!",timeLeft:"3h left",points:20}),e.jsx(Te,{title:"Keep drawing",actionLabel:"See all",cards:[{title:"Play with shapes",progress:40},{title:"Color logic",state:"Completed"}]})]})})}},n={render:()=>e.jsx(fe,{title:"Stage 1",stageName:"Shapes",hue:"violet",done:3,total:10,onBack:()=>{},lessons:e.jsx("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12},children:["Circle","Square","Triangle","Star"].map((a,r)=>e.jsx(Re,{title:a,hue:"violet",state:r<3?"Completed":"In progress",meta:`Lesson ${r+1}`},a))})})},l={name:"Lesson - Practice (drawing)",render:function(){const[r,t]=f.useState(1);return e.jsx(L,{title:"Stage 1",onBack:()=>{},progress:25,lessonTitle:"Lesson 2",lessonSubtitle:"The Traffic Light",selectedTab:r,onTab:t,instruction:e.jsxs("p",{className:"dd-text-body-lg",style:{margin:0},children:["Draw a traffic light with ",e.jsx("b",{style:{color:"var(--color-text-brand)"},children:"three round lamps"}),"."]}),activity:e.jsxs(e.Fragment,{children:[e.jsx(ke,{timer:{time:"05:00"},height:360}),e.jsx(he,{})]}),cta:{primaryLabel:"Submit"}})}},c={name:"Lesson - Practice (choose)",render:()=>e.jsx(L,{title:"Stage 2",progress:60,lessonTitle:"Lesson 5",lessonSubtitle:"Colors",tabs:["Practice","Vocabulary"],selectedTab:0,instruction:e.jsx("p",{className:"dd-text-body-lg",style:{margin:0},children:"Tap the warm color."}),activity:e.jsxs(e.Fragment,{children:[e.jsx(je,{time:"00:45"}),e.jsx(be,{layout:"Grid",question:"Which one is warm?",options:[{label:"Red",correct:!0},{label:"Blue"},{label:"Green"},{label:"Purple"}],selected:null})]}),cta:{primaryLabel:"Check",primaryDisabled:!0}})},d={name:"Lesson - Vocabulary + overlay",render:()=>e.jsx(L,{title:"Stage 1",progress:80,lessonTitle:"Lesson 1",lessonSubtitle:"The Fruit Garden",selectedTab:2,instruction:e.jsx("p",{className:"dd-text-body-lg",style:{margin:0},children:"Tap a word to hear it."}),activity:e.jsxs(e.Fragment,{children:[e.jsx(Be,{tone:"Violet",label:"6 words"}),e.jsx("div",{style:{display:"flex",gap:8,flexWrap:"wrap"},children:["square","circle","apple","leaf","round","green"].map(a=>e.jsx(s,{size:"M",label:a,selected:a==="square"},a))})]}),cta:{primaryLabel:"Next"},overlay:e.jsx("div",{style:{position:"absolute",left:20,right:20,bottom:120},children:e.jsx(Ce,{word:"square",partOfSpeech:"noun",ipa:"/skweər/",definition:"A flat shape with four equal sides and four corners."})})})},p={render:()=>e.jsx(Se,{title:"Completed works",heading:"Great job, Orion!",time:"04:12",points:30,artwork:e.jsx(T,{h:300,label:"Kid's drawing"}),feedback:e.jsx(v,{sender:"AI",message:"I love the bright red lamp! Next time try making the circles the same size."})})},u={render:()=>e.jsx(ve,{title:"Magic Eye test",progress:50,progressLabel:"Question 2 of 4",question:e.jsx(be,{question:"Which plane is red?",artwork:e.jsx(T,{h:180,label:"Two planes"}),options:[{label:"The big one"},{label:"The small one"}],selected:0}),cta:{primaryLabel:"Check"}})},m={name:"Onboarding Step - Brand",render:()=>e.jsx(me,{tone:"Brand",progress:33,title:`Hi! I am
Banana`,body:"I will draw with you every day.",illustration:e.jsx(T,{h:280,label:"Mascot"}),cta:{primaryLabel:"Let's go!"},onSkip:()=>{}})},g={name:"Onboarding Step - Light",render:()=>e.jsx(me,{tone:"Light",progress:66,title:"What do you love?",body:"Pick 3 things.",illustration:e.jsx("div",{style:{display:"flex",gap:8,flexWrap:"wrap",justifyContent:"center"},children:["Animals","Space","Cars","Princess","Robots","Food"].map((a,r)=>e.jsx(s,{label:a,selected:r<2},a))}),cta:{primaryLabel:"Next",primaryDisabled:!1}})},b={render:function(){const[r,t]=f.useState(!1);return e.jsx(xe,{canvas:e.jsx("div",{style:{width:"100%",height:"100%",backgroundImage:"radial-gradient(var(--color-border-strong) 1.5px, transparent 1.5px)",backgroundSize:"24px 24px"}}),timer:{time:"12:30"},dockOpen:r,dock:e.jsx(he,{}),onExpandDock:()=>t(!0)})}},h={render:()=>e.jsx(ye,{onBack:()=>{},messages:e.jsxs(e.Fragment,{children:[e.jsx(v,{sender:"Kid",message:"How do I draw a moon?"}),e.jsx(v,{sender:"AI",message:"Start with a big yellow circle!"}),e.jsx(v,{sender:"AI thinking"})]})})},y={render:()=>e.jsx(we,{onBack:()=>{},profile:{name:"Orion",level:"Level 3",initials:"OR"},groups:e.jsxs(e.Fragment,{children:[e.jsx(w,{title:"Sound"}),e.jsx(o,{label:"Background music",leadingIcon:"volume",trailing:"Toggle",checked:!0}),e.jsx(o,{label:"Language",leadingIcon:"book"}),e.jsx(w,{title:"Account"}),e.jsx(o,{label:"Parent settings",leadingIcon:"lock"}),e.jsx(o,{label:"Log out",trailing:"None"})]})})},x={name:"Status - Empty",render:()=>e.jsx(ge,{topBarTitle:"Gallery",onBack:()=>{},title:"No drawings yet",body:"Finish a lesson and your art shows up here.",actionLabel:"Start drawing"})},S={name:"Status - Error",render:()=>e.jsx(ge,{tone:"On Brand",title:"Oops!",body:"This page went on an adventure.",actionLabel:"Go home"})};var j,k,C;i.parameters={...i.parameters,docs:{...(j=i.parameters)==null?void 0:j.docs,source:{originalSource:`{
  render: function R() {
    const [nav, setNav] = useState('home');
    return <T.TabRoot title="Hi Orion!" activeNav={nav} onNavigate={setNav} sections={<>
        <section style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 12
      }}><SectionHeader title="How are you today?" /><div style={{
          display: 'flex',
          gap: 8,
          flexWrap: 'wrap'
        }}><Chip size="M" label="Happy" selected /><Chip size="M" label="Bored" /><Chip size="M" label="Sleepy" /></div></section>
        <StreakCard title="Today" value="60%" progress={60} body="2 lessons left - you can do it!" timeLeft="3h left" points={20} />
        <CardGrid title="Keep drawing" actionLabel="See all" cards={[{
        title: 'Play with shapes',
        progress: 40
      }, {
        title: 'Color logic',
        state: 'Completed'
      }]} />
      </>} />;
  }
}`,...(C=(k=i.parameters)==null?void 0:k.docs)==null?void 0:C.source}}};var O,B,R;n.parameters={...n.parameters,docs:{...(O=n.parameters)==null?void 0:O.docs,source:{originalSource:`{
  render: () => <T.StageOverview title="Stage 1" stageName="Shapes" hue="violet" done={3} total={10} onBack={() => {}} lessons={<div style={{
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 12
  }}>{['Circle', 'Square', 'Triangle', 'Star'].map((t, i) => <LessonCard key={t} title={t} hue="violet" state={i < 3 ? 'Completed' : 'In progress'} meta={\`Lesson \${i + 1}\`} />)}</div>} />
}`,...(R=(B=n.parameters)==null?void 0:B.docs)==null?void 0:R.source}}};var I,N,P;l.parameters={...l.parameters,docs:{...(I=l.parameters)==null?void 0:I.docs,source:{originalSource:`{
  name: 'Lesson - Practice (drawing)',
  render: function R() {
    const [tab, setTab] = useState(1);
    return <T.Lesson title="Stage 1" onBack={() => {}} progress={25} lessonTitle="Lesson 2" lessonSubtitle="The Traffic Light" selectedTab={tab} onTab={setTab} instruction={<p className="dd-text-body-lg" style={{
      margin: 0
    }}>Draw a traffic light with <b style={{
        color: 'var(--color-text-brand)'
      }}>three round lamps</b>.</p>} activity={<><PracticeCanvas timer={{
        time: '05:00'
      }} height={360} /><ToolDock /></>} cta={{
      primaryLabel: 'Submit'
    }} />;
  }
}`,...(P=(N=l.parameters)==null?void 0:N.docs)==null?void 0:P.source}}};var F,D,q;c.parameters={...c.parameters,docs:{...(F=c.parameters)==null?void 0:F.docs,source:{originalSource:`{
  name: 'Lesson - Practice (choose)',
  render: () => <T.Lesson title="Stage 2" progress={60} lessonTitle="Lesson 5" lessonSubtitle="Colors" tabs={['Practice', 'Vocabulary']} selectedTab={0} instruction={<p className="dd-text-body-lg" style={{
    margin: 0
  }}>Tap the warm color.</p>} activity={<><Timer time="00:45" /><QuestionBlock layout="Grid" question="Which one is warm?" options={[{
      label: 'Red',
      correct: true
    }, {
      label: 'Blue'
    }, {
      label: 'Green'
    }, {
      label: 'Purple'
    }]} selected={null} /></>} cta={{
    primaryLabel: 'Check',
    primaryDisabled: true
  }} />
}`,...(q=(D=c.parameters)==null?void 0:D.docs)==null?void 0:q.source}}};var z,E,G;d.parameters={...d.parameters,docs:{...(z=d.parameters)==null?void 0:z.docs,source:{originalSource:`{
  name: 'Lesson - Vocabulary + overlay',
  render: () => <T.Lesson title="Stage 1" progress={80} lessonTitle="Lesson 1" lessonSubtitle="The Fruit Garden" selectedTab={2} instruction={<p className="dd-text-body-lg" style={{
    margin: 0
  }}>Tap a word to hear it.</p>} activity={<><Tag tone="Violet" label="6 words" /><div style={{
      display: 'flex',
      gap: 8,
      flexWrap: 'wrap'
    }}>{['square', 'circle', 'apple', 'leaf', 'round', 'green'].map(w => <Chip key={w} size="M" label={w} selected={w === 'square'} />)}</div></>} cta={{
    primaryLabel: 'Next'
  }} overlay={<div style={{
    position: 'absolute',
    left: 20,
    right: 20,
    bottom: 120
  }}><VocabularyCard word="square" partOfSpeech="noun" ipa="/skweər/" definition="A flat shape with four equal sides and four corners." /></div>} />
}`,...(G=(E=d.parameters)==null?void 0:E.docs)==null?void 0:G.source}}};var H,M,A;p.parameters={...p.parameters,docs:{...(H=p.parameters)==null?void 0:H.docs,source:{originalSource:`{
  render: () => <T.LessonResult title="Completed works" heading="Great job, Orion!" time="04:12" points={30} artwork={<Plate h={300} label="Kid's drawing" />} feedback={<ChatBubble sender="AI" message="I love the bright red lamp! Next time try making the circles the same size." />} />
}`,...(A=(M=p.parameters)==null?void 0:M.docs)==null?void 0:A.source}}};var W,Q,V;u.parameters={...u.parameters,docs:{...(W=u.parameters)==null?void 0:W.docs,source:{originalSource:`{
  render: () => <T.Quiz title="Magic Eye test" progress={50} progressLabel="Question 2 of 4" question={<QuestionBlock question="Which plane is red?" artwork={<Plate h={180} label="Two planes" />} options={[{
    label: 'The big one'
  }, {
    label: 'The small one'
  }]} selected={0} />} cta={{
    primaryLabel: 'Check'
  }} />
}`,...(V=(Q=u.parameters)==null?void 0:Q.docs)==null?void 0:V.source}}};var $,K,_;m.parameters={...m.parameters,docs:{...($=m.parameters)==null?void 0:$.docs,source:{originalSource:`{
  name: 'Onboarding Step - Brand',
  render: () => <T.OnboardingStep tone="Brand" progress={33} title={'Hi! I am\\nBanana'} body="I will draw with you every day." illustration={<Plate h={280} label="Mascot" />} cta={{
    primaryLabel: "Let's go!"
  }} onSkip={() => {}} />
}`,...(_=(K=m.parameters)==null?void 0:K.docs)==null?void 0:_.source}}};var J,U,X;g.parameters={...g.parameters,docs:{...(J=g.parameters)==null?void 0:J.docs,source:{originalSource:`{
  name: 'Onboarding Step - Light',
  render: () => <T.OnboardingStep tone="Light" progress={66} title="What do you love?" body="Pick 3 things." illustration={<div style={{
    display: 'flex',
    gap: 8,
    flexWrap: 'wrap',
    justifyContent: 'center'
  }}>{['Animals', 'Space', 'Cars', 'Princess', 'Robots', 'Food'].map((t, i) => <Chip key={t} label={t} selected={i < 2} />)}</div>} cta={{
    primaryLabel: 'Next',
    primaryDisabled: false
  }} />
}`,...(X=(U=g.parameters)==null?void 0:U.docs)==null?void 0:X.source}}};var Y,Z,ee;b.parameters={...b.parameters,docs:{...(Y=b.parameters)==null?void 0:Y.docs,source:{originalSource:`{
  render: function R() {
    const [open, setOpen] = useState(false);
    return <T.FullscreenDrawing canvas={<div style={{
      width: '100%',
      height: '100%',
      backgroundImage: 'radial-gradient(var(--color-border-strong) 1.5px, transparent 1.5px)',
      backgroundSize: '24px 24px'
    }} />} timer={{
      time: '12:30'
    }} dockOpen={open} dock={<ToolDock />} onExpandDock={() => setOpen(true)} />;
  }
}`,...(ee=(Z=b.parameters)==null?void 0:Z.docs)==null?void 0:ee.source}}};var ae,re,te;h.parameters={...h.parameters,docs:{...(ae=h.parameters)==null?void 0:ae.docs,source:{originalSource:`{
  render: () => <T.Chat onBack={() => {}} messages={<><ChatBubble sender="Kid" message="How do I draw a moon?" /><ChatBubble sender="AI" message="Start with a big yellow circle!" /><ChatBubble sender="AI thinking" /></>} />
}`,...(te=(re=h.parameters)==null?void 0:re.docs)==null?void 0:te.source}}};var se,oe,ie;y.parameters={...y.parameters,docs:{...(se=y.parameters)==null?void 0:se.docs,source:{originalSource:`{
  render: () => <T.Settings onBack={() => {}} profile={{
    name: 'Orion',
    level: 'Level 3',
    initials: 'OR'
  }} groups={<><SectionHeader title="Sound" /><ListRow label="Background music" leadingIcon="volume" trailing="Toggle" checked /><ListRow label="Language" leadingIcon="book" /><SectionHeader title="Account" /><ListRow label="Parent settings" leadingIcon="lock" /><ListRow label="Log out" trailing="None" /></>} />
}`,...(ie=(oe=y.parameters)==null?void 0:oe.docs)==null?void 0:ie.source}}};var ne,le,ce;x.parameters={...x.parameters,docs:{...(ne=x.parameters)==null?void 0:ne.docs,source:{originalSource:`{
  name: 'Status - Empty',
  render: () => <T.Status topBarTitle="Gallery" onBack={() => {}} title="No drawings yet" body="Finish a lesson and your art shows up here." actionLabel="Start drawing" />
}`,...(ce=(le=x.parameters)==null?void 0:le.docs)==null?void 0:ce.source}}};var de,pe,ue;S.parameters={...S.parameters,docs:{...(de=S.parameters)==null?void 0:de.docs,source:{originalSource:`{
  name: 'Status - Error',
  render: () => <T.Status tone="On Brand" title="Oops!" body="This page went on an adventure." actionLabel="Go home" />
}`,...(ue=(pe=S.parameters)==null?void 0:pe.docs)==null?void 0:ue.source}}};const He=["TabRoot","StageOverview","LessonPractice","LessonChoose","LessonVocabularyOverlay","LessonResult","Quiz","OnboardingBrand","OnboardingLight","FullscreenDrawing","Chat","Settings","StatusEmpty","StatusError"];export{h as Chat,b as FullscreenDrawing,c as LessonChoose,l as LessonPractice,p as LessonResult,d as LessonVocabularyOverlay,m as OnboardingBrand,g as OnboardingLight,u as Quiz,y as Settings,n as StageOverview,x as StatusEmpty,S as StatusError,i as TabRoot,He as __namedExportsOrder,Ge as default};
