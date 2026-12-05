import{j as e}from"./jsx-runtime-BYYWji4R.js";import{B as r}from"./Button-Dh29T7SB.js";import{C as d}from"./Patterns-Ba0X10Ih.js";import{I as K}from"./Icon-BDBSMS6i.js";import{v as U,e as u}from"./index-DdHj3_xD.js";/* empty css                     */const Y={title:"Components/Button",component:r,parameters:{layout:"padded",docs:{description:{component:"Live examples used by the Button contract page (Button.mdx). The contract text lives in ai/contracts/button.json."}}},args:{label:"Next lesson",variant:"Primary",appearance:"Default",size:"L",provider:"apple",loading:!1},argTypes:{variant:{name:"Type (variant)",control:"inline-radio",options:["Primary","Secondary","Tertiary","Social"],description:"Figma Type. Primary = the one main CTA · Secondary = outline alternative · Tertiary = low emphasis · Social = Apple/Google sign-in (parent Auth Form)"},appearance:{control:"inline-radio",options:["Default","Inverse"],description:"Default on light · Inverse only on bg/brand (the stage turns blue)"},provider:{control:"inline-radio",options:["apple","google"],description:"Social only",if:{arg:"variant",eq:"Social"}},loading:{control:"boolean",description:"State=Loading: spinner, width kept, taps blocked"},size:{control:"inline-radio",options:["L","M"],description:"L 56 (kid-facing, every main CTA) · M 48 (parent areas)"},label:{control:"text",description:"Verb first, ≤ 3 words"},leadingIcon:{control:"select",options:[void 0,"arrow-left","camera","star","sparkle","plus"]},trailingIcon:{control:"select",options:[void 0,"arrow-right","chevron-down"]},fullWidth:{control:"boolean"},disabled:{control:"boolean"}}},p={render:a=>e.jsx("div",{className:`dd-doc__stage ${a.appearance==="Inverse"&&a.variant!=="Social"?"dd-doc__stage--brand":""}`,style:{width:393},children:e.jsx(r,{...a})})},l={parameters:{controls:{disable:!0}},render:()=>e.jsx("div",{className:"dd-doc__stage",style:{justifyContent:"center",padding:40},children:e.jsxs("div",{className:"dd-doc__spec",children:[e.jsx(r,{label:"Next lesson",leadingIcon:"star",trailingIcon:"arrow-right",tabIndex:-1}),e.jsx("span",{className:"dd-doc__spec-pin",style:{left:-10,top:-10},children:"1"}),e.jsx("span",{className:"dd-doc__spec-pin",style:{left:30,top:-26},children:"2"}),e.jsx("span",{className:"dd-doc__spec-pin",style:{left:"50%",top:-26,transform:"translateX(-50%)"},children:"3"}),e.jsx("span",{className:"dd-doc__spec-pin",style:{right:30,top:-26},children:"4"})]})})},o=({children:a,brand:s,caption:n})=>e.jsxs("div",{className:"dd-doc__stage-col",children:[e.jsx("div",{className:`dd-doc__stage ${s?"dd-doc__stage--brand":""}`,children:a}),n&&e.jsx("div",{className:"dd-doc__caption",children:n})]}),m={parameters:{controls:{disable:!0}},render:()=>e.jsxs("div",{style:{display:"flex",gap:16,flexWrap:"wrap"},children:[e.jsx(o,{caption:"Primary",children:e.jsx(r,{label:"Next"})}),e.jsx(o,{brand:!0,caption:"Primary · Inverse (bg/brand only)",children:e.jsx(r,{appearance:"Inverse",label:"Let's go!"})}),e.jsx(o,{caption:"Secondary",children:e.jsx(r,{variant:"Secondary",label:"Leave"})}),e.jsx(o,{brand:!0,caption:"Secondary · Inverse",children:e.jsx(r,{variant:"Secondary",appearance:"Inverse",label:"Leave"})}),e.jsx(o,{caption:"Tertiary",children:e.jsx(r,{variant:"Tertiary",label:"Skip"})}),e.jsx(o,{brand:!0,caption:"Tertiary · Inverse",children:e.jsx(r,{variant:"Tertiary",appearance:"Inverse",label:"Skip"})}),e.jsx(o,{caption:"Social · parent Auth Form",children:e.jsx(r,{variant:"Social",provider:"apple",label:"Continue with Apple",size:"M"})}),e.jsx(o,{caption:"Social · Google",children:e.jsx(r,{variant:"Social",provider:"google",label:"Continue with Google",size:"M"})})]})},b={parameters:{controls:{disable:!0}},render:()=>e.jsxs("div",{style:{display:"flex",gap:16,flexWrap:"wrap",alignItems:"flex-end"},children:[e.jsx(o,{caption:"L · 56 · label/lg",children:e.jsx(r,{label:"Next lesson",size:"L"})}),e.jsx(o,{caption:"M · 48 · label/md",children:e.jsx(r,{label:"Edit profile",size:"M",variant:"Secondary"})})]})},v={parameters:{controls:{disable:!0}},render:()=>e.jsxs("div",{style:{display:"flex",gap:16,flexWrap:"wrap"},children:[e.jsx(o,{caption:"None (default)",children:e.jsx(r,{label:"Check"})}),e.jsx(o,{caption:"Leading · reinforces the verb",children:e.jsx(r,{variant:"Secondary",label:"Take a photo",leadingIcon:"camera"})}),e.jsx(o,{caption:"Trailing · next step",children:e.jsx(r,{label:"Next",trailingIcon:"arrow-right"})})]})},c={parameters:{controls:{disable:!0}},render:()=>{const a=s=>({background:`var(--color-${s})`});return e.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(5, auto)",gap:16,justifyContent:"start"},children:[["Primary","Default"],["Primary","Inverse"],["Secondary","Default"],["Secondary","Inverse"],["Tertiary","Default"],["Tertiary","Inverse"]].map(([s,n])=>{const t=n==="Inverse",i={Primary:t?"action-on-brand-bg-pressed":"action-primary-bg-pressed",Secondary:t?"action-secondary-inverse-bg-pressed":"action-secondary-bg-pressed",Tertiary:t?"action-tertiary-inverse-bg-pressed":"action-tertiary-bg-pressed"}[s];return e.jsxs("div",{style:{display:"contents"},children:[e.jsx(o,{brand:t,caption:`${s} · ${n}`,children:e.jsx(r,{variant:s,appearance:n,label:"Next"})}),e.jsx(o,{brand:t,caption:"Pressed",children:e.jsx(r,{variant:s,appearance:n,label:"Next",style:a(i)})}),e.jsx(o,{brand:t,caption:"Focus (keyboard)",children:e.jsx(r,{variant:s,appearance:n,label:"Next",style:{outline:`2px solid var(--color-${t?"text-on-brand":"border-focus"})`,outlineOffset:2}})}),e.jsx(o,{brand:t,caption:"Disabled",children:e.jsx(r,{variant:s,appearance:n,label:"Next",disabled:!0})}),e.jsx(o,{brand:t,caption:"Loading",children:e.jsx(r,{variant:s,appearance:n,label:"Next",loading:!0})})]},s+n)})})}},y={parameters:{controls:{disable:!0}},render:()=>e.jsxs("div",{style:{display:"flex",gap:16,flexWrap:"wrap",alignItems:"flex-start"},children:[e.jsxs("div",{className:"dd-doc__stage-col",children:[e.jsxs("div",{className:"dd-doc__phone",children:[e.jsx("div",{className:"dd-doc__phone-body",children:"Lesson result"}),e.jsx(d,{primaryLabel:"Next lesson",secondaryLabel:"Save"})]}),e.jsx("div",{className:"dd-doc__caption",children:"CTA Zone · Secondary left, Primary right"})]}),e.jsxs("div",{className:"dd-doc__stage-col",children:[e.jsxs("div",{className:"dd-doc__phone dd-doc__phone--brand",children:[e.jsx("div",{className:"dd-doc__phone-body",children:"Onboarding"}),e.jsx(d,{tone:"On Brand",primaryLabel:"Let's go!"})]}),e.jsx("div",{className:"dd-doc__caption",children:"Brand screen · Primary Inverse"})]})]})},h=a=>({template:"Onboarding Step - Brand",fixed:{"CTA Zone":{Tone:a,"Primary action":{Label:"Let's go!"}}},slots:{Illustration:[{slot:"mascot"}]}}),g=(a,s=[])=>({...u.quizExample,fixed:{...u.quizExample.fixed,"CTA Zone":{Tone:a,"Primary action":{Label:"Check"}}},slots:{Question:[...u.quizExample.slots.Question,...s]}}),_=a=>({template:"Tab Root",slots:{Sections:[{component:"Button",props:{Type:"Tertiary",Label:a}}]}}),ee=[{title:"Light screen",rule:"button-surface",good:g("Light"),bad:g("On Brand"),goodView:e.jsx(d,{primaryLabel:"Check"}),badView:e.jsx(d,{tone:"On Brand",primaryLabel:"Check"})},{title:"Brand screen",rule:"button-surface",good:h("On Brand"),bad:h("Light"),goodView:e.jsx(d,{tone:"On Brand",primaryLabel:"Let's go!"}),badView:e.jsx(d,{primaryLabel:"Let's go!"}),brandGood:!0,brandBad:!0},{title:"One main CTA",rule:"one-main-cta",good:g("Light"),bad:g("Light",[{component:"Button",props:{Type:"Primary",Label:"Skip"}}]),goodView:e.jsxs(e.Fragment,{children:[e.jsx("div",{style:{padding:"0 20px"},children:e.jsx(r,{variant:"Tertiary",label:"Skip"})}),e.jsx(d,{primaryLabel:"Check"})]}),badView:e.jsxs(e.Fragment,{children:[e.jsx("div",{style:{padding:"0 20px"},children:e.jsx(r,{label:"Skip",fullWidth:!0})}),e.jsx(d,{primaryLabel:"Check"})]})},{title:"Label length",rule:"kid-copy",good:_("See all"),bad:_("Go to the next lesson now"),goodView:e.jsx("div",{style:{padding:20},children:e.jsx(r,{variant:"Tertiary",label:"See all"})}),badView:e.jsx("div",{style:{padding:20},children:e.jsx(r,{variant:"Tertiary",label:"Go to the next lesson now"})})}];function j({tree:a,rule:s,expectPass:n}){const t=U(a).issues.find(J=>J.rule===s),i=!t;return e.jsxs("div",{className:`dd-doc__verdict dd-doc__verdict--${i?"do":"dont"}`,children:[e.jsx(K,{name:i?"check":"close",size:16}),e.jsxs("span",{children:[i?`validateTree: passes ${s}`:`${t.level} · ${s}: ${t.message}`,i!==n&&" (unexpected!)"]})]})}const x={parameters:{controls:{disable:!0}},name:"Do & Don't (live lint)",render:()=>e.jsx("div",{style:{display:"grid",gap:24},children:ee.map(a=>e.jsxs("div",{children:[e.jsx("div",{className:"dd-doc__h3",style:{marginTop:0},children:a.title}),e.jsxs("div",{style:{display:"flex",gap:16,flexWrap:"wrap"},children:[e.jsxs("div",{className:`dd-doc__phone ${a.brandGood?"dd-doc__phone--brand":""}`,children:[e.jsx("div",{className:"dd-doc__phone-body",style:{height:70},children:"Do"}),a.goodView,e.jsx(j,{tree:a.good,rule:a.rule,expectPass:!0})]}),e.jsxs("div",{className:`dd-doc__phone ${a.brandBad?"dd-doc__phone--brand":""}`,children:[e.jsx("div",{className:"dd-doc__phone-body",style:{height:70},children:"Don't"}),a.badView,e.jsx(j,{tree:a.bad,rule:a.rule,expectPass:!1})]})]})]},a.title))})};var f,S,N;p.parameters={...p.parameters,docs:{...(f=p.parameters)==null?void 0:f.docs,source:{originalSource:`{
  render: args => <div className={\`dd-doc__stage \${args.appearance === 'Inverse' && args.variant !== 'Social' ? 'dd-doc__stage--brand' : ''}\`} style={{
    width: 393
  }}>
      <Button {...args} />
    </div>
}`,...(N=(S=p.parameters)==null?void 0:S.docs)==null?void 0:N.source}}};var D,T,I,L,w;l.parameters={...l.parameters,docs:{...(D=l.parameters)==null?void 0:D.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="dd-doc__stage" style={{
    justifyContent: 'center',
    padding: 40
  }}>
      <div className="dd-doc__spec">
        <Button label="Next lesson" leadingIcon="star" trailingIcon="arrow-right" tabIndex={-1} />
        <span className="dd-doc__spec-pin" style={{
        left: -10,
        top: -10
      }}>1</span>
        <span className="dd-doc__spec-pin" style={{
        left: 30,
        top: -26
      }}>2</span>
        <span className="dd-doc__spec-pin" style={{
        left: '50%',
        top: -26,
        transform: 'translateX(-50%)'
      }}>3</span>
        <span className="dd-doc__spec-pin" style={{
        right: 30,
        top: -26
      }}>4</span>
      </div>
    </div>
}`,...(I=(T=l.parameters)==null?void 0:T.docs)==null?void 0:I.source},description:{story:"Anatomy: pins mark container, leading icon, label, trailing icon.",...(w=(L=l.parameters)==null?void 0:L.docs)==null?void 0:w.description}}};var B,C,P;m.parameters={...m.parameters,docs:{...(B=m.parameters)==null?void 0:B.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    display: 'flex',
    gap: 16,
    flexWrap: 'wrap'
  }}>
      <Demo caption="Primary"><Button label="Next" /></Demo>
      <Demo brand caption="Primary · Inverse (bg/brand only)"><Button appearance="Inverse" label="Let's go!" /></Demo>
      <Demo caption="Secondary"><Button variant="Secondary" label="Leave" /></Demo>
      <Demo brand caption="Secondary · Inverse"><Button variant="Secondary" appearance="Inverse" label="Leave" /></Demo>
      <Demo caption="Tertiary"><Button variant="Tertiary" label="Skip" /></Demo>
      <Demo brand caption="Tertiary · Inverse"><Button variant="Tertiary" appearance="Inverse" label="Skip" /></Demo>
      <Demo caption="Social · parent Auth Form"><Button variant="Social" provider="apple" label="Continue with Apple" size="M" /></Demo>
      <Demo caption="Social · Google"><Button variant="Social" provider="google" label="Continue with Google" size="M" /></Demo>
    </div>
}`,...(P=(C=m.parameters)==null?void 0:C.docs)==null?void 0:P.source}}};var k,A,$;b.parameters={...b.parameters,docs:{...(k=b.parameters)==null?void 0:k.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    display: 'flex',
    gap: 16,
    flexWrap: 'wrap',
    alignItems: 'flex-end'
  }}>
      <Demo caption="L · 56 · label/lg"><Button label="Next lesson" size="L" /></Demo>
      <Demo caption="M · 48 · label/md"><Button label="Edit profile" size="M" variant="Secondary" /></Demo>
    </div>
}`,...($=(A=b.parameters)==null?void 0:A.docs)==null?void 0:$.source}}};var z,V,O;v.parameters={...v.parameters,docs:{...(z=v.parameters)==null?void 0:z.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    display: 'flex',
    gap: 16,
    flexWrap: 'wrap'
  }}>
      <Demo caption="None (default)"><Button label="Check" /></Demo>
      <Demo caption="Leading · reinforces the verb"><Button variant="Secondary" label="Take a photo" leadingIcon="camera" /></Demo>
      <Demo caption="Trailing · next step"><Button label="Next" trailingIcon="arrow-right" /></Demo>
    </div>
}`,...(O=(V=v.parameters)==null?void 0:V.docs)==null?void 0:O.source}}};var G,W,M,E,F;c.parameters={...c.parameters,docs:{...(G=c.parameters)==null?void 0:G.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => {
    const pressed = (v: string) => ({
      background: \`var(--color-\${v})\`
    });
    return <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(5, auto)',
      gap: 16,
      justifyContent: 'start'
    }}>
        {([['Primary', 'Default'], ['Primary', 'Inverse'], ['Secondary', 'Default'], ['Secondary', 'Inverse'], ['Tertiary', 'Default'], ['Tertiary', 'Inverse']] as const).map(([v, a]) => {
        const brand = a === 'Inverse';
        const pt = {
          Primary: brand ? 'action-on-brand-bg-pressed' : 'action-primary-bg-pressed',
          Secondary: brand ? 'action-secondary-inverse-bg-pressed' : 'action-secondary-bg-pressed',
          Tertiary: brand ? 'action-tertiary-inverse-bg-pressed' : 'action-tertiary-bg-pressed'
        }[v];
        return <div key={v + a} style={{
          display: 'contents'
        }}>
              <Demo brand={brand} caption={\`\${v} · \${a}\`}><Button variant={v} appearance={a} label="Next" /></Demo>
              <Demo brand={brand} caption="Pressed"><Button variant={v} appearance={a} label="Next" style={pressed(pt)} /></Demo>
              <Demo brand={brand} caption="Focus (keyboard)"><Button variant={v} appearance={a} label="Next" style={{
              outline: \`2px solid var(--color-\${brand ? 'text-on-brand' : 'border-focus'})\`,
              outlineOffset: 2
            }} /></Demo>
              <Demo brand={brand} caption="Disabled"><Button variant={v} appearance={a} label="Next" disabled /></Demo>
              <Demo brand={brand} caption="Loading"><Button variant={v} appearance={a} label="Next" loading /></Demo>
            </div>;
      })}
      </div>;
  }
}`,...(M=(W=c.parameters)==null?void 0:W.docs)==null?void 0:M.source},description:{story:"Pressed and Focus are shown with their tokens applied statically (touch-down and :focus-visible in real use).",...(F=(E=c.parameters)==null?void 0:E.docs)==null?void 0:F.description}}};var Z,q,Q;y.parameters={...y.parameters,docs:{...(Z=y.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    display: 'flex',
    gap: 16,
    flexWrap: 'wrap',
    alignItems: 'flex-start'
  }}>
      <div className="dd-doc__stage-col"><div className="dd-doc__phone"><div className="dd-doc__phone-body">Lesson result</div><CTAZone primaryLabel="Next lesson" secondaryLabel="Save" /></div><div className="dd-doc__caption">CTA Zone · Secondary left, Primary right</div></div>
      <div className="dd-doc__stage-col"><div className="dd-doc__phone dd-doc__phone--brand"><div className="dd-doc__phone-body">Onboarding</div><CTAZone tone="On Brand" primaryLabel="Let's go!" /></div><div className="dd-doc__caption">Brand screen · Primary Inverse</div></div>
    </div>
}`,...(Q=(q=y.parameters)==null?void 0:q.docs)==null?void 0:Q.source}}};var R,X,H;x.parameters={...x.parameters,docs:{...(R=x.parameters)==null?void 0:R.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  name: "Do & Don't (live lint)",
  render: () => <div style={{
    display: 'grid',
    gap: 24
  }}>
      {CASES.map(c => <div key={c.title}>
          <div className="dd-doc__h3" style={{
        marginTop: 0
      }}>{c.title}</div>
          <div style={{
        display: 'flex',
        gap: 16,
        flexWrap: 'wrap'
      }}>
            <div className={\`dd-doc__phone \${c.brandGood ? 'dd-doc__phone--brand' : ''}\`}><div className="dd-doc__phone-body" style={{
            height: 70
          }}>Do</div>{c.goodView}<Verdict tree={c.good} rule={c.rule} expectPass /></div>
            <div className={\`dd-doc__phone \${c.brandBad ? 'dd-doc__phone--brand' : ''}\`}><div className="dd-doc__phone-body" style={{
            height: 70
          }}>Don't</div>{c.badView}<Verdict tree={c.bad} rule={c.rule} expectPass={false} /></div>
          </div>
        </div>)}
    </div>
}`,...(H=(X=x.parameters)==null?void 0:X.docs)==null?void 0:H.source}}};const ae=["Playground","Anatomy","Variants","Sizes","IconConfigurations","States","Groups","DoAndDont"],ie=Object.freeze(Object.defineProperty({__proto__:null,Anatomy:l,DoAndDont:x,Groups:y,IconConfigurations:v,Playground:p,Sizes:b,States:c,Variants:m,__namedExportsOrder:ae,default:Y},Symbol.toStringTag,{value:"Module"}));export{l as A,ie as B,x as D,y as G,v as I,p as P,b as S,c as a};
