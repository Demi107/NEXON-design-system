<!-- GENERATED -->
## Template: Status - Error
Use: 404 / fatal error full screen. Background: bg/brand.
How to fill it:
- Friendly title, 1 sentence body, one action: Go home.
Actions (the only things buttons and cards may do here; put {"id","params"} in "action"):
- go_home: Open Home
- retry: Try the failed action again
Example (valid; adapt to the context, never copy its data):
{"template":"Status - Error","fixed":{"Empty State":{"Title":"Oops!","Body":"This page went on an adventure.","Action label":"Go home","action":{"id":"go_home"}}}}
Fixed regions (set props via "fixed"): Empty State
Slots:
- none

# Components you may use on this screen

### Empty State
No results, empty gallery, offline, 404.
Props: Title: text · Body: text · Show action: bool · Tone: Light|On Brand (=Light)
Use: Light: inside normal screens · On Brand: full brand-blue error screens (Button On Brand)
Don't: Error codes shown to kids · Blaming copy
