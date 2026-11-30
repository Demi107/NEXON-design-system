<!-- GENERATED -->
## Template: Quiz
Use: Questions, tests (Magic Eye), vocabulary checks. Background: bg/canvas.
How to fill it:
- One Question Block. List: 2-4 answers; Grid: exactly 4 answers of 1-2 words.
- Exactly one option has Correct: true. Never show the result before Check.
- Progress label 'Question x of y' from context. CTA 'Check' (check_answer); after the last question 'Finish' (finish_quiz).
Actions (the only things buttons and cards may do here; put {"id","params"} in "action"):
- check_answer: Check the selected answer (Question Block reveals Correct/Incorrect)
- next_question: Go to the next question
- finish_quiz: Finish the quiz and show the result
- go_back: Previous screen
Example (valid; adapt to the context, never copy its data):
{"template":"Quiz","fixed":{"Top Bar":{"Title":"Magic Eye test"},"Progress Bar":{"Value":50,"Label":"Question 2 of 4"},"CTA Zone":{"Actions":"Single","Tone":"Light","Primary action":{"Label":"Check","action":{"id":"check_answer"}}}},"slots":{"Question":[{"pattern":"Question Block","props":{"Layout":"List","Question":"Which plane is red?"},"options":[{"Key":"A","Label":"The big one","State":"Default","Correct":true},{"Key":"B","Label":"The small one","State":"Default"},{"Key":"C","Label":"Both of them","State":"Default"}]}]}}
Fixed regions (set props via "fixed"): Top Bar {"Type":"Compact"} · Progress Bar {"Size":"M","Label":"Question x of y"} · CTA Zone {"Actions":"Single","Tone":"Light","Primary label":"Check → Next"}
Slots:
- Question (required): accepts Question Block

# Components you may use on this screen

### CTA Zone (pattern)
Props: Actions: Single|Double · Tone: Light|On Brand
Exposed: Primary action, Secondary action
Rules: Exactly one per non-tab-root screen, pinned bottom · Tone follows background: Light→Primary blue, On Brand→black button · Double only for a real alternative

### Question Block (pattern)
Props: Layout: List|Grid · Question: "text"
Exposed: Option A, Option B, Option C, Option D
Rules: List: 2–4 answers; Grid: exactly 4 very short answers · State flow Default→Selected→Correct/Incorrect, others Disabled

### Answer Option
Answer row in quizzes/tests with result feedback.
Props: Label: text · Key: text · Show key: bool · State: Default|Selected|Correct|Incorrect|Disabled (=Default)
Use: Lesson questions · Magic Eye test · Vocabulary
Don't: Color-only feedback · More than 4 options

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

### Progress Bar
Show completion.
Props: Label: text · Size: M|S (=M) · Value: 0|25|50|75|100 (=0)
Use: Lesson / question progress · Streak goals · Onboarding steps
Don't: 4px hairlines · M without a % or 'x of y' text

### Top Bar
Screen header.
Props: Title: text · Show back: bool · Show action: bool · Type: Compact|Large title (=Compact)
Use: Compact: inner screens (back + title) · Large title: tab-root screens
Don't: Pairing with another header component · Titles >1 line
