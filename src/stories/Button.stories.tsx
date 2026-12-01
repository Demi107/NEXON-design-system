import type { Meta, StoryObj } from '@storybook/react';
import { Button } from '../components/Button/Button';
import { CTAZone } from '../patterns/Patterns';
import { Icon } from '../icons/Icon';
import { validateTree } from '../ai/validate';
import { examples } from '../ai/examples';
import type { UITree, UINode } from '../ai/schema';
import './contract/ContractView.css';

/** Live examples used by the Button contract page (Button.mdx). The contract text lives in ai/contracts/button.json. */
const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
  parameters: { layout: 'padded' },
  args: { label: 'Next lesson', variant: 'Primary', appearance: 'Default', size: 'L', provider: 'apple', loading: false },
  argTypes: {
    variant: { name: 'Type (variant)', control: 'inline-radio', options: ['Primary', 'Secondary', 'Tertiary', 'Social'], description: 'Figma Type. Primary = the one main CTA · Secondary = outline alternative · Tertiary = low emphasis · Social = Apple/Google sign-in (parent Auth Form)' },
    appearance: { control: 'inline-radio', options: ['Default', 'Inverse'], description: 'Default on light · Inverse only on bg/brand (the stage turns blue)' },
    provider: { control: 'inline-radio', options: ['apple', 'google'], description: 'Social only', if: { arg: 'variant', eq: 'Social' } },
    loading: { control: 'boolean', description: 'State=Loading: spinner, width kept, taps blocked' },
    size: { control: 'inline-radio', options: ['L', 'M'], description: 'L 56 (kid-facing, every main CTA) · M 48 (parent areas)' },
    label: { control: 'text', description: 'Verb first, ≤ 3 words' },
    leadingIcon: { control: 'select', options: [undefined, 'arrow-left', 'camera', 'star', 'sparkle', 'plus'] },
    trailingIcon: { control: 'select', options: [undefined, 'arrow-right', 'chevron-down'] },
    fullWidth: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
};
export default meta;
type S = StoryObj<typeof Button>;

export const Playground: S = {
  render: (args) => (
    <div className={`dd-doc__stage ${args.appearance === 'Inverse' && args.variant !== 'Social' ? 'dd-doc__stage--brand' : ''}`} style={{ width: 393 }}>
      <Button {...args} />
    </div>
  ),
};

/** Anatomy: pins mark container, leading icon, label, trailing icon. */
export const Anatomy: S = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="dd-doc__stage" style={{ justifyContent: 'center', padding: 40 }}>
      <div className="dd-doc__spec">
        <Button label="Next lesson" leadingIcon="star" trailingIcon="arrow-right" tabIndex={-1} />
        <span className="dd-doc__spec-pin" style={{ left: -10, top: -10 }}>1</span>
        <span className="dd-doc__spec-pin" style={{ left: 30, top: -26 }}>2</span>
        <span className="dd-doc__spec-pin" style={{ left: '50%', top: -26, transform: 'translateX(-50%)' }}>3</span>
        <span className="dd-doc__spec-pin" style={{ right: 30, top: -26 }}>4</span>
      </div>
    </div>
  ),
};

const Demo = ({ children, brand, caption }: { children: React.ReactNode; brand?: boolean; caption?: string }) => (
  <div className="dd-doc__stage-col">
    <div className={`dd-doc__stage ${brand ? 'dd-doc__stage--brand' : ''}`}>{children}</div>
    {caption && <div className="dd-doc__caption">{caption}</div>}
  </div>
);

export const Variants: S = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
      <Demo caption="Primary"><Button label="Next" /></Demo>
      <Demo brand caption="Primary · Inverse (bg/brand only)"><Button appearance="Inverse" label="Let's go!" /></Demo>
      <Demo caption="Secondary"><Button variant="Secondary" label="Leave" /></Demo>
      <Demo brand caption="Secondary · Inverse"><Button variant="Secondary" appearance="Inverse" label="Leave" /></Demo>
      <Demo caption="Tertiary"><Button variant="Tertiary" label="Skip" /></Demo>
      <Demo brand caption="Tertiary · Inverse"><Button variant="Tertiary" appearance="Inverse" label="Skip" /></Demo>
      <Demo caption="Social · parent Auth Form"><Button variant="Social" provider="apple" label="Continue with Apple" size="M" /></Demo>
      <Demo caption="Social · Google"><Button variant="Social" provider="google" label="Continue with Google" size="M" /></Demo>
    </div>
  ),
};

export const Sizes: S = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'flex-end' }}>
      <Demo caption="L · 56 · label/lg"><Button label="Next lesson" size="L" /></Demo>
      <Demo caption="M · 48 · label/md"><Button label="Edit profile" size="M" variant="Secondary" /></Demo>
    </div>
  ),
};

export const IconConfigurations: S = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
      <Demo caption="None (default)"><Button label="Check" /></Demo>
      <Demo caption="Leading · reinforces the verb"><Button variant="Secondary" label="Take a photo" leadingIcon="camera" /></Demo>
      <Demo caption="Trailing · next step"><Button label="Next" trailingIcon="arrow-right" /></Demo>
    </div>
  ),
};

/** Pressed and Focus are shown with their tokens applied statically (touch-down and :focus-visible in real use). */
export const States: S = {
  parameters: { controls: { disable: true } },
  render: () => {
    const pressed = (v: string) => ({ background: `var(--color-${v})` });
    return (
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, auto)', gap: 16, justifyContent: 'start' }}>
        {([['Primary', 'Default'], ['Primary', 'Inverse'], ['Secondary', 'Default'], ['Secondary', 'Inverse'], ['Tertiary', 'Default'], ['Tertiary', 'Inverse']] as const).map(([v, a]) => {
          const brand = a === 'Inverse';
          const pt = { Primary: brand ? 'action-on-brand-bg-pressed' : 'action-primary-bg-pressed', Secondary: brand ? 'action-secondary-inverse-bg-pressed' : 'action-secondary-bg-pressed', Tertiary: brand ? 'action-tertiary-inverse-bg-pressed' : 'action-tertiary-bg-pressed' }[v];
          return (
            <div key={v + a} style={{ display: 'contents' }}>
              <Demo brand={brand} caption={`${v} · ${a}`}><Button variant={v} appearance={a} label="Next" /></Demo>
              <Demo brand={brand} caption="Pressed"><Button variant={v} appearance={a} label="Next" style={pressed(pt)} /></Demo>
              <Demo brand={brand} caption="Focus (keyboard)"><Button variant={v} appearance={a} label="Next" style={{ outline: `2px solid var(--color-${brand ? 'text-on-brand' : 'border-focus'})`, outlineOffset: 2 }} /></Demo>
              <Demo brand={brand} caption="Disabled"><Button variant={v} appearance={a} label="Next" disabled /></Demo>
              <Demo brand={brand} caption="Loading"><Button variant={v} appearance={a} label="Next" loading /></Demo>
            </div>
          );
        })}
      </div>
    );
  },
};

export const Groups: S = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'flex-start' }}>
      <div className="dd-doc__stage-col"><div className="dd-doc__phone"><div className="dd-doc__phone-body">Lesson result</div><CTAZone primaryLabel="Next lesson" secondaryLabel="Save" /></div><div className="dd-doc__caption">CTA Zone · Secondary left, Primary right</div></div>
      <div className="dd-doc__stage-col"><div className="dd-doc__phone dd-doc__phone--brand"><div className="dd-doc__phone-body">Onboarding</div><CTAZone tone="On Brand" primaryLabel="Let's go!" /></div><div className="dd-doc__caption">Brand screen · Primary Inverse</div></div>
    </div>
  ),
};

/* ---------- Do / Don't: each verdict comes from validateTree, the same lint the AI pipeline runs ---------- */
interface Case { title: string; rule: string; good: UITree; bad: UITree; goodView: React.ReactNode; badView: React.ReactNode; brandGood?: boolean; brandBad?: boolean }
const brandStep = (tone: 'Light' | 'On Brand'): UITree => ({ template: 'Onboarding Step - Brand', fixed: { 'CTA Zone': { Tone: tone, 'Primary action': { Label: "Let's go!" } } }, slots: { Illustration: [{ slot: 'mascot' }] } });
const quiz = (tone: 'Light' | 'On Brand', extra: UINode[] = []): UITree => ({ ...examples.quizExample, fixed: { ...examples.quizExample.fixed, 'CTA Zone': { Tone: tone, 'Primary action': { Label: 'Check' } } }, slots: { Question: [...examples.quizExample.slots!.Question, ...extra] } });
const section = (label: string): UITree => ({ template: 'Tab Root', slots: { Sections: [{ component: 'Button', props: { Type: 'Tertiary', Label: label } }] } });

const CASES: Case[] = [
  { title: 'Light screen', rule: 'button-surface', good: quiz('Light'), bad: quiz('On Brand'), goodView: <CTAZone primaryLabel="Check" />, badView: <CTAZone tone="On Brand" primaryLabel="Check" /> },
  { title: 'Brand screen', rule: 'button-surface', good: brandStep('On Brand'), bad: brandStep('Light'), goodView: <CTAZone tone="On Brand" primaryLabel="Let's go!" />, badView: <CTAZone primaryLabel="Let's go!" />, brandGood: true, brandBad: true },
  { title: 'One main CTA', rule: 'one-main-cta', good: quiz('Light'), bad: quiz('Light', [{ component: 'Button', props: { Type: 'Primary', Label: 'Skip' } }]), goodView: <><div style={{ padding: '0 20px' }}><Button variant="Tertiary" label="Skip" /></div><CTAZone primaryLabel="Check" /></>, badView: <><div style={{ padding: '0 20px' }}><Button label="Skip" fullWidth /></div><CTAZone primaryLabel="Check" /></> },
  { title: 'Label length', rule: 'kid-copy', good: section('See all'), bad: section('Go to the next lesson now'), goodView: <div style={{ padding: 20 }}><Button variant="Tertiary" label="See all" /></div>, badView: <div style={{ padding: 20 }}><Button variant="Tertiary" label="Go to the next lesson now" /></div> },
];

function Verdict({ tree, rule, expectPass }: { tree: UITree; rule: string; expectPass: boolean }) {
  const hit = validateTree(tree).issues.find((i) => i.rule === rule);
  const pass = !hit;
  return (
    <div className={`dd-doc__verdict dd-doc__verdict--${pass ? 'do' : 'dont'}`}>
      <Icon name={pass ? 'check' : 'close'} size={16} />
      <span>{pass ? `validateTree: passes ${rule}` : `${hit.level} · ${rule}: ${hit.message}`}{pass !== expectPass && ' (unexpected!)'}</span>
    </div>
  );
}

export const DoAndDont: S = {
  parameters: { controls: { disable: true } },
  name: "Do & Don't (live lint)",
  render: () => (
    <div style={{ display: 'grid', gap: 24 }}>
      {CASES.map((c) => (
        <div key={c.title}>
          <div className="dd-doc__h3" style={{ marginTop: 0 }}>{c.title}</div>
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            <div className={`dd-doc__phone ${c.brandGood ? 'dd-doc__phone--brand' : ''}`}><div className="dd-doc__phone-body" style={{ height: 70 }}>Do</div>{c.goodView}<Verdict tree={c.good} rule={c.rule} expectPass /></div>
            <div className={`dd-doc__phone ${c.brandBad ? 'dd-doc__phone--brand' : ''}`}><div className="dd-doc__phone-body" style={{ height: 70 }}>Don't</div>{c.badView}<Verdict tree={c.bad} rule={c.rule} expectPass={false} /></div>
          </div>
        </div>
      ))}
    </div>
  ),
};
