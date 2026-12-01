<!-- GENERATED -->
## Template: Tab Root
Use: Home, Lessons, Gallery, Me, Notifications (bottom-nav destinations). Background: bg/canvas.
How to fill it:
- Home order: mood check-in (Section Header + Chip wrap with set_mood) → one suggestion (Streak Card to open_streak, or a Lesson Card to continue) → stages (Card Grid, hue rotation, open_stage).
- Lessons tab: one Card Grid of stages from context. Gallery tab: Card Grid of artworks (open_artwork); with no artworks use the Status - Empty template instead.
- No main CTA on tab roots; every card opens something.
- At most 4 sections. Only show stages, lessons and artworks that exist in the context.
Actions (the only things buttons and cards may do here; put {"id","params"} in "action"):
- set_mood(mood: happy|bored|funny|confused|sleepy|excited): Record today's mood check-in
- open_stage(stageId: context id): Open a stage's lesson list
- open_lesson(lessonId: context id): Open a lesson (app shows a hint if it is locked)
- open_streak: Open My Streak
- open_gallery: Open Gallery
- open_artwork(artworkId: context id): Open one saved drawing
- open_chat: Open Banana Chat
- open_tales: Open Dooodle Tales
- start_assessment: Start the level assessment quiz
- start_free_draw: Open the free-draw canvas
Example (valid; adapt to the context, never copy its data):
{"template":"Tab Root","fixed":{"Top Bar":{"Title":"Hi Orion!"},"Bottom Nav":{"active":"Home"}},"slots":{"Sections":[{"pattern":"Section Header","props":{"Title":"How are you today?","Action":"None"}},{"stack":"wrap","gap":"space/2","children":[{"component":"Chip","props":{"Size":"M","State":"Selected","Label":"Happy"},"action":{"id":"set_mood","params":{"mood":"happy"}}},{"component":"Chip","props":{"Size":"M","State":"Default","Label":"Bored"},"action":{"id":"set_mood","params":{"mood":"bored"}}},{"component":"Chip","props":{"Size":"M","State":"Default","Label":"Funny"},"action":{"id":"set_mood","params":{"mood":"funny"}}},{"component":"Chip","props":{"Size":"M","State":"Default","Label":"Confused"},"action":{"id":"set_mood","params":{"mood":"confused"}}}]},{"component":"Streak Card","props":{"Title":"Today","Value":"60%","Progress":60,"Body":"Two lessons left. You can do it!","Time left":"3h left","Points":20,"Hue":"accent/sky"},"action":{"id":"open_streak"}},{"pattern":"Card Grid","props":{"Title":"Your stages","Layout":"Grid"},"cards":[{"Title":"Play with shapes","Meta":"Lessons 1-10","State":"Completed","hue":"violet","action":{"id":"open_stage","params":{"stageId":"stage-1"}},"Label":"Stage 1"},{"Title":"Color logic","Meta":"Lessons 1-11","State":"In progress","hue":"pink","Progress":40,"action":{"id":"open_stage","params":{"stageId":"stage-2"}},"Label":"Stage 2"},{"Title":"Value & depth","Meta":"Lessons 1-20","State":"Locked","hue":"lime","action":{"id":"open_stage","params":{"stageId":"stage-3"}},"Label":"Stage 3"},{"Title":"Style & creativity","Meta":"Lessons 1-28","State":"Locked","hue":"sky","action":{"id":"open_stage","params":{"stageId":"stage-4"}},"Label":"Stage 4"}]}]}}
Fixed regions (set props via "fixed"): Top Bar {"Type":"Large title"} · Bottom Nav {"position":"absolute bottom 28"}
Slots:
- Sections (required, 1..8 items): accepts Section Header | Card Grid | Streak Card | Chip | Search Bar | Lesson Card. Rules: 1-4 sections, gap space/6; add 100px bottom padding under Bottom Nav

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
