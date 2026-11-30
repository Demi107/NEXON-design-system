<!-- GENERATED -->
## Template: Tab Root
Use: Home, Lessons, Gallery, Me, Notifications (bottom-nav destinations). Background: bg/canvas.
Fixed regions (set props via "fixed"): Top Bar {"Type":"Large title"} · Bottom Nav {"position":"absolute bottom 28"}
Slots:
- Sections (required, 1..8 items): accepts Section Header | Card Grid | Streak Card | Chip | Search Bar | Lesson Card. Rules: 1–4 sections, gap space/6; add 100px bottom padding under Bottom Nav

# Components you may use on this screen

### Card Grid (pattern)
Props: Layout: Grid|List
Exposed: Header, Card 1, Card 2, Card 3, Card 4
Rules: Grid on Home/browse, List in search & lesson lists · Hue rotation violet→pink→lime→sky→peach→cream

### Section Header (pattern)
Props: Action: None|See all · Title: "text"
Exposed: Action
Rules: Title ≤ 3 words · Gap to content space/3; between sections space/6

### Bottom Nav
App navigation on tab-root screens.
Props: 
Use: Home, Lessons, Create (FAB), Gallery, Me
Don't: Showing during lessons, practice or fullscreen drawing · Icon-only items

### Chip
Selectable pill for single/multi choice among short options.
Props: Label: text · Leading icon: bool · Leading glyph: Icon/<name> · Size: L|M (=L) · State: Default|Selected|Disabled (=Default)
Use: Emotion check-in · Favourite topics · Filters / categories
Don't: Navigation or actions · Non-interactive labels (use Tag) · Random colors per chip

### Lesson Card
Entry point to a stage or lesson.
Props: Title: text · Meta: text · Layout: Vertical|Horizontal (=Vertical) · State: In progress|Locked|Completed (=In progress)
Use: Vertical: 2-col grid (170 wide) · Horizontal: list rows
Don't: Mixing hues inside one card · Opacity on locked text

### Search Bar
Search in Gallery, Lessons, chat history.
Props: Query: text · State: Empty|Typing (=Empty)
Use: Empty: placeholder · Typing: focus ring + Clear (48px) + Cancel
Don't: 16px clear icons · Placeholder as the only instruction for kids

### Streak Card
Daily goal / streak summary.
Props: Hue: text
Use: Stack vertically gap space/3 · One hue per goal type (Today=sky, Practice=pink, Vocabulary=lime)
Don't: Points without star icon · Body > 2 lines

### Top Bar
Screen header.
Props: Title: text · Show back: bool · Show action: bool · Type: Compact|Large title (=Compact)
Use: Compact: inner screens (back + title) · Large title: tab-root screens
Don't: Pairing with another header component · Titles >1 line
