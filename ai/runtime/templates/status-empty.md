<!-- GENERATED -->
## Template: Status - Empty
Use: No results, empty gallery, offline inside a flow. Background: bg/canvas.
How to fill it:
- Title ≤ 5 words, body 1 sentence that says what to do next. One action: retry, or go somewhere useful.
Actions (the only things buttons and cards may do here; put {"id","params"} in "action"):
- retry: Try the failed action again
- go_home: Open Home
- start_free_draw: Open the free-draw canvas
- open_lesson(lessonId: context id): Open a lesson (app shows a hint if it is locked)
- go_back: Previous screen
Example (valid; adapt to the context, never copy its data):
{"template":"Status - Empty","fixed":{"Top Bar":{"Title":"Gallery"},"Empty State":{"Title":"No drawings yet","Body":"Finish a lesson and your art shows up here.","Action label":"Start drawing","action":{"id":"start_free_draw"}}}}
Fixed regions (set props via "fixed"): Top Bar {"Type":"Compact","optional":true} · Empty State
Slots:
- none

# Components you may use on this screen

### Empty State
No results, empty gallery, offline, 404.
Props: Title: text · Body: text · Show action: bool · Tone: Light|On Brand (=Light)
Use: Status templates' fixed Empty State.
Avoid: Error codes; blame.
Rules: Title ≤ 3 words; body says what to try.

### Top Bar
Screen header.
Props: Title: text · Show back: bool · Show action: bool · Type: Compact|Large title (=Compact)
Use: Fixed region: set Title (and Type).
Avoid: Long titles.
Rules: Title ≤ 3 words; names from context only.
