import{j as e}from"./jsx-runtime-BYYWji4R.js";import{r as be}from"./index-ClcD9ViR.js";import{fn as t}from"./dist-DeN4tkzB.js";import{C as Se,F as Te,L as k,a as Le,O as ye,Q as we,S as ke,b as je,c as he,T as Ce}from"./Templates-BJW9CN2T.js";import{Q as xe,S as w,a as Oe}from"./Patterns-Ba0X10Ih.js";import{C as i}from"./Chip--sud6kDe.js";import{S as Be}from"./Streak-9X7ZE4We.js";import{L as Ne}from"./LessonCard-DuTE3sDi.js";import{C as L}from"./ChatBubble-CiOMF5Fo.js";import{L as l}from"./ListRow-IbuKHiE6.js";import{b as fe,a as Re,P as Pe}from"./Drawing-DOArz9O5.js";import{T as Ie}from"./Tag-DPLuDwFH.js";import{V as Ae}from"./VocabularyCard-CX28yGBK.js";import"./_commonjsHelpers-Cpj98o6Y.js";import"./TopBar-BV6cDcTu.js";import"./IconButton-DXSzXeT2.js";import"./Icon-BDBSMS6i.js";import"./cx-DlPFGSwc.js";import"./Spinner-n1H87xBw.js";import"./BottomNav-DUw8D7p7.js";import"./ProgressBar-Cnskm0Sp.js";import"./Tabs-CRXtEIc5.js";import"./LessonPicker-BjmcHUzg.js";import"./Button-Dh29T7SB.js";import"./Avatar-CxgtfBPe.js";import"./EmptyState-Ckfz1Gjl.js";import"./AnswerOption-BhV-D1KV.js";import"./Input-BbQ8R7J8.js";import"./Dialog-BuVjvaxA.js";import"./Toggle-xFPcCNGn.js";const ga={title:"Templates",parameters:{layout:"centered",docs:{description:{component:"Every template's slots are ReactNode props named exactly like the Figma SLOT properties."}}},decorators:[(a,r)=>e.jsx("div",{"data-device-frame":!0,style:{width:Number(r.globals.device??393),border:"1px solid var(--color-border-default)",borderRadius:32,overflow:"hidden","--dd-safe-top":"54px","--dd-safe-bottom":"20px"},children:e.jsx(a,{})})]},Me={control:"select",options:["violet","pink","lime","sky","peach","cream"]},j=({h:a=240,label:r="Illustration"})=>e.jsx("div",{role:"img","aria-label":r,style:{height:a,width:"100%",borderRadius:"var(--radius-xl)",background:"var(--color-accent-cream-bg)",display:"grid",placeItems:"center",color:"var(--color-text-secondary)",font:"600 14px Manrope"},children:r}),c={args:{title:"Hi Orion!",activeNav:"home",onCreate:t()},argTypes:{activeNav:{control:"inline-radio",options:["home","lessons","gallery","me"]}},render:function(r){const[s,o]=be.useState(r.activeNav);return e.jsx(Ce,{...r,activeNav:s,onNavigate:o,sections:e.jsxs(e.Fragment,{children:[e.jsxs("section",{style:{display:"flex",flexDirection:"column",gap:12},children:[e.jsx(w,{title:"How are you today?"}),e.jsxs("div",{style:{display:"flex",gap:8,flexWrap:"wrap"},children:[e.jsx(i,{size:"M",label:"Happy",selected:!0}),e.jsx(i,{size:"M",label:"Bored"}),e.jsx(i,{size:"M",label:"Sleepy"})]})]}),e.jsx(Be,{title:"Today",value:"60%",progress:60,body:"2 lessons left - you can do it!",timeLeft:"3h left",points:20}),e.jsx(Oe,{title:"Keep drawing",actionLabel:"See all",cards:[{title:"Play with shapes",progress:40},{title:"Color logic",state:"Completed"}]})]})})}},d={args:{title:"Stage 1",stageName:"Shapes",hue:"violet",done:3,total:10,onBack:t()},argTypes:{hue:Me,done:{control:{type:"range",min:0,max:10}}},render:a=>e.jsx(je,{...a,lessons:e.jsx("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12},children:["Circle","Square","Triangle","Star"].map((r,s)=>e.jsx(Ne,{title:r,hue:a.hue,state:s<3?"Completed":"In progress",meta:`Lesson ${s+1}`},r))})})},n={progress:{control:{type:"range",min:0,max:100,step:5}},selectedTab:{control:{type:"range",min:0,max:2}}},p={name:"Lesson - Practice (drawing)",args:{title:"Stage 1",progress:25,lessonTitle:"Lesson 2",lessonSubtitle:"The Traffic Light",selectedTab:1,ctaLabel:"Submit",onBack:t()},argTypes:n,render:function({ctaLabel:r,...s}){const[o,ve]=be.useState(s.selectedTab);return e.jsx(k,{...s,selectedTab:o,onTab:ve,instruction:e.jsxs("p",{className:"dd-text-body-lg",style:{margin:0},children:["Draw a traffic light with ",e.jsx("b",{style:{color:"var(--color-text-brand)"},children:"three round lamps"}),"."]}),activity:e.jsxs(e.Fragment,{children:[e.jsx(Pe,{timer:{time:"05:00"},height:360}),e.jsx(fe,{})]}),cta:{primaryLabel:r,onPrimary:t()}})}},g={name:"Lesson - Practice (choose)",args:{title:"Stage 2",progress:60,lessonTitle:"Lesson 5",lessonSubtitle:"Colors",ctaLabel:"Check",ctaDisabled:!0},argTypes:{progress:n.progress},render:({ctaLabel:a,ctaDisabled:r,...s})=>e.jsx(k,{...s,tabs:["Practice","Vocabulary"],selectedTab:0,instruction:e.jsx("p",{className:"dd-text-body-lg",style:{margin:0},children:"Tap the warm color."}),activity:e.jsxs(e.Fragment,{children:[e.jsx(Re,{time:"00:45"}),e.jsx(xe,{layout:"Grid",question:"Which one is warm?",options:[{label:"Red",correct:!0},{label:"Blue"},{label:"Green"},{label:"Purple"}],selected:null})]}),cta:{primaryLabel:a,primaryDisabled:r}})},m={name:"Lesson - Vocabulary + overlay",args:{title:"Stage 1",progress:80,lessonTitle:"Lesson 1",lessonSubtitle:"The Fruit Garden",ctaLabel:"Next",showOverlay:!0},argTypes:{progress:n.progress},render:({ctaLabel:a,showOverlay:r,...s})=>e.jsx(k,{...s,selectedTab:2,instruction:e.jsx("p",{className:"dd-text-body-lg",style:{margin:0},children:"Tap a word to hear it."}),activity:e.jsxs(e.Fragment,{children:[e.jsx(Ie,{tone:"Violet",label:"6 words"}),e.jsx("div",{style:{display:"flex",gap:8,flexWrap:"wrap"},children:["square","circle","apple","leaf","round","green"].map(o=>e.jsx(i,{size:"M",label:o,selected:o==="square"},o))})]}),cta:{primaryLabel:a},overlay:r?e.jsx("div",{style:{position:"absolute",left:20,right:20,bottom:120},children:e.jsx(Ae,{word:"square",partOfSpeech:"noun",ipa:"/skweər/",definition:"A flat shape with four equal sides and four corners."})}):void 0})},u={args:{title:"Completed works",heading:"Great job, Orion!",time:"04:12",points:30,feedback:"I love the bright red lamp! Next time try making the circles the same size.",onSave:t(),onNext:t()},render:({feedback:a,...r})=>e.jsx(Le,{...r,artwork:e.jsx(j,{h:300,label:"Kid's drawing"}),feedback:e.jsx(L,{sender:"AI",message:a})})},b={args:{title:"Magic Eye test",progress:50,progressLabel:"Question 2 of 4",question:"Which plane is red?",ctaLabel:"Check"},argTypes:{progress:n.progress},render:({question:a,ctaLabel:r,...s})=>e.jsx(we,{...s,question:e.jsx(xe,{question:a,artwork:e.jsx(j,{h:180,label:"Two planes"}),options:[{label:"The big one"},{label:"The small one"}],selected:0}),cta:{primaryLabel:r}})},y={name:"Onboarding Step - Brand",args:{progress:33,title:`Hi! I am
Banana`,body:"I will draw with you every day.",ctaLabel:"Let's go!",onSkip:t()},argTypes:{progress:n.progress},render:({ctaLabel:a,...r})=>e.jsx(ye,{tone:"Brand",...r,illustration:e.jsx(j,{h:280,label:"Mascot"}),cta:{primaryLabel:a}})},h={name:"Onboarding Step - Light",args:{progress:66,title:"What do you love?",body:"Pick 3 things.",ctaLabel:"Next"},argTypes:{progress:n.progress},render:({ctaLabel:a,...r})=>e.jsx(ye,{tone:"Light",...r,illustration:e.jsx("div",{style:{display:"flex",gap:8,flexWrap:"wrap",justifyContent:"center"},children:["Animals","Space","Cars","Princess","Robots","Food"].map((s,o)=>e.jsx(i,{label:s,selected:o<2},s))}),cta:{primaryLabel:a}})},x={args:{time:"12:30",timerState:"Running",magicLens:!1,dockOpen:!1,onCamera:t(),onAskBanana:t(),onCollapse:t()},argTypes:{timerState:{control:"inline-radio",options:["Running","Low time","Time's up"]}},render:({time:a,timerState:r,dockOpen:s,...o})=>e.jsx(Te,{...o,canvas:e.jsx("div",{style:{width:"100%",height:"100%",backgroundImage:"radial-gradient(var(--color-border-strong) 1.5px, transparent 1.5px)",backgroundSize:"24px 24px"}}),timer:{time:a,state:r},dockOpen:s,dock:e.jsx(fe,{})})},f={args:{title:"Banana Chat",kidMessage:"How do I draw a moon?",aiMessage:"Start with a big yellow circle!",thinking:!0,onBack:t()},render:({kidMessage:a,aiMessage:r,thinking:s,...o})=>e.jsx(Se,{...o,messages:e.jsxs(e.Fragment,{children:[e.jsx(L,{sender:"Kid",message:a}),e.jsx(L,{sender:"AI",message:r}),s&&e.jsx(L,{sender:"AI thinking"})]}),composer:{onSend:t()}})},v={args:{title:"Settings",name:"Orion",level:"Level 3",initials:"OR",onBack:t()},render:({name:a,level:r,initials:s,...o})=>e.jsx(ke,{...o,profile:{name:a,level:r,initials:s},groups:e.jsxs(e.Fragment,{children:[e.jsx(w,{title:"Sound"}),e.jsx(l,{label:"Background music",leadingIcon:"volume",trailing:"Toggle",checked:!0}),e.jsx(l,{label:"Language",leadingIcon:"book"}),e.jsx(w,{title:"Account"}),e.jsx(l,{label:"Parent settings",leadingIcon:"lock"}),e.jsx(l,{label:"Log out",trailing:"None"})]})})},S={name:"Status - Empty",args:{topBarTitle:"Gallery",title:"No drawings yet",body:"Finish a lesson and your art shows up here.",actionLabel:"Start drawing",onAction:t(),onBack:t()},render:a=>e.jsx(he,{...a})},T={name:"Status - Error",args:{title:"Oops!",body:"This page went on an adventure.",actionLabel:"Go home",onAction:t()},render:a=>e.jsx(he,{tone:"On Brand",...a})};var C,O,B;c.parameters={...c.parameters,docs:{...(C=c.parameters)==null?void 0:C.docs,source:{originalSource:`{
  args: {
    title: 'Hi Orion!',
    activeNav: 'home',
    onCreate: fn()
  },
  argTypes: {
    activeNav: {
      control: 'inline-radio',
      options: ['home', 'lessons', 'gallery', 'me']
    }
  },
  render: function R(args: any) {
    const [nav, setNav] = useState(args.activeNav);
    return <T.TabRoot {...args} activeNav={nav} onNavigate={setNav} sections={<>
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
}`,...(B=(O=c.parameters)==null?void 0:O.docs)==null?void 0:B.source}}};var N,R,P;d.parameters={...d.parameters,docs:{...(N=d.parameters)==null?void 0:N.docs,source:{originalSource:`{
  args: {
    title: 'Stage 1',
    stageName: 'Shapes',
    hue: 'violet',
    done: 3,
    total: 10,
    onBack: fn()
  },
  argTypes: {
    hue: hueOpt,
    done: {
      control: {
        type: 'range',
        min: 0,
        max: 10
      }
    }
  },
  render: (args: any) => <T.StageOverview {...args} lessons={<div style={{
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 12
  }}>{['Circle', 'Square', 'Triangle', 'Star'].map((t, i) => <LessonCard key={t} title={t} hue={args.hue} state={i < 3 ? 'Completed' : 'In progress'} meta={\`Lesson \${i + 1}\`} />)}</div>} />
}`,...(P=(R=d.parameters)==null?void 0:R.docs)==null?void 0:P.source}}};var I,A,M;p.parameters={...p.parameters,docs:{...(I=p.parameters)==null?void 0:I.docs,source:{originalSource:`{
  name: 'Lesson - Practice (drawing)',
  args: {
    title: 'Stage 1',
    progress: 25,
    lessonTitle: 'Lesson 2',
    lessonSubtitle: 'The Traffic Light',
    selectedTab: 1,
    ctaLabel: 'Submit',
    onBack: fn()
  },
  argTypes: lessonArgTypes,
  render: function R({
    ctaLabel,
    ...args
  }: any) {
    const [tab, setTab] = useState(args.selectedTab);
    return <T.Lesson {...args} selectedTab={tab} onTab={setTab} instruction={<p className="dd-text-body-lg" style={{
      margin: 0
    }}>Draw a traffic light with <b style={{
        color: 'var(--color-text-brand)'
      }}>three round lamps</b>.</p>} activity={<><PracticeCanvas timer={{
        time: '05:00'
      }} height={360} /><ToolDock /></>} cta={{
      primaryLabel: ctaLabel,
      onPrimary: fn()
    }} />;
  }
}`,...(M=(A=p.parameters)==null?void 0:A.docs)==null?void 0:M.source}}};var q,F,D;g.parameters={...g.parameters,docs:{...(q=g.parameters)==null?void 0:q.docs,source:{originalSource:`{
  name: 'Lesson - Practice (choose)',
  args: {
    title: 'Stage 2',
    progress: 60,
    lessonTitle: 'Lesson 5',
    lessonSubtitle: 'Colors',
    ctaLabel: 'Check',
    ctaDisabled: true
  },
  argTypes: {
    progress: lessonArgTypes.progress
  },
  render: ({
    ctaLabel,
    ctaDisabled,
    ...args
  }: any) => <T.Lesson {...args} tabs={['Practice', 'Vocabulary']} selectedTab={0} instruction={<p className="dd-text-body-lg" style={{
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
    primaryLabel: ctaLabel,
    primaryDisabled: ctaDisabled
  }} />
}`,...(D=(F=g.parameters)==null?void 0:F.docs)==null?void 0:D.source}}};var z,E,G;m.parameters={...m.parameters,docs:{...(z=m.parameters)==null?void 0:z.docs,source:{originalSource:`{
  name: 'Lesson - Vocabulary + overlay',
  args: {
    title: 'Stage 1',
    progress: 80,
    lessonTitle: 'Lesson 1',
    lessonSubtitle: 'The Fruit Garden',
    ctaLabel: 'Next',
    showOverlay: true
  },
  argTypes: {
    progress: lessonArgTypes.progress
  },
  render: ({
    ctaLabel,
    showOverlay,
    ...args
  }: any) => <T.Lesson {...args} selectedTab={2} instruction={<p className="dd-text-body-lg" style={{
    margin: 0
  }}>Tap a word to hear it.</p>} activity={<><Tag tone="Violet" label="6 words" /><div style={{
      display: 'flex',
      gap: 8,
      flexWrap: 'wrap'
    }}>{['square', 'circle', 'apple', 'leaf', 'round', 'green'].map(w => <Chip key={w} size="M" label={w} selected={w === 'square'} />)}</div></>} cta={{
    primaryLabel: ctaLabel
  }} overlay={showOverlay ? <div style={{
    position: 'absolute',
    left: 20,
    right: 20,
    bottom: 120
  }}><VocabularyCard word="square" partOfSpeech="noun" ipa="/skweər/" definition="A flat shape with four equal sides and four corners." /></div> : undefined} />
}`,...(G=(E=m.parameters)==null?void 0:E.docs)==null?void 0:G.source}}};var H,W,Q;u.parameters={...u.parameters,docs:{...(H=u.parameters)==null?void 0:H.docs,source:{originalSource:`{
  args: {
    title: 'Completed works',
    heading: 'Great job, Orion!',
    time: '04:12',
    points: 30,
    feedback: 'I love the bright red lamp! Next time try making the circles the same size.',
    onSave: fn(),
    onNext: fn()
  },
  render: ({
    feedback,
    ...args
  }: any) => <T.LessonResult {...args} artwork={<Plate h={300} label="Kid's drawing" />} feedback={<ChatBubble sender="AI" message={feedback} />} />
}`,...(Q=(W=u.parameters)==null?void 0:W.docs)==null?void 0:Q.source}}};var V,$,K;b.parameters={...b.parameters,docs:{...(V=b.parameters)==null?void 0:V.docs,source:{originalSource:`{
  args: {
    title: 'Magic Eye test',
    progress: 50,
    progressLabel: 'Question 2 of 4',
    question: 'Which plane is red?',
    ctaLabel: 'Check'
  },
  argTypes: {
    progress: lessonArgTypes.progress
  },
  render: ({
    question,
    ctaLabel,
    ...args
  }: any) => <T.Quiz {...args} question={<QuestionBlock question={question} artwork={<Plate h={180} label="Two planes" />} options={[{
    label: 'The big one'
  }, {
    label: 'The small one'
  }]} selected={0} />} cta={{
    primaryLabel: ctaLabel
  }} />
}`,...(K=($=b.parameters)==null?void 0:$.docs)==null?void 0:K.source}}};var _,J,U;y.parameters={...y.parameters,docs:{...(_=y.parameters)==null?void 0:_.docs,source:{originalSource:`{
  name: 'Onboarding Step - Brand',
  args: {
    progress: 33,
    title: 'Hi! I am\\nBanana',
    body: 'I will draw with you every day.',
    ctaLabel: "Let's go!",
    onSkip: fn()
  },
  argTypes: {
    progress: lessonArgTypes.progress
  },
  render: ({
    ctaLabel,
    ...args
  }: any) => <T.OnboardingStep tone="Brand" {...args} illustration={<Plate h={280} label="Mascot" />} cta={{
    primaryLabel: ctaLabel
  }} />
}`,...(U=(J=y.parameters)==null?void 0:J.docs)==null?void 0:U.source}}};var X,Y,Z;h.parameters={...h.parameters,docs:{...(X=h.parameters)==null?void 0:X.docs,source:{originalSource:`{
  name: 'Onboarding Step - Light',
  args: {
    progress: 66,
    title: 'What do you love?',
    body: 'Pick 3 things.',
    ctaLabel: 'Next'
  },
  argTypes: {
    progress: lessonArgTypes.progress
  },
  render: ({
    ctaLabel,
    ...args
  }: any) => <T.OnboardingStep tone="Light" {...args} illustration={<div style={{
    display: 'flex',
    gap: 8,
    flexWrap: 'wrap',
    justifyContent: 'center'
  }}>{['Animals', 'Space', 'Cars', 'Princess', 'Robots', 'Food'].map((t, i) => <Chip key={t} label={t} selected={i < 2} />)}</div>} cta={{
    primaryLabel: ctaLabel
  }} />
}`,...(Z=(Y=h.parameters)==null?void 0:Y.docs)==null?void 0:Z.source}}};var ee,ae,re;x.parameters={...x.parameters,docs:{...(ee=x.parameters)==null?void 0:ee.docs,source:{originalSource:`{
  args: {
    time: '12:30',
    timerState: 'Running',
    magicLens: false,
    dockOpen: false,
    onCamera: fn(),
    onAskBanana: fn(),
    onCollapse: fn()
  },
  argTypes: {
    timerState: {
      control: 'inline-radio',
      options: ['Running', 'Low time', "Time's up"]
    }
  },
  render: ({
    time,
    timerState,
    dockOpen,
    ...args
  }: any) => <T.FullscreenDrawing {...args} canvas={<div style={{
    width: '100%',
    height: '100%',
    backgroundImage: 'radial-gradient(var(--color-border-strong) 1.5px, transparent 1.5px)',
    backgroundSize: '24px 24px'
  }} />} timer={{
    time,
    state: timerState
  }} dockOpen={dockOpen} dock={<ToolDock />} />
}`,...(re=(ae=x.parameters)==null?void 0:ae.docs)==null?void 0:re.source}}};var se,te,oe;f.parameters={...f.parameters,docs:{...(se=f.parameters)==null?void 0:se.docs,source:{originalSource:`{
  args: {
    title: 'Banana Chat',
    kidMessage: 'How do I draw a moon?',
    aiMessage: 'Start with a big yellow circle!',
    thinking: true,
    onBack: fn()
  },
  render: ({
    kidMessage,
    aiMessage,
    thinking,
    ...args
  }: any) => <T.Chat {...args} messages={<><ChatBubble sender="Kid" message={kidMessage} /><ChatBubble sender="AI" message={aiMessage} />{thinking && <ChatBubble sender="AI thinking" />}</>} composer={{
    onSend: fn()
  }} />
}`,...(oe=(te=f.parameters)==null?void 0:te.docs)==null?void 0:oe.source}}};var ne,ie,le;v.parameters={...v.parameters,docs:{...(ne=v.parameters)==null?void 0:ne.docs,source:{originalSource:`{
  args: {
    title: 'Settings',
    name: 'Orion',
    level: 'Level 3',
    initials: 'OR',
    onBack: fn()
  },
  render: ({
    name,
    level,
    initials,
    ...args
  }: any) => <T.Settings {...args} profile={{
    name,
    level,
    initials
  }} groups={<><SectionHeader title="Sound" /><ListRow label="Background music" leadingIcon="volume" trailing="Toggle" checked /><ListRow label="Language" leadingIcon="book" /><SectionHeader title="Account" /><ListRow label="Parent settings" leadingIcon="lock" /><ListRow label="Log out" trailing="None" /></>} />
}`,...(le=(ie=v.parameters)==null?void 0:ie.docs)==null?void 0:le.source}}};var ce,de,pe;S.parameters={...S.parameters,docs:{...(ce=S.parameters)==null?void 0:ce.docs,source:{originalSource:`{
  name: 'Status - Empty',
  args: {
    topBarTitle: 'Gallery',
    title: 'No drawings yet',
    body: 'Finish a lesson and your art shows up here.',
    actionLabel: 'Start drawing',
    onAction: fn(),
    onBack: fn()
  },
  render: (args: any) => <T.Status {...args} />
}`,...(pe=(de=S.parameters)==null?void 0:de.docs)==null?void 0:pe.source}}};var ge,me,ue;T.parameters={...T.parameters,docs:{...(ge=T.parameters)==null?void 0:ge.docs,source:{originalSource:`{
  name: 'Status - Error',
  args: {
    title: 'Oops!',
    body: 'This page went on an adventure.',
    actionLabel: 'Go home',
    onAction: fn()
  },
  render: (args: any) => <T.Status tone="On Brand" {...args} />
}`,...(ue=(me=T.parameters)==null?void 0:me.docs)==null?void 0:ue.source}}};const ma=["TabRoot","StageOverview","LessonPractice","LessonChoose","LessonVocabularyOverlay","LessonResult","Quiz","OnboardingBrand","OnboardingLight","FullscreenDrawing","Chat","Settings","StatusEmpty","StatusError"];export{f as Chat,x as FullscreenDrawing,g as LessonChoose,p as LessonPractice,u as LessonResult,m as LessonVocabularyOverlay,y as OnboardingBrand,h as OnboardingLight,b as Quiz,v as Settings,d as StageOverview,S as StatusEmpty,T as StatusError,c as TabRoot,ma as __namedExportsOrder,ga as default};
