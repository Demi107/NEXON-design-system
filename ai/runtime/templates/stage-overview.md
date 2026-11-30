<!-- GENERATED -->
## Template: Stage Overview
Use: List of lessons inside one stage. Background: bg/canvas, scrolls.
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
