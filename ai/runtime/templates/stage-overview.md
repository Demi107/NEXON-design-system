<!-- GENERATED -->
## Template: Stage Overview
Use: List of lessons inside one stage. Background: bg/canvas, scrolls.
How to fill it:
- Lessons slot: one Lesson Card (Layout=Vertical) per lesson of the stage from context, in order (the slot lays them out 2 per row).
- All cards use the stage hue. State from context (Completed / In progress / Locked); Progress only for In progress.
- Card titles are the lesson titles from context, unchanged; Meta 'Lesson n'.
Actions (the only things buttons and cards may do here; put {"id","params"} in "action"):
- open_lesson(lessonId: context id): Open a lesson (app shows a hint if it is locked)
- go_back: Previous screen
Example (valid; adapt to the context, never copy its data):
{"template":"Stage Overview","fixed":{"Top Bar":{"Title":"Stage 1"},"Tag":{"Label":"Play with shapes","hue":"violet"},"Progress":{"done":2,"total":10}},"slots":{"Lessons":[{"component":"Lesson Card","props":{"Title":"The Fruit Garden","Meta":"Lesson 1","State":"Completed","Layout":"Vertical","hue":"violet"},"action":{"id":"open_lesson","params":{"lessonId":"1-1"}}},{"component":"Lesson Card","props":{"Title":"The Traffic Light","Meta":"Lesson 2","State":"Completed","Layout":"Vertical","hue":"violet"},"action":{"id":"open_lesson","params":{"lessonId":"1-2"}}},{"component":"Lesson Card","props":{"Title":"The Rocket","Meta":"Lesson 3","State":"In progress","Layout":"Vertical","hue":"violet","Progress":30},"action":{"id":"open_lesson","params":{"lessonId":"1-3"}}},{"component":"Lesson Card","props":{"Title":"The Castle","Meta":"Lesson 4","State":"Locked","Layout":"Vertical","hue":"violet"},"action":{"id":"open_lesson","params":{"lessonId":"1-4"}}}]}}
Fixed regions (set props via "fixed"): Top Bar {"Type":"Compact","Title":"Stage n"} · Tag {"Tone":"stage hue","Label":"stage name"} · Progress Bar {"Size":"M","Label":"x of y lessons done"}
Slots:
- Lessons (required, 1..n items): accepts Lesson Card (Layout=Vertical). Rules: 2-column wrap 170.5 + 12 + 170.5; all cards use the stage hue; Locked cards stay visible, in order

# Components you may use on this screen

### Lesson Card
Entry point to a stage or lesson.
Props: Title: text · Meta: text · Layout: Vertical|Horizontal (=Vertical) · State: In progress|Locked|Completed (=In progress)
Use: Vertical: 2-col grid (170 wide) · Horizontal: list rows
Don't: Mixing hues inside one card · Opacity on locked text

### Progress Bar
Show completion.
Props: Label: text · Size: M|S (=M) · Value: 0|25|50|75|100 (=0)
Use: Lesson / question progress · Streak goals · Onboarding steps
Don't: 4px hairlines · M without a % or 'x of y' text

### Tag
Non-interactive label for level, status, counts, category.
Props: Label: text · Leading icon: bool · Leading glyph: Icon/<name> · Tone: Neutral|Brand|Violet|Pink|Lime|Sky|Peach|Success|Warning|Error|Inverse (=Neutral) · Size: M|S (=M)
Use: Brand: level/info · Success: completed · Warning: streak/attention · Error: missed · Neutral: meta · Violet/Pink/Lime/Sky/Peach: category code matching the card hue · Inverse: on photos
Don't: Making it tappable · Text <14px · More than 2 per card

### Top Bar
Screen header.
Props: Title: text · Show back: bool · Show action: bool · Type: Compact|Large title (=Compact)
Use: Compact: inner screens (back + title) · Large title: tab-root screens
Don't: Pairing with another header component · Titles >1 line
