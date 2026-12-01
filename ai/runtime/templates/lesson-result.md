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
