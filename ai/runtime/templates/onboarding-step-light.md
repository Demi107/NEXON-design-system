<!-- GENERATED -->
## Template: Onboarding Step - Light
Use: Onboarding steps that need content contrast (topic picker, language). Background: bg/canvas.
How to fill it:
- Topics: Chip wrap of 6-8 topics from context, each with set_topic. Language: one List Row per locale in context, each with set_language.
- CTA 'Next' (next_step); disabled until a choice is made, and the body says so.
Actions (the only things buttons and cards may do here; put {"id","params"} in "action"):
- set_topic(topic: context topic): Toggle a favourite topic
- set_language(locale: context locale code): Choose the app language
- next_step: Next onboarding step
- skip_onboarding: Skip the intro steps
- go_back: Previous screen
Example (valid; adapt to the context, never copy its data):
{"template":"Onboarding Step - Light","fixed":{"Progress Bar":{"Value":66},"Title & Body":{"Title":"What do you love?","Body":"Pick three things to draw."},"CTA Zone":{"Actions":"Single","Tone":"Light","Primary action":{"Label":"Next","action":{"id":"next_step"}}}},"slots":{"Illustration":[{"stack":"wrap","gap":"space/2","children":[{"component":"Chip","props":{"Label":"Animals","State":"Selected"},"action":{"id":"set_topic","params":{"topic":"animals"}}},{"component":"Chip","props":{"Label":"Space","State":"Selected"},"action":{"id":"set_topic","params":{"topic":"space"}}},{"component":"Chip","props":{"Label":"Cars","State":"Default"},"action":{"id":"set_topic","params":{"topic":"cars"}}},{"component":"Chip","props":{"Label":"Robots","State":"Default"},"action":{"id":"set_topic","params":{"topic":"robots"}}},{"component":"Chip","props":{"Label":"Food","State":"Default"},"action":{"id":"set_topic","params":{"topic":"food"}}},{"component":"Chip","props":{"Label":"Castles","State":"Default"},"action":{"id":"set_topic","params":{"topic":"castles"}}}]}]}}
Fixed regions (set props via "fixed"): Step bar · CTA Zone {"Actions":"Single","Tone":"Light"}
Slots:
- Title & Body (required): accepts text display/lg | text body/lg
- Illustration (required, 1..n items): accepts mascot | Chip (wrap) | List Row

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

### List Row
Settings / profile / notification row.
Props: Label: text · Leading icon: bool · Leading glyph: Icon/<name> · Trailing: Chevron|Toggle|None (=Chevron)
Use: Chevron: navigates · Toggle: instant setting · None: info
Don't: Rows shorter than 56

### Step bar
