<!-- GENERATED -->
## Template: Settings
Use: Profile & settings (parent-facing). Background: bg/canvas.
How to fill it:
- Parent-facing: adult tone, Size M buttons allowed.
- Groups: Section Header + List Rows. Toggles use toggle_setting, sub-pages use open_setting. Log out last, in its own group.
Actions (the only things buttons and cards may do here; put {"id","params"} in "action"):
- toggle_setting(key: magic_lens|music|sound): Turn a setting on/off
- open_setting(key: language|music|sound|parent): Open a settings sub-page
- log_out: Log out (app asks for confirmation; parent area only)
- go_back: Previous screen
Example (valid; adapt to the context, never copy its data):
{"template":"Settings","fixed":{"Top Bar":{"Title":"Settings"},"Profile":{"name":"Orion","level":"Lv. 2","initials":"OR"}},"slots":{"Groups":[{"pattern":"Section Header","props":{"Title":"Vision support","Action":"None"}},{"component":"List Row","props":{"Label":"Magic Lens mode","Trailing":"Toggle","Value":"On","Leading glyph":"Icon/magic-eye"},"action":{"id":"toggle_setting","params":{"key":"magic_lens"}}},{"pattern":"Section Header","props":{"Title":"General","Action":"None"}},{"component":"List Row","props":{"Label":"Language","Trailing":"Chevron","Leading glyph":"Icon/book"},"action":{"id":"open_setting","params":{"key":"language"}}},{"component":"List Row","props":{"Label":"Background music","Trailing":"Toggle","Value":"On","Leading glyph":"Icon/volume"},"action":{"id":"toggle_setting","params":{"key":"music"}}},{"component":"List Row","props":{"Label":"Log out","Trailing":"None"},"action":{"id":"log_out"}}]}}
Fixed regions (set props via "fixed"): Top Bar {"Type":"Compact"} · Profile row: Avatar L + name + Tag
Slots:
- Groups (required, 1..n items): accepts Section Header | List Row. Rules: 1-6 rows per group; destructive rows last

# Components you may use on this screen

### Section Header (pattern)
Props: Action: None|See all · Title: "text"
Exposed: Action
Rules: Title ≤ 3 words · Gap to content space/3; between sections space/6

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

### List Row
Settings / profile / notification row.
Props: Label: text · Leading icon: bool · Leading glyph: Icon/<name> · Trailing: Chevron|Toggle|None (=Chevron)
Use: Settings groups under Section Headers.
Avoid: Lessons, choices.
Rules: Toggle rows need Value On|Off from context; every row has an action.

### Profile row: Avatar L + name + Tag

### Top Bar
Screen header.
Props: Title: text · Show back: bool · Show action: bool · Type: Compact|Large title (=Compact)
Use: Fixed region: set Title (and Type).
Avoid: Long titles.
Rules: Title ≤ 3 words; names from context only.
