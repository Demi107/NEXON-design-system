<!-- GENERATED -->
## Template: Lesson Result
Use: After submitting a drawing (Completed works). Background: bg/canvas.
How to fill it:
- Artwork: the submitted drawing (placeholder with src from context).
- Feedback: one Chat Bubble Sender=AI. Pattern notice → praise effort or a specific detail → one next step. ≤ 3 sentences.
- Time and points come from context only. CTA is fixed: Save (save_artwork) · Next lesson (next_lesson).
Actions (the only things buttons and cards may do here; put {"id","params"} in "action"):
- save_artwork: Save the drawing to Gallery
- next_lesson: Open the next lesson in the stage
- go_back: Previous screen
Example (valid; adapt to the context, never copy its data):
{"template":"Lesson Result","fixed":{"Top Bar":{"Title":"Completed works"},"Title":{"text":"Great job, Orion!"},"Stats":{"time":"04:12","points":30}},"slots":{"Artwork":[{"slot":"artwork","alt":"Orion's traffic light drawing","height":300}],"Feedback":[{"component":"Chat Bubble","props":{"Sender":"AI","Message":"I see a bright red lamp at the top! Next time, try making all three circles the same size."}}]}}
Fixed regions (set props via "fixed"): Top Bar {"Type":"Compact"} · Title text display/md centered "\"Great job, {name}!\"" · Stats: Tag Violet time + Tag Warning points(star) · CTA Zone {"Actions":"Double","Secondary":"Save","Primary":"Next lesson"}
Slots:
- Artwork (required, 1..1 items): accepts image of the kid’s drawing on accent/cream/bg, radius/xl, 280-340 tall
- Feedback (required, 1..1 items): accepts Chat Bubble Sender=AI. Rules: 1-2 encouraging sentences + 1 concrete tip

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

### Chat Bubble
Message in Banana Chat (AI drawing buddy).
Props: Message: text · Sender: Kid|AI|AI thinking (=Kid)
Use: Kid: right, pink · AI: left with avatar + name · AI thinking: streaming placeholder
Don't: Raw markdown · Bubbles wider than 75%

### Stats: Tag Violet time + Tag Warning points(star)

### Title text display/md centered

### Top Bar
Screen header.
Props: Title: text · Show back: bool · Show action: bool · Type: Compact|Large title (=Compact)
Use: Compact: inner screens (back + title) · Large title: tab-root screens
Don't: Pairing with another header component · Titles >1 line
