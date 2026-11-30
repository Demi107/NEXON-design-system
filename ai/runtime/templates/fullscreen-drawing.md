<!-- GENERATED -->
## Template: Fullscreen Drawing
Use: Free draw, practice expanded, camera mode. Background: accent/cream/bg.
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
