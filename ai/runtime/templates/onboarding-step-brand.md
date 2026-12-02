<!-- GENERATED -->
## Template: Onboarding Step - Brand
Use: Intro / welcome steps on brand blue. Background: bg/brand.
How to fill it:
- Title display/lg ≤ 2 lines; body ≤ 1 sentence.
- Illustration: mascot placeholder. CTA Zone Tone On Brand (Primary Inverse): 'Next' / 'Let's go!' (next_step). Skip = skip_onboarding.
Actions (the only things buttons and cards may do here; put {"id","params"} in "action"):
- next_step: Next onboarding step
- skip_onboarding: Skip the intro steps
- go_back: Previous screen
Example (valid; adapt to the context, never copy its data):
{"template":"Onboarding Step - Brand","fixed":{"Progress Bar":{"Value":33},"Title & Body":{"Title":"Hi! I'm Banana","Body":"I will draw with you every day."},"CTA Zone":{"Actions":"Single","Tone":"On Brand","Primary action":{"Label":"Let's go!","action":{"id":"next_step"}}}},"slots":{"Illustration":[{"slot":"mascot","alt":"Banana waving hello"}]}}
Fixed regions (set props via "fixed"): Step bar: Icon Button Primary Inverse + Progress Bar S + Tertiary Inverse Skip · CTA Zone {"Actions":"Single","Tone":"On Brand"}
Slots:
- Title & Body (required): accepts text display/lg text/on-brand | text body/lg text/on-brand
- Illustration (required, 1..n items): accepts mascot | Magic Eye plate | Chip (wrap)

# Components you may use on this screen

### CTA Zone (pattern)
Props: Actions: Single|Double · Tone: Light|On Brand
Exposed: Primary action, Secondary action
Rules: Exactly one per non-tab-root screen, pinned bottom · Tone follows background: Light→Primary blue, On Brand→Primary Inverse (black) · Double only for a real alternative

### Button
Text button: trigger an action. Icon-only actions use Icon Button; canvas tools use Tool Button.
Props: Label: text · Leading icon: bool · Trailing icon: bool · Leading glyph: Icon/<name> · Trailing glyph: Icon/<name> · Type: Primary|Secondary|Tertiary|Social (=Primary) · Appearance: Default|Inverse (=Default) · Size: L|M (=L) · State: Default|Pressed|Disabled|Loading (=Default)
Not for: Choosing among options (answers, topics, moods) → Answer Option or Chip; Icon-only actions (back, close, share, download) → Icon Button (same Type and Appearance names); Drawing tools, Magic Lens, Ask Banana (acting on the drawing) → Tool Button; Opening a lesson or stage → Lesson Card; Settings rows that open a sub-page → List Row (Trailing=Chevron)
- Primary: The ONE main action of the layer: Next, Submit, Check, Next lesson, Sign up. Inverse: the main action on a bg/brand screen (onboarding, Magic Eye test, Status - Error). Avoid: A second Primary on the same layer. Default on bg/brand (blue on blue), Inverse on light screens. Size M for a kid-facing main action.
- Secondary: A real alternative next to the main CTA: Leave, Try again, Save. Avoid: Being the only button at a decision point: promote it to Primary. More than one Secondary next to the main CTA.
- Tertiary: Low-priority, skippable actions: Skip, See all, Cancel, Forgot password? Avoid: The main action: too little weight for kids to find. Destructive or account actions in kid areas.
- Social: Continue with Apple / Google inside the parent Auth Form pattern. Avoid: Kid-facing screens. Recoloring the logo or using it as decoration. Appearance Inverse.
Sizes: L = Every kid-facing button and every main CTA (CTA Zone, Dialog). Default. | M = Parent areas (Settings, account), inline actions inside cards. Never the kid-facing main CTA.
Rules: Exactly one Primary (any Appearance) per layer; 0 allowed on tab roots. · Appearance follows the surface: Default on light, Inverse only on bg/brand. · Social only in parent areas (Auth Form, Settings) and only with Appearance Default. · AI output uses State Default or Disabled; Pressed and Loading are set by the app at runtime. · Main CTAs use Size L outside parent areas (Settings). · Label ≤ 3 words and ≤ 24 characters. · At most one icon (leading OR trailing). · Icons only from the 33-icon set. · Type ∈ Primary | Secondary | Tertiary | Social; Appearance ∈ Default | Inverse; Size ∈ L | M; State ∈ Default | Pressed | Disabled | Loading. · Never use Button for picking options; use Answer Option or Chip. · A disabled button has a visible reason nearby (helper text or instruction). · Destructive actions (delete drawing, log out, cancel plan) live only in parent areas and always go through Dialog Type=Confirm.
Labels: Verb first, ≤ 3 words: 'Next lesson', 'Let's go!', 'Check'. Good: Next, Check, Submit, Next lesson, Let's go!, Continue with Apple.

### Chip
Selectable pill for single/multi choice among short options.
Props: Label: text · Leading icon: bool · Leading glyph: Icon/<name> · Size: L|M (=L) · State: Default|Selected|Disabled (=Default)
Use: Short choices: moods, topics, filters. Wrap stack, one Size per group; set_mood / set_topic when the choice is saved.
Avoid: Actions (Button), labels nobody taps (Tag), quiz answers (Answer Option).
Rules: Selected shows a check, max 3 words.

### Step bar: Icon Button Primary Inverse + Progress Bar S + Tertiary Inverse Skip
