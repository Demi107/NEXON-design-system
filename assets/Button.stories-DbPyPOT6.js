import{j as e}from"./jsx-runtime-DiklIkkE.js";import{B as s}from"./Input-CnPhKmpd.js";import{C as n}from"./Patterns-C9D0QKC5.js";import{I as K}from"./Icon-SjaEyqMz.js";import{v as U,e as y}from"./index-CFDBaqSd.js";/* empty css                     */const Y={title:"Components/Button",component:s,parameters:{layout:"padded",docs:{description:{component:"Live examples used by the Button contract page (Button.mdx). The contract text lives in ai/contracts/button.json."}}},args:{label:"Next lesson",variant:"Primary",size:"L"},argTypes:{variant:{control:"inline-radio",options:["Primary","On Brand","Secondary","Ghost"],description:"Primary = action blue on light surfaces. On Brand = black, only on bg/brand."},size:{control:"inline-radio",options:["L","M"],description:"L 56 (kid-facing, every main CTA) · M 48 (parent areas)"},label:{control:"text",description:"Verb first, ≤ 3 words"},leadingIcon:{control:"select",options:[void 0,"arrow-left","camera","star","sparkle","plus"]},trailingIcon:{control:"select",options:[void 0,"arrow-right","chevron-down"]},fullWidth:{control:"boolean"},disabled:{control:"boolean"}}},c={render:a=>e.jsx("div",{className:`dd-doc__stage ${a.variant==="On Brand"?"dd-doc__stage--brand":""}`,style:{width:393},children:e.jsx(s,{...a})})},t={render:()=>e.jsx("div",{className:"dd-doc__stage",style:{justifyContent:"center",padding:40},children:e.jsxs("div",{className:"dd-doc__spec",children:[e.jsx(s,{label:"Next lesson",leadingIcon:"star",trailingIcon:"arrow-right",tabIndex:-1}),e.jsx("span",{className:"dd-doc__spec-pin",style:{left:-10,top:-10},children:"1"}),e.jsx("span",{className:"dd-doc__spec-pin",style:{left:30,top:-26},children:"2"}),e.jsx("span",{className:"dd-doc__spec-pin",style:{left:"50%",top:-26,transform:"translateX(-50%)"},children:"3"}),e.jsx("span",{className:"dd-doc__spec-pin",style:{right:30,top:-26},children:"4"})]})})},r=({children:a,brand:d,caption:o})=>e.jsxs("div",{className:"dd-doc__stage-col",children:[e.jsx("div",{className:`dd-doc__stage ${d?"dd-doc__stage--brand":""}`,children:a}),o&&e.jsx("div",{className:"dd-doc__caption",children:o})]}),p={render:()=>e.jsxs("div",{style:{display:"flex",gap:16,flexWrap:"wrap"},children:[e.jsx(r,{caption:"Primary · light surfaces",children:e.jsx(s,{label:"Next"})}),e.jsx(r,{brand:!0,caption:"On Brand · bg/brand only",children:e.jsx(s,{variant:"On Brand",label:"Let's go!"})}),e.jsx(r,{caption:"Secondary",children:e.jsx(s,{variant:"Secondary",label:"Save"})}),e.jsx(r,{caption:"Ghost",children:e.jsx(s,{variant:"Ghost",label:"Skip"})})]})},m={render:()=>e.jsxs("div",{style:{display:"flex",gap:16,flexWrap:"wrap",alignItems:"flex-end"},children:[e.jsx(r,{caption:"L · 56 · label/lg",children:e.jsx(s,{label:"Next lesson",size:"L"})}),e.jsx(r,{caption:"M · 48 · label/md",children:e.jsx(s,{label:"Edit profile",size:"M",variant:"Secondary"})})]})},b={render:()=>e.jsxs("div",{style:{display:"flex",gap:16,flexWrap:"wrap"},children:[e.jsx(r,{caption:"None (default)",children:e.jsx(s,{label:"Check"})}),e.jsx(r,{caption:"Leading · provider / verb",children:e.jsx(s,{variant:"Secondary",label:"Take a photo",leadingIcon:"camera"})}),e.jsx(r,{caption:"Trailing · next step",children:e.jsx(s,{label:"Next",trailingIcon:"arrow-right"})})]})},i={render:()=>{const a=d=>({background:`var(--color-${d})`});return e.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(4, auto)",gap:16,justifyContent:"start"},children:["Primary","On Brand","Secondary","Ghost"].map(d=>{const o=d==="On Brand",l={Primary:"action-primary-bg-pressed","On Brand":"action-on-brand-bg-pressed",Secondary:"action-secondary-bg-pressed",Ghost:"bg-brand-subtle"}[d];return e.jsxs("div",{style:{display:"contents"},children:[e.jsx(r,{brand:o,caption:`${d} · Default`,children:e.jsx(s,{variant:d,label:"Next"})}),e.jsx(r,{brand:o,caption:"Pressed",children:e.jsx(s,{variant:d,label:"Next",style:a(l)})}),e.jsx(r,{brand:o,caption:"Focus (keyboard)",children:e.jsx(s,{variant:d,label:"Next",style:{outline:`2px solid var(--color-${o?"text-on-brand":"border-focus"})`,outlineOffset:2}})}),e.jsx(r,{brand:o,caption:"Disabled",children:e.jsx(s,{variant:d,label:"Next",disabled:!0})})]},d)})})}},x={render:()=>e.jsxs("div",{style:{display:"flex",gap:16,flexWrap:"wrap",alignItems:"flex-start"},children:[e.jsxs("div",{className:"dd-doc__stage-col",children:[e.jsxs("div",{className:"dd-doc__phone",children:[e.jsx("div",{className:"dd-doc__phone-body",children:"Lesson result"}),e.jsx(n,{primaryLabel:"Next lesson",secondaryLabel:"Save"})]}),e.jsx("div",{className:"dd-doc__caption",children:"CTA Zone · Secondary left, Primary right"})]}),e.jsxs("div",{className:"dd-doc__stage-col",children:[e.jsxs("div",{className:"dd-doc__phone dd-doc__phone--brand",children:[e.jsx("div",{className:"dd-doc__phone-body",children:"Onboarding"}),e.jsx(n,{tone:"On Brand",primaryLabel:"Let's go!"})]}),e.jsx("div",{className:"dd-doc__caption",children:"Brand screen · On Brand"})]})]})},u=a=>({template:"Onboarding Step - Brand",fixed:{"CTA Zone":{Tone:a,"Primary action":{Label:"Let's go!"}}},slots:{Illustration:[{slot:"mascot"}]}}),h=(a,d=[])=>({...y.quizExample,fixed:{...y.quizExample.fixed,"CTA Zone":{Tone:a,"Primary action":{Label:"Check"}}},slots:{Question:[...y.quizExample.slots.Question,...d]}}),_=a=>({template:"Tab Root",slots:{Sections:[{component:"Button",props:{Variant:"Ghost",Label:a}}]}}),ee=[{title:"Light screen",rule:"button-surface",good:h("Light"),bad:h("On Brand"),goodView:e.jsx(n,{primaryLabel:"Check"}),badView:e.jsx(n,{tone:"On Brand",primaryLabel:"Check"})},{title:"Brand screen",rule:"button-surface",good:u("On Brand"),bad:u("Light"),goodView:e.jsx(n,{tone:"On Brand",primaryLabel:"Let's go!"}),badView:e.jsx(n,{primaryLabel:"Let's go!"}),brandGood:!0,brandBad:!0},{title:"One main CTA",rule:"one-main-cta",good:h("Light"),bad:h("Light",[{component:"Button",props:{Variant:"Primary",Label:"Skip"}}]),goodView:e.jsxs(e.Fragment,{children:[e.jsx("div",{style:{padding:"0 20px"},children:e.jsx(s,{variant:"Ghost",label:"Skip"})}),e.jsx(n,{primaryLabel:"Check"})]}),badView:e.jsxs(e.Fragment,{children:[e.jsx("div",{style:{padding:"0 20px"},children:e.jsx(s,{label:"Skip",fullWidth:!0})}),e.jsx(n,{primaryLabel:"Check"})]})},{title:"Label length",rule:"kid-copy",good:_("See all"),bad:_("Go to the next lesson now"),goodView:e.jsx("div",{style:{padding:20},children:e.jsx(s,{variant:"Ghost",label:"See all"})}),badView:e.jsx("div",{style:{padding:20},children:e.jsx(s,{variant:"Ghost",label:"Go to the next lesson now"})})}];function j({tree:a,rule:d,expectPass:o}){const l=U(a).issues.find(J=>J.rule===d),v=!l;return e.jsxs("div",{className:`dd-doc__verdict dd-doc__verdict--${v?"do":"dont"}`,children:[e.jsx(K,{name:v?"check":"close",size:16}),e.jsxs("span",{children:[v?`validateTree: passes ${d}`:`${l.level} · ${d}: ${l.message}`,v!==o&&" (unexpected!)"]})]})}const g={name:"Do & Don't (live lint)",render:()=>e.jsx("div",{style:{display:"grid",gap:24},children:ee.map(a=>e.jsxs("div",{children:[e.jsx("div",{className:"dd-doc__h3",style:{marginTop:0},children:a.title}),e.jsxs("div",{style:{display:"flex",gap:16,flexWrap:"wrap"},children:[e.jsxs("div",{className:`dd-doc__phone ${a.brandGood?"dd-doc__phone--brand":""}`,children:[e.jsx("div",{className:"dd-doc__phone-body",style:{height:70},children:"Do"}),a.goodView,e.jsx(j,{tree:a.good,rule:a.rule,expectPass:!0})]}),e.jsxs("div",{className:`dd-doc__phone ${a.brandBad?"dd-doc__phone--brand":""}`,children:[e.jsx("div",{className:"dd-doc__phone-body",style:{height:70},children:"Don't"}),a.badView,e.jsx(j,{tree:a.bad,rule:a.rule,expectPass:!1})]})]})]},a.title))})};var f,N,B;c.parameters={...c.parameters,docs:{...(f=c.parameters)==null?void 0:f.docs,source:{originalSource:`{
  render: args => <div className={\`dd-doc__stage \${args.variant === 'On Brand' ? 'dd-doc__stage--brand' : ''}\`} style={{
    width: 393
  }}>
      <Button {...args} />
    </div>
}`,...(B=(N=c.parameters)==null?void 0:N.docs)==null?void 0:B.source}}};var S,D,L,w,O;t.parameters={...t.parameters,docs:{...(S=t.parameters)==null?void 0:S.docs,source:{originalSource:`{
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
}`,...(L=(D=t.parameters)==null?void 0:D.docs)==null?void 0:L.source},description:{story:"Anatomy: pins mark container, leading icon, label, trailing icon.",...(O=(w=t.parameters)==null?void 0:w.docs)==null?void 0:O.description}}};var C,k,P;p.parameters={...p.parameters,docs:{...(C=p.parameters)==null?void 0:C.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    gap: 16,
    flexWrap: 'wrap'
  }}>
      <Demo caption="Primary · light surfaces"><Button label="Next" /></Demo>
      <Demo brand caption="On Brand · bg/brand only"><Button variant="On Brand" label="Let's go!" /></Demo>
      <Demo caption="Secondary"><Button variant="Secondary" label="Save" /></Demo>
      <Demo caption="Ghost"><Button variant="Ghost" label="Skip" /></Demo>
    </div>
}`,...(P=(k=p.parameters)==null?void 0:k.docs)==null?void 0:P.source}}};var T,I,G;m.parameters={...m.parameters,docs:{...(T=m.parameters)==null?void 0:T.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    gap: 16,
    flexWrap: 'wrap',
    alignItems: 'flex-end'
  }}>
      <Demo caption="L · 56 · label/lg"><Button label="Next lesson" size="L" /></Demo>
      <Demo caption="M · 48 · label/md"><Button label="Edit profile" size="M" variant="Secondary" /></Demo>
    </div>
}`,...(G=(I=m.parameters)==null?void 0:I.docs)==null?void 0:G.source}}};var V,$,A;b.parameters={...b.parameters,docs:{...(V=b.parameters)==null?void 0:V.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    gap: 16,
    flexWrap: 'wrap'
  }}>
      <Demo caption="None (default)"><Button label="Check" /></Demo>
      <Demo caption="Leading · provider / verb"><Button variant="Secondary" label="Take a photo" leadingIcon="camera" /></Demo>
      <Demo caption="Trailing · next step"><Button label="Next" trailingIcon="arrow-right" /></Demo>
    </div>
}`,...(A=($=b.parameters)==null?void 0:$.docs)==null?void 0:A.source}}};var z,W,E,M,Z;i.parameters={...i.parameters,docs:{...(z=i.parameters)==null?void 0:z.docs,source:{originalSource:`{
  render: () => {
    const pressed = (v: string) => ({
      background: \`var(--color-\${v})\`
    });
    return <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(4, auto)',
      gap: 16,
      justifyContent: 'start'
    }}>
        {(['Primary', 'On Brand', 'Secondary', 'Ghost'] as const).map(v => {
        const brand = v === 'On Brand';
        const pt = {
          Primary: 'action-primary-bg-pressed',
          'On Brand': 'action-on-brand-bg-pressed',
          Secondary: 'action-secondary-bg-pressed',
          Ghost: 'bg-brand-subtle'
        }[v];
        return <div key={v} style={{
          display: 'contents'
        }}>
              <Demo brand={brand} caption={\`\${v} · Default\`}><Button variant={v} label="Next" /></Demo>
              <Demo brand={brand} caption="Pressed"><Button variant={v} label="Next" style={pressed(pt)} /></Demo>
              <Demo brand={brand} caption="Focus (keyboard)"><Button variant={v} label="Next" style={{
              outline: \`2px solid var(--color-\${brand ? 'text-on-brand' : 'border-focus'})\`,
              outlineOffset: 2
            }} /></Demo>
              <Demo brand={brand} caption="Disabled"><Button variant={v} label="Next" disabled /></Demo>
            </div>;
      })}
      </div>;
  }
}`,...(E=(W=i.parameters)==null?void 0:W.docs)==null?void 0:E.source},description:{story:"Pressed and Focus are shown with their tokens applied statically (touch-down and :focus-visible in real use).",...(Z=(M=i.parameters)==null?void 0:M.docs)==null?void 0:Z.description}}};var F,q,Q;x.parameters={...x.parameters,docs:{...(F=x.parameters)==null?void 0:F.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    gap: 16,
    flexWrap: 'wrap',
    alignItems: 'flex-start'
  }}>
      <div className="dd-doc__stage-col"><div className="dd-doc__phone"><div className="dd-doc__phone-body">Lesson result</div><CTAZone primaryLabel="Next lesson" secondaryLabel="Save" /></div><div className="dd-doc__caption">CTA Zone · Secondary left, Primary right</div></div>
      <div className="dd-doc__stage-col"><div className="dd-doc__phone dd-doc__phone--brand"><div className="dd-doc__phone-body">Onboarding</div><CTAZone tone="On Brand" primaryLabel="Let's go!" /></div><div className="dd-doc__caption">Brand screen · On Brand</div></div>
    </div>
}`,...(Q=(q=x.parameters)==null?void 0:q.docs)==null?void 0:Q.source}}};var R,X,H;g.parameters={...g.parameters,docs:{...(R=g.parameters)==null?void 0:R.docs,source:{originalSource:`{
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
}`,...(H=(X=g.parameters)==null?void 0:X.docs)==null?void 0:H.source}}};const ae=["Playground","Anatomy","Variants","Sizes","IconConfigurations","States","Groups","DoAndDont"],ie=Object.freeze(Object.defineProperty({__proto__:null,Anatomy:t,DoAndDont:g,Groups:x,IconConfigurations:b,Playground:c,Sizes:m,States:i,Variants:p,__namedExportsOrder:ae,default:Y},Symbol.toStringTag,{value:"Module"}));export{t as A,ie as B,g as D,x as G,b as I,c as P,m as S,i as a};
