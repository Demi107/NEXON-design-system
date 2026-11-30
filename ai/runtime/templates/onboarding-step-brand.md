<!-- GENERATED -->
## Template: Onboarding Step - Brand
Use: Intro / welcome steps on brand blue. Background: bg/brand.
How to fill it:
- Title display/lg ≤ 2 lines; body ≤ 1 sentence.
- Illustration: mascot placeholder. CTA On Brand: 'Next' / 'Let's go!' (next_step). Skip = skip_onboarding.
Actions (the only things buttons and cards may do here; put {"id","params"} in "action"):
- next_step: Next onboarding step
- skip_onboarding: Skip the intro steps
- go_back: Previous screen
Example (valid; adapt to the context, never copy its data):
{"template":"Onboarding Step - Brand","fixed":{"Progress Bar":{"Value":33},"Title & Body":{"Title":"Hi! I'm Banana","Body":"I will draw with you every day."},"CTA Zone":{"Actions":"Single","Tone":"On Brand","Primary action":{"Label":"Let's go!","action":{"id":"next_step"}}}},"slots":{"Illustration":[{"slot":"mascot","alt":"Banana waving hello"}]}}
Fixed regions (set props via "fixed"): Step bar: Icon Button On Brand + Progress Bar S + Ghost Skip · CTA Zone {"Actions":"Single","Tone":"On Brand"}
Slots:
- Title & Body (required): accepts text display/lg text/on-brand | text body/lg text/on-brand
- Illustration (required, 1..n items): accepts mascot | Magic Eye plate | Chip (wrap)

# Components you may use on this screen

### CTA Zone (pattern)
Props: Actions: Single|Double · Tone: Light|On Brand
Exposed: Primary action, Secondary action
Rules: Exactly one per non-tab-root screen, pinned bottom · Tone follows background: Light→Primary blue, On Brand→black button · Double only for a real alternative

### Button
Trigger an action. The only button component.
Props: Label: text · Leading icon: bool · Trailing icon: bool · Leading glyph: Icon/<name> · Trailing glyph: Icon/<name> · Variant: Primary|On Brand|Secondary|Ghost (=Primary) · Size: L|M (=L) · State: Default|Pressed|Disabled (=Default)
Not for: Choosing among options (answers, topics, moods) → Answer Option or Chip; Icon-only actions (back, close, more) → Icon Button; Drawing tools, Magic Lens, Ask Banana → Tool Button; Opening a lesson or stage → Lesson Card; Settings rows that open a sub-page → List Row (Trailing=Chevron)
- Primary: The ONE main action of the screen layer on a light background: Next, Submit, Check, Next lesson, Sign up. Avoid: A second Primary or an On Brand on the same layer. Any brand-blue background (blue on blue): use On Brand. Size M for a kid-facing main action.
- On Brand: The ONE main action on a bg/brand screen: onboarding steps, Magic Eye test, topic picker on blue, Status - Error. Avoid: Light backgrounds: it reads as a heavy black block and breaks the brand. Using it as a 'dark mode' Primary.
- Secondary: An alternative next to the main CTA: Save, Back, Leave. Sign-in providers with a leading logo: Continue with Apple / Google (Auth Form). Avoid: Being the only button at a decision point: promote it to Primary. Stacking more than one Secondary next to the main CTA.
- Ghost: Low-priority, skippable actions: Skip, Forgot password?, See all. Avoid: The main action: too little weight for kids to find. Destructive or account actions in kid areas.
Sizes: L = Every kid-facing button and every main CTA (CTA Zone, Dialog). Default. | M = Parent areas (Settings, account), inline actions inside cards. Never the kid-facing main CTA.
Rules: Exactly one main CTA (Primary or On Brand) per layer; 0 allowed on tab roots. · Primary never on bg/brand; On Brand only on bg/brand. · Main CTAs use Size L outside parent areas (Settings). · Label ≤ 3 words and ≤ 24 characters. · At most one icon (leading OR trailing). · Icons only from the 33-icon set. · Variant ∈ Primary | On Brand | Secondary | Ghost; Size ∈ L | M. · Never use Button for picking options; use Answer Option or Chip. · A disabled button has a visible reason nearby (helper text or instruction). · Destructive actions (delete drawing, log out, cancel plan) live only in parent areas and always go through Dialog Type=Confirm.
Labels: Verb first, ≤ 3 words: 'Next lesson', 'Let's go!', 'Check'. Good: Next, Check, Submit, Next lesson, Let's go!, Continue with Apple.

### Chip
Selectable pill for single/multi choice among short options.
Props: Label: text · Leading icon: bool · Leading glyph: Icon/<name> · Size: L|M (=L) · State: Default|Selected|Disabled (=Default)
Use: Emotion check-in · Favourite topics · Filters / categories
Don't: Navigation or actions · Non-interactive labels (use Tag) · Random colors per chip

### Step bar: Icon Button On Brand + Progress Bar S + Ghost Skip
