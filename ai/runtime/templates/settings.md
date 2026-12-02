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
