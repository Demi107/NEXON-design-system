<!-- GENERATED -->
## Template: Fullscreen Drawing
Use: Free draw, practice expanded, camera mode. Background: accent/cream/bg.
How to fill it:
- Canvas: placeholder only; the app owns the drawing surface.
- Timer only when the lesson has one in context.
Actions (the only things buttons and cards may do here; put {"id","params"} in "action"):
- ask_banana: Ask Banana for a hint about the current drawing
- toggle_magic_lens: Turn Magic Lens on/off
- open_camera: Take a photo of a paper drawing
- exit_fullscreen: Leave fullscreen drawing
Example (valid; adapt to the context, never copy its data):
{"template":"Fullscreen Drawing","fixed":{"Timer":{"Time":"12:30","State":"Running"}},"slots":{"Canvas":[{"slot":"artwork","alt":"Drawing canvas"}]}}
Fixed regions (set props via "fixed"): Timer {"position":"top-left 20,62","optional":true} · Tool Button Magic Lens {"position":"top-right"} · Tool Dock {"Mode":"Collapsed","position":"bottom-left"} · Tool Button Collapse / Camera / Ask Banana {"position":"bottom row"}
Slots:
- Canvas (required): accepts artwork / dot grid / tracing guide

# Components you may use on this screen

### Timer
Countdown for practice/test. Display only.
Props: Time: text · State: Running|Low time|Time's up (=Running)
Use: Running → Low time (last 10s) → Time's up
Don't: Making it tappable · Showing in free-draw

### Tool Button Collapse / Camera / Ask Banana

### Tool Button Magic Lens

### Tool Dock
Color row + tool row for drawing.
Props: Mode: Expanded|Collapsed (=Expanded)
Use: Expanded: below Practice Canvas in lessons · Collapsed: floating pill in fullscreen drawing
Don't: More than 5 visible swatches · No Selected tool
