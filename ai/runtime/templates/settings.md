<!-- GENERATED -->
## Template: Settings
Use: Profile & settings (parent-facing). Background: bg/canvas.
Fixed regions (set props via "fixed"): Top Bar {"Type":"Compact"} · Profile row: Avatar L + name + Tag
Slots:
- Groups (required, 1..n items): accepts Section Header | List Row. Rules: 1–6 rows per group; destructive rows last

# Components you may use on this screen

### Section Header (pattern)
Props: Action: None|See all · Title: "text"
Exposed: Action
Rules: Title ≤ 3 words · Gap to content space/3; between sections space/6

### List Row
Settings / profile / notification row.
Props: Label: text · Leading icon: bool · Leading glyph: Icon/<name> · Trailing: Chevron|Toggle|None (=Chevron)
Use: Chevron: navigates · Toggle: instant setting · None: info
Don't: Rows shorter than 56

### Profile row: Avatar L + name + Tag

### Top Bar
Screen header.
Props: Title: text · Show back: bool · Show action: bool · Type: Compact|Large title (=Compact)
Use: Compact: inner screens (back + title) · Large title: tab-root screens
Don't: Pairing with another header component · Titles >1 line
