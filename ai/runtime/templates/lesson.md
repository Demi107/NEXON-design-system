<!-- GENERATED -->
## Template: Lesson
Use: Any lesson screen: tabs Tutorial / Practice / Vocabulary. Background: bg/canvas, scrolls.
How to fill it:
- Instruction: 1-2 sentences, body/lg, from lesson.goal. Emphasise the key words with text/brand only if needed.
- Activity depends on the selected tab: Tutorial → illustration placeholder (video player is a design gap) · Practice drawing → Practice Canvas + Tool Dock · Practice choose → Timer + Question Block Grid · Vocabulary → Tag with the word count + Chip wrap of lesson.vocabulary only.
- CTA by tab: Tutorial 'Let's practice' (start_practice) · Practice drawing 'Submit' (submit_drawing) · Practice choose 'Check' (check_answer) · Vocabulary 'Next' (next_lesson).
- Vocabulary Card goes in the overlay layer, only for a word the kid tapped.
Actions (the only things buttons and cards may do here; put {"id","params"} in "action"):
- start_practice: Switch the lesson to its Practice tab
- submit_drawing: Submit the canvas drawing for Banana's feedback
- check_answer: Check the selected answer (Question Block reveals Correct/Incorrect)
- next_question: Go to the next question
- next_lesson: Open the next lesson in the stage
- play_word(word: context vocabulary word): Play a vocabulary word aloud
- save_word(word: context vocabulary word): Save a vocabulary word
- ask_banana: Ask Banana for a hint about the current drawing
- toggle_magic_lens: Turn Magic Lens on/off
- go_back: Previous screen
Example (valid; adapt to the context, never copy its data):
{"template":"Lesson","fixed":{"Top Bar":{"Title":"Stage 1"},"Progress Bar":{"Value":25},"Lesson Picker":{"Title":"Lesson 2","Subtitle":"The Traffic Light"},"Tabs":{"items":["Tutorial","Practice","Vocabulary"],"selected":"Practice"},"CTA Zone":{"Actions":"Single","Tone":"Light","Primary action":{"Label":"Submit","action":{"id":"submit_drawing"}}}},"slots":{"Instruction":[{"text":"Draw a traffic light with three round lamps.","style":"body/lg"}],"Activity":[{"component":"Practice Canvas","props":{"Timer":"05:00"}},{"component":"Tool Dock","props":{"Mode":"Expanded"}}]}}
Fixed regions (set props via "fixed"): Top Bar {"Type":"Compact"} · Progress Bar {"Size":"S"} · Lesson Picker · Tabs {"note":"hide Tab 1 when a lesson has no tutorial"} · CTA Zone {"Actions":"Single","Tone":"Light","Primary label":"Submit | Check | Let’s practice"}
Slots:
- Instruction (required, 1..1 items): accepts text body/lg. Rules: 1-2 sentences; key words as text/brand underlined links → Vocabulary Card
- Activity (required, 1..3 items): accepts Practice Canvas + Tool Dock (Practice, drawing) | Timer + Question Block Layout=Grid (Practice, choose) | Video Player + caption (Tutorial) - COMPONENT MISSING | Tag (count) + Chip wrap Size=M (Vocabulary). Rules: exactly one activity type, decided by the selected Tab
Overlay layer (optional, "overlay"): Vocabulary Card (absolute, under the tapped word) | Modal Overlay Celebrate | Confirm (absolute 0,0; screen height fixed 852)

# Components you may use on this screen

### CTA Zone (pattern)
Props: Actions: Single|Double · Tone: Light|On Brand
Exposed: Primary action, Secondary action
Rules: Exactly one per non-tab-root screen, pinned bottom · Tone follows background: Light→Primary blue, On Brand→Primary Inverse (black) · Double only for a real alternative

### Modal Overlay (pattern)
Props: Type: Celebrate|Confirm
Exposed: Dialog
Rules: Top layer of the screen, absolute 0,0; screen height fixed 852 · Tap-outside dismiss only for Celebrate · Scrim is a separate 50%-opacity layer (variable-bound fill opacity does not reach instances)

### Question Block (pattern)
Props: Layout: List|Grid · Question: "text"
Exposed: Option A, Option B, Option C, Option D
Rules: List: 2-4 answers; Grid: exactly 4 very short answers · State flow Default→Selected→Correct/Incorrect, others Disabled

### Answer Option
Answer row in quizzes/tests with result feedback.
Props: Label: text · Key: text · Show key: bool · State: Default|Selected|Correct|Incorrect|Disabled (=Default)
Use: Only inside Question Block options.
Avoid: Free placement; more than one Correct.
Rules: Exactly one Correct: true. · Grid = 4 options, List = 2-4. · State Default only.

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

### Chip
Selectable pill for single/multi choice among short options.
Props: Label: text · Leading icon: bool · Leading glyph: Icon/<name> · Size: L|M (=L) · State: Default|Selected|Disabled (=Default)
Use: Short choices: moods, topics, filters. Wrap stack, one Size per group; set_mood / set_topic when the choice is saved.
Avoid: Actions (Button), labels nobody taps (Tag), quiz answers (Answer Option).
Rules: Selected shows a check, max 3 words.

### Dialog
Modal for celebration or confirmation.
Props: Title: text · Body: text · Type: Celebrate|Confirm (=Celebrate)
Use: Overlay layer via Modal Overlay only.
Avoid: Dialogs in slots; destructive Primary.
Rules: Title ≤ 5 words, body ≤ 2 lines.

### Lesson Picker
Lesson header that opens a lesson menu.
Props: Title: text · Subtitle: text · State: Closed|Open (=Closed)
Use: Lesson fixed region.
Avoid: Invented titles.
Rules: Subtitle = context lesson title.

### Practice Canvas
Drawing surface inside a lesson.
Props: Artwork slot: text
Use: Lesson Activity, Practice tab, followed by Tool Dock.
Avoid: Other tabs.

### Progress Bar
Show completion.
Props: Label: text · Size: M|S (=M) · Value: 0|25|50|75|100 (=0)
Use: Fixed region in Lesson, Quiz, onboarding; Progress on cards.
Avoid: Invented numbers.
Rules: Number 0-100 from the context.

### Tabs
Switch views within one screen (Tutorial / Practice / Vocabulary).
Props: 
Use: Lesson views: items + selected label.
Avoid: Filters or navigation.
Rules: 2-4 one-word items. · Activity and CTA must match the selected tab.

### Tag
Non-interactive label for level, status, counts, category.
Props: Label: text · Leading icon: bool · Leading glyph: Icon/<name> · Tone: Neutral|Brand|Violet|Pink|Lime|Sky|Peach|Success|Warning|Error|Inverse (=Neutral) · Size: M|S (=M)
Use: Status and meta on cards and result stats.
Avoid: Making tags tappable; >2 per card.
Rules: Tone by meaning; category tag hue = card hue.

### Timer
Countdown for practice/test. Display only.
Props: Time: text · State: Running|Low time|Time's up (=Running)
Use: Fixed Timer region; Practice Canvas Timer prop.
Avoid: Timers on free draw.
Rules: Time mm:ss; State from the app.

### Tool Dock
Color row + tool row for drawing.
Props: Mode: Expanded|Collapsed (=Expanded)
Use: Lesson Activity after Practice Canvas (Practice tab).
Avoid: Other tabs.
Rules: Mode Expanded in lessons.

### Top Bar
Screen header.
Props: Title: text · Show back: bool · Show action: bool · Type: Compact|Large title (=Compact)
Use: Fixed region: set Title (and Type).
Avoid: Long titles.
Rules: Title ≤ 3 words; names from context only.

### Vocabulary Card
Word card popping from a tapped word in a lesson.
Props: Word: text · Part of speech: text · Definition: text · IPA: text · State: Default|Saved (=Default)
Use: Overlay layer, words from lesson vocabulary.
Avoid: Slots; words not in the lesson.
Rules: Definition ≤ 15 kid words.
