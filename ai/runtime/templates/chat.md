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
Use: Kid: right, pink · AI: left with avatar + name · AI thinking: streaming placeholder
Don't: Raw markdown · Bubbles wider than 75%

### Icon Button
Circular icon-only action.
Props: Icon: Icon/<name> · Variant: Primary|On Brand|Secondary|Ghost (=Primary) · Size: L|M (=L) · State: Default|Disabled (=Default)
Use: Primary (blue) L: Create FAB / main icon action · On Brand (black) M: back/next & Top Bar back; any icon action on bg/brand · Secondary: drawing tools (camera, zoom) · Ghost: bell/search in Top Bar
Don't: Icon-only for unfamiliar actions · Sizes below 48 · Primary on bg/brand

### Input
Single-line text entry with persistent label.
Props: Label: text · Value: text · Helper: text · Show helper: bool · Error message: text · Trailing icon: bool · Trailing glyph: Icon/<name> · State: Default|Filled|Focus|Error|Disabled (=Default)
Use: Sign up / sign in · Profile edits (parent-facing)
Don't: Placeholder as label · Asking kids to type when a Chip/Answer Option works

### Top Bar
Screen header.
Props: Title: text · Show back: bool · Show action: bool · Type: Compact|Large title (=Compact)
Use: Compact: inner screens (back + title) · Large title: tab-root screens
Don't: Pairing with another header component · Titles >1 line
