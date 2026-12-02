<!-- GENERATED -->
## Template: Chat
Use: Banana Chat (AI drawing buddy). Background: bg/canvas.
How to fill it:
- Messages: copy the conversation from context unchanged, then add one Chat Bubble Sender=AI (or AI thinking while waiting).
- AI reply ≤ 3 short sentences, or a numbered list of ≤ 5 drawing steps of ≤ 12 words each.
- Stay on drawing and lesson topics; redirect anything else per the safety rules.
Actions (the only things buttons and cards may do here; put {"id","params"} in "action"):
- open_lesson(lessonId: context id): Open a lesson (app shows a hint if it is locked)
- start_free_draw: Open the free-draw canvas
- go_back: Previous screen
Example (valid; adapt to the context, never copy its data):
{"template":"Chat","fixed":{"Top Bar":{"Title":"Banana Chat"}},"slots":{"Messages":[{"component":"Chat Bubble","props":{"Sender":"Kid","Message":"How do I draw a moon?"}},{"component":"Chat Bubble","props":{"Sender":"AI","Message":"Start with a big yellow circle. Then add a few gray spots for craters!"}}]}}
Fixed regions (set props via "fixed"): Top Bar {"Type":"Compact","Title":"Banana Chat"} · Chat Composer
Slots:
- Messages (required): accepts Chat Bubble. Rules: newest at bottom; stream into Sender=AI thinking, then switch to AI

# Components you may use on this screen

### Chat Composer (pattern)
Props: State: Empty|Typing · Message: "text"
Rules: Voice-first: Empty shows mic · Replaces CTA Zone on Chat screens

### Chat Bubble
Message in Banana Chat (AI drawing buddy).
Props: Message: text · Sender: Kid|AI|AI thinking (=Kid)
Use: Chat Messages; Lesson Result Feedback (Sender=AI).
Avoid: Generating Kid messages; links; >3 sentences.
Rules: Notice, praise a detail, one next step.

### Icon Button
Circular icon-only action (familiar icons only).
Props: Icon: Icon/<name> · Label: text · Type: Primary|Secondary|Tertiary|Overlay (=Primary) · Appearance: Default|Inverse (=Default) · Size: L|M (=L) · State: Default|Pressed|Disabled|Loading (=Default)
Use: Icon-only familiar actions (back, close, share, download, play). Comes inside Top Bar, Chat Composer, Bottom Nav.
Avoid: Free placement in slots; unfamiliar icons.
Rules: Primary Inverse M = brand back button. · Overlay only on photos/artwork.

### Input
Single-line text entry with persistent label.
Props: Label: text · Value: text · Helper: text · Show helper: bool · Error message: text · Trailing icon: bool · Trailing glyph: Icon/<name> · State: Default|Filled|Focus|Error|Disabled (=Default)
Use: Only through Auth Form and Chat Composer.
Avoid: Placing Input in slots; asking kids for personal info.
Rules: Visible label, friendly error text.

### Top Bar
Screen header.
Props: Title: text · Show back: bool · Show action: bool · Type: Compact|Large title (=Compact)
Use: Fixed region: set Title (and Type).
Avoid: Long titles.
Rules: Title ≤ 3 words; names from context only.
