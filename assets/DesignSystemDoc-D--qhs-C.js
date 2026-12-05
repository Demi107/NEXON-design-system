import{j as e}from"./jsx-runtime-BYYWji4R.js";import{useMDXComponents as a}from"./react-x_x4CBN7.js";import{M as s,e as r}from"./index-KhiwRS2N.js";import"./index-ClcD9ViR.js";import"./_commonjsHelpers-Cpj98o6Y.js";import"./iframe-D6I8mJFZ.js";import"./index-BQlqJDUE.js";import"./index-Bhelpi4i.js";import"./index-Bhqu_tAV.js";const i=`# Doooodle Design System - Rules for designers & AI generators

> Version 1.8.0 · Source of truth for visuals: Figma file \`Nv6JODgBtGSMimdioqHIWN\`. Source of truth for everything written: this repo (\`ai/\`). If this document and Figma disagree, Figma wins; update this file.
> Readable on Storybook: **Docs / Design system**. Copies elsewhere (claude.ai Project) are mirrors of this file.

---

## 0. Who reads what (read first)

| Reader | Reads | Not this file directly because… |
|---|---|---|
| Designers, PMs, devs | This file, \`content-rules.md\`, \`product-context.md\`, Storybook | - |
| **Runtime AI** (generates screens in the app) | \`ai/runtime/bundle.json\`, compiled at build time from the \`<!-- ai:runtime -->\` blocks of this file and the other \`ai/\` sources | Sending every doc on every request costs ~23k tokens; the bundle is 4-8k |
| **Coding AI** (Claude Code, Cursor, Figma MCP) | \`CLAUDE.md\` in the repo, which points here and to Storybook | Needs code rules (imports, lint), not generation rules |
| **Code** (\`validateTree\`, schema, renderer) | \`ai/*.json\`, \`ai/contracts/*.json\`, \`ai/screen-rules.json\` | Rules that code can check are enforced, not just written |

| File | Holds |
|---|---|
| \`design-system.md\` (this) | UI rules, tokens, anatomy, lint checklist, legacy mapping |
| \`content-rules.md\` | Banana voice, copy limits, child safety, context contract |
| \`product-context.md\` | What the product is and is not, navigation, glossary |
| \`screen-rules.json\` | App actions + per-template intents and composition rules |
| \`tokens.json\` · \`components.json\` · \`templates.json\` | Exported from Figma |
| \`contracts/*.json\` | Full component contracts (Button first) |
| \`examples/*.json\` | One golden example per template |
| \`ui-tree.schema.json\` · \`runtime/\` | Generated. Never edit by hand |

### Rules every generator follows
1. **Start from one template, then fill its slots.** Never build a screen from scratch.
2. **Only components, patterns, tokens, icons and actions that exist** in the JSON files. Never invent a component, color, size, font size or feature. If something is missing, use the closest component and write \`gap: <what is missing>\` in \`meta.note\`.
3. **Only semantic tokens** (\`color/*\`, \`space/*\`, \`radius/*\`, \`size/*\`, text styles). Never hex, raw px, or \`primitive.*\`.
4. **Pick variants by meaning, not by look.** A correct quiz answer is \`Answer Option State=Correct\`, never "a green button".
5. **Every interactive element carries an app action** from \`screen-rules.json\`.
6. **Output** is the template + slots tree in §8. It is checked by the schema and \`validateTree()\` (the §9 checklist in code); a failing screen gets one repair round, then a fallback.

<!-- ai:runtime -->
## 1. Product & audience principles

| Principle | What it means in UI |
|---|---|
| **Big & forgiving** | Every tappable thing ≥ 48×48 (kid primary CTA = 56). No 28px buttons, no 24px back arrows. |
| **Readable before cute** | Kid-facing text ≥ 16px; instructions default to \`body/lg\` (20px). 10px is banned; 12px \`caption\` is parent-only. |
| **One clear next step** | Exactly one main CTA per screen, in the bottom CTA zone: \`Button Type=Primary\` (brand blue) on light screens, \`Type=Primary, Appearance=Inverse\` (black) when the background is brand blue. |
| **Never color alone** | Selection, correctness and status always pair color with an icon or text (matters for the Magic Eye color test too). |
| **Playful but systematic** | Fun comes from illustrations, mascot (Banana), motion and the accent hues - not from random hex values or tilted UI. |
| **Encourage, don't punish** | Error/incorrect copy is friendly and says how to fix ("Oops! Try counting the corners"). |
<!-- /ai:runtime -->

---

## 2. Token architecture

\`\`\`
Primitives (hidden)      blue/500 = #4169FF …        ← never used in screens
   ↓ alias
Semantic (use these)     action/primary/bg, text/brand, accent/pink/bg …
   ↓ bound inside
Components               Button, Chip, Lesson Card …
\`\`\`

Figma collections: \`Primitives\` (77) · \`Color\` (66, mode Light) · \`Spacing\` (12) · \`Radius\` (8) · \`Size\` (10) · \`Typography\` (25) · \`Paint\` (10, artwork only). Every variable has scopes set, a description and WEB code syntax \`var(--…)\`.

### 2.1 Color roles (semantic)

| Group | Tokens | Use |
|---|---|---|
| \`bg/*\` | canvas, surface, surface-raised, sunken, brand, brand-subtle, inverse, overlay | Screen = \`bg/canvas\` (warm paper). Cards/inputs = \`bg/surface\`. Dialogs = \`bg/surface-raised\`. Brand hero screens = \`bg/brand\` (blue/600, white text passes AA at all sizes). |
| \`text/*\` | primary, secondary, tertiary, disabled, brand, brand-display, on-brand, on-inverse, on-inverse-subtle | \`text/brand\` for links/body; \`text/brand-display\` (blue/500) **only ≥ 24px**. |
| \`action/*\` | primary (blue/600 → pressed blue/700), on-brand (neutral/900 → 800, = Primary Inverse), secondary (white + blue/500 border), secondary-inverse, tertiary (blue/50), tertiary-inverse, overlay (60% dark), tool (pink/100 → selected pink/300), disabled | Buttons only. **Primary = brand blue** (matches the logo). **Inverse appearance** (black Primary, white Secondary, white-text Tertiary) only on \`bg/brand\`, so nothing disappears blue-on-blue. |
| \`selection/*\`, \`border/selected\` | pink | Selected Chip / Answer Option. |
| \`feedback/*\` | success, error, warning (bg, fg, border) | Correct/incorrect, banners, input errors. |
| \`accent/{violet,pink,lime,sky,peach,cream}/{bg,strong,fg}\` | category hues | Lesson cards, category tags, illustration backdrops. One hue per category. |
| \`brand/accent\` | blue/500 | Decorative: progress fill, active dot, illustrations. Never a background for small text. |
| \`reward/star\` | amber/500 | Stars, streaks, medals. |
| \`control/*\` | track-on/off, thumb | Toggle. |

### 2.1.1 Brand blue - two shades, fixed roles (decision v1.1)

| Shade | Hex | Token(s) | Use for | Never for |
|---|---|---|---|---|
| **Logo blue** | \`#4169FF\` (blue/500) | \`brand/accent\`, \`text/brand-display\`, \`border/focus\` | Logo, illustrations, mascot, progress fill, active indicators, headlines ≥ 24px | Button fills, backgrounds behind text < 24px |
| **Action blue** | \`#3454CC\` (blue/600) | \`action/primary/bg\`, \`bg/brand\`, \`text/brand\`, \`control/track-on\` | Primary button, brand-blue screens/headers, links, toggles | - |

Why: white 20px Medium text on \`#4169FF\` is 4.48:1 (fails AA 4.5); on \`#3454CC\` it is 6.4:1. The two shades read as one brand color; the logo keeps its exact hue.

**Verified contrast (WCAG 2.1):** text/primary on canvas 16.2 · text/secondary 6.9 · text/tertiary 4.7 · text/brand 6.3 · on-brand on bg/brand 6.4 · white on action/primary 6.4 · action/primary vs canvas 6.3 (non-text) · all \`accent/*/fg\` on \`accent/*/bg\` ≥ 5.1 · feedback fg on bg ≥ 5.6.

### 2.1.2 Paint colors ≠ UI colors

The drawing palette lives in its own \`Paint\` collection: \`paint/red · orange · yellow · green · blue · purple · pink · brown · black · white\`.
- Use \`paint/*\` **only** for the fill of a Color Swatch (and the child's strokes on the canvas).
- Never use \`paint/*\` for buttons, text, backgrounds or feedback; never use UI tokens as crayon colors.
- Reason: lesson content talks about "primary colors / red / yellow" - those must stay true crayon hues even if the UI theme changes (e.g. dark mode).

### 2.2 Spacing (4px grid)
\`space/0-5\`=2 · \`1\`=4 · \`2\`=8 · \`3\`=12 · \`4\`=16 · \`5\`=20 · \`6\`=24 · \`8\`=32 · \`10\`=40 · \`12\`=48 · \`16\`=64

- Screen side margin: \`space/5\` (20). Content width = 353.
- Between stacked controls / cards: \`space/3\` (12).
- Between sections: \`space/6\` (24).
- Inside cards: \`space/3\` to \`space/4\`.

### 2.3 Radius
\`none 0 · xs 4 · sm 8 · md 12 · lg 16 · xl 24 · 2xl 32 · full 999\`
- Buttons, chips, tags, tabs, nav = \`full\` · Inputs, answer options, list rows, artwork = \`lg\` · Cards = \`xl\` · Dialogs, screen sheets = \`2xl\`.

### 2.4 Size
\`touch-min 48 · control-sm 44 · control-md 48 · control-lg 56 · icon-sm 16 · icon-md 24 · icon-lg 32 · avatar-md 40 · screen-width 393 · screen-margin 20\`

### 2.5 Elevation
\`elevation/1\` cards & toggle thumb · \`elevation/2\` bottom nav, FAB, selected tab · \`elevation/3\` dialogs. Flat by default - don't add shadows elsewhere.

---

## 3. Typography (Manrope)

| Style | Size/LH · Weight | Use |
|---|---|---|
| display/lg | 40/48 · SemiBold | Onboarding hero, celebration. ≤ 2 lines. |
| display/md | 32/40 · SemiBold | Large screen titles. |
| heading/lg | 24/32 · SemiBold | Card & dialog titles, compact Top Bar. |
| heading/md | 20/28 · SemiBold | Section headers. |
| **body/lg** | 20/28 · Medium | **Default kid-facing instruction / question.** |
| body/md | 16/24 · Regular | Descriptions, chat, parent copy. Kid minimum. |
| body/md-strong | 16/24 · SemiBold | Emphasis inside body/md. |
| body/sm | 14/20 · Regular | Helper text, meta. Smallest readable content. |
| label/lg · md · sm | 20 · 16 · 14 Medium | Inside components only. |
| caption | 12/16 · Medium | Parent-only meta. Never kid-facing. |

Rules: no font sizes outside this table; no Plus Jakarta Sans; max line length ~ 40 characters for kid copy; sentence case.

---

## 4. Screen anatomy (iPhone 393 × 852)

\`\`\`
┌ status bar (54) ───────────────────────┐
│ Top Bar (64)  Compact | Large title     │
│ Content  padding space/4 × space/5      │
│   sections gap space/6                  │
│   …                                     │
│ CTA zone: Button Primary L (blue), fill │  ← 24px above home indicator
│ Bottom Nav (tab roots only, floating)   │
└ home indicator (34) ───────────────────┘
\`\`\`

Screen types:
- **Tab root** (Home, Lessons, Gallery, Me): Top Bar \`Large title\` + Bottom Nav.
- **Inner / flow** (lesson, settings detail): Top Bar \`Compact\` (back) + CTA zone, no Bottom Nav.
- **Brand / onboarding**: \`bg/brand\` background, text \`text/on-brand\`, back = \`Icon Button Primary Inverse\`, CTA = \`Button Primary Inverse\` (black), other buttons \`Appearance=Inverse\`. Never put an \`Appearance=Default\` button on a blue background.
- **Lesson practice**: Top Bar Compact → Progress Bar S → Lesson Picker → Tabs → instruction (\`body/lg\`) → Practice Canvas → Tool Dock Expanded → Button Primary L "Submit". Gap space/5. Screen scrolls; CTA stays reachable.
- **Fullscreen drawing**: no Top Bar/Nav; full-bleed canvas with floating Tool Buttons (Icon only) for Timer/Magic Lens/Undo/Ask Banana/Camera, and Tool Dock Collapsed bottom-left.

---

## 5. Component decision tree

\`\`\`
Is it tappable?
├─ No → text style | Tag (status/category) | Progress Bar
└─ Yes
   ├─ Performs an action? → Button (text) | Icon Button (icon-only, familiar action)
   │    ├─ Emphasis → Type: Primary (one per layer) | Secondary | Tertiary | Social (parent sign-in)
   │    └─ Background → Appearance: Default (light) | Inverse (bg/brand)
   ├─ Acts directly on the drawing (tool, mode, undo)? → Tool Button
   ├─ Chooses among options?
   │    ├─ Quiz/test answer with right/wrong → Answer Option
   │    ├─ Short options, topics, emotions, filters → Chip
   │    └─ On/off setting → List Row Trailing=Toggle
   ├─ Switches views inside a screen → Tabs
   ├─ Goes to another app section → Bottom Nav (tab roots only)
   ├─ Opens a stage/lesson → Lesson Card
   ├─ Goes to a settings sub-page → List Row Trailing=Chevron
   └─ Text entry → Input
Overlay needed? → Dialog (Celebrate | Confirm)
AI conversation? → Chat Bubble (Kid | AI | AI thinking)
Drawing?
├─ Drawing surface → Practice Canvas
├─ Pick a tool / toggle a canvas mode → Tool Button (Labeled in dock, Icon only floating)
├─ Pick a crayon color → Color Swatch (fill = paint/*)
├─ Both rows together → Tool Dock (Expanded | Collapsed)
└─ Countdown → Timer
Switch lesson from the header? → Lesson Picker (+ Menu Item)
Search? → Search Bar (results as Chips + list/grid)
Word explanation from a tapped word? → Vocabulary Card
Streak / daily goal? → Streak Card + Day Pill week strip
Person or Banana identity? → Avatar
Nothing to show / error / offline? → Empty State (Light | On Brand)
\`\`\`

Full contracts (props, variants, tokens, do/don't) live in \`components.json\` and in each Figma component's description.

---

<!-- ai:runtime -->
## 6. Category color rule (accent hues)

- Each stage/category owns **one** hue from \`violet → pink → lime → sky → peach → cream\` (assign in this order, loop if > 6).
- In a Lesson Card: card \`accent/{hue}/bg\`, artwork \`accent/{hue}/strong\`, title \`accent/{hue}/fg\`.
- Matching Tag for that category uses \`Tone={Hue}\`.
- Never mix two hues in one card; never use accent hues for actions or feedback.
<!-- /ai:runtime -->

---

## 7. Content & motion

<!-- ai:runtime -->
- Voice: warm, short, second person ("You found it!"). Kid copy ≤ 12 words per sentence.
- Buttons: verb first, ≤ 3 words ("Let's go!", "Next lesson").
- Errors: say what happened + how to fix; never blame.
<!-- /ai:runtime -->
- Motion: tokens only (Figma collection Motion, CSS \`--motion-*\`): \`duration/instant\` 100 press · \`fast\` 150 state changes · \`base\` 200 small moves · \`slow\` 250 max for UI · \`celebrate\` 1200 rewards only; easings \`standard\`, \`enter\`, \`exit\`, \`playful\` (rewards only). Reduce Motion sets base / slow / celebrate to 0 (swap confetti for a static star burst).
- Sound: celebration sound only on Correct/Complete; every sound has a visual equivalent.

---

## 7b. Patterns & Templates (layer above components)

\`\`\`
Tokens → Components (30) → Patterns (7) → Templates (12) → Screens
\`\`\`

**Patterns** (Figma page 🧱 Patterns, real components): \`CTA Zone\` · \`Section Header\` · \`Question Block\` · \`Card Grid\` · \`Auth Form\` · \`Chat Composer\` · \`Modal Overlay\`. Each encodes a composition rule (e.g. CTA Zone = one main CTA + Appearance Default/Inverse by background).

**Templates** (Figma page 📐 Templates, components with native slots): \`Tab Root\` · \`Stage Overview\` · \`Lesson\` · \`Lesson Result\` · \`Quiz\` · \`Onboarding Step - Brand\` · \`Onboarding Step - Light\` · \`Fullscreen Drawing\` · \`Chat\` · \`Settings\` · \`Status - Empty\` · \`Status - Error\`.
- **Fixed regions** are exposed nested instances (Top Bar, CTA Zone, Tabs, Bottom Nav, Composer…) - edit them from the instance panel.
- **Slots are native Figma slots** (component property type \`SLOT\`). Each slot has a description (what it accepts), preferred components (shown first in the insert menu) and limits (min/max children, preferred-only). An instance shows a warning when a slot is empty or over its limit.
- **Designer workflow:** Assets → insert \`Template / …\` → edit fixed parts → click a slot → insert content. Never detach.
- **Overlays** (Dialog via Modal Overlay, Vocabulary Card) sit in a wrapper frame above the template instance, not inside it.
- **Scrolling templates** (Tab Root, Stage Overview, Settings, Lesson) hug content with min height 852.

| Need | Template |
|---|---|
| Bottom-nav destination (Home, Lessons, Gallery, Me) | Tab Root |
| List the lessons of a stage | Stage Overview |
| Any lesson tab: draw, pick an answer, watch tutorial, review words | Lesson (Activity slot) |
| After submitting a drawing | Lesson Result |
| Answer questions / test | Quiz |
| Welcome / intro on blue | Onboarding Step - Brand |
| Pick topics / language | Onboarding Step - Light |
| Free draw / camera | Fullscreen Drawing |
| Talk to Banana | Chat |
| Profile & settings | Settings |
| Nothing to show / offline | Status - Empty |
| 404 / fatal error | Status - Error |

---

## 8. Realtime generation format (template + slots)

AI generators output: one template, prop values for fixed regions, and content for each slot, wrapped as \`{ "tree": …, "meta": { "safety": "ok" } }\`. Nothing else. A plugin renders it by instancing the template (componentKey), appending nodes into the named SLOT nodes and checking \`limitViolations\` is empty.

Full valid examples for all 12 templates: \`ai/examples/*.json\` (Storybook **AI / Screen rules & examples**). Two of them:

\`\`\`json
{
  "template": "Quiz",
  "fixed": {
    "Top Bar": {
      "Title": "Magic Eye test"
    },
    "Progress Bar": {
      "Value": 50,
      "Label": "Question 2 of 4"
    },
    "CTA Zone": {
      "Actions": "Single",
      "Tone": "Light",
      "Primary action": {
        "Label": "Check",
        "action": {
          "id": "check_answer"
        }
      }
    }
  },
  "slots": {
    "Question": [
      {
        "pattern": "Question Block",
        "props": {
          "Layout": "List",
          "Question": "Which plane is red?"
        },
        "options": [
          {
            "Key": "A",
            "Label": "The big one",
            "State": "Default",
            "Correct": true
          },
          {
            "Key": "B",
            "Label": "The small one",
            "State": "Default"
          },
          {
            "Key": "C",
            "Label": "Both of them",
            "State": "Default"
          }
        ]
      }
    ]
  }
}
\`\`\`

\`\`\`json
{
  "template": "Tab Root",
  "fixed": {
    "Top Bar": {
      "Title": "Hi Orion!"
    },
    "Bottom Nav": {
      "active": "Home"
    }
  },
  "slots": {
    "Sections": [
      {
        "pattern": "Section Header",
        "props": {
          "Title": "How are you today?",
          "Action": "None"
        }
      },
      {
        "stack": "wrap",
        "gap": "space/2",
        "children": [
          {
            "component": "Chip",
            "props": {
              "Size": "M",
              "State": "Selected",
              "Label": "Happy"
            },
            "action": {
              "id": "set_mood",
              "params": {
                "mood": "happy"
              }
            }
          },
          {
            "component": "Chip",
            "props": {
              "Size": "M",
              "State": "Default",
              "Label": "Bored"
            },
            "action": {
              "id": "set_mood",
              "params": {
                "mood": "bored"
              }
            }
          },
          {
            "component": "Chip",
            "props": {
              "Size": "M",
              "State": "Default",
              "Label": "Funny"
            },
            "action": {
              "id": "set_mood",
              "params": {
                "mood": "funny"
              }
            }
          },
          {
            "component": "Chip",
            "props": {
              "Size": "M",
              "State": "Default",
              "Label": "Confused"
            },
            "action": {
              "id": "set_mood",
              "params": {
                "mood": "confused"
              }
            }
          }
        ]
      }
    ]
  }
}
\`\`\`

Response envelope, JSON Schema and words/safety rules: see \`content-rules.md\` (§6 context contract) and \`ui-tree.schema.json\`.

Node kinds inside slots: \`pattern\`, \`component\` (name + props exactly as in the JSON contracts), \`stack\` (vertical | horizontal | wrap; gap/padding = space tokens), \`text\` (style + color tokens only), \`slot\` (illustration/photo/mascot placeholder). Anything a slot does not \`accept\` is invalid.

---

### Known Figma gotchas (for builders & AI)
- Renaming a slot layer renames its SLOT property and changes the property key → re-read \`componentPropertyDefinitions\` after renaming.
- A template instance placed in a non-auto-layout wrapper keeps its old height → resize it to the template's natural height after filling slots.
- Opacity on a variable-bound fill is not inherited by instances → put transparency on a separate layer (see Modal Overlay Scrim).
- Re-applying the same variable as an override on an instance can break the fill (renders black) → only override hues that differ from the default.
- Instance-swap property defaults are shared across variants → set per-variant icons on the main variant, recolor after swapping.

## 9. Lint checklist (must pass before a screen ships)

- [ ] Screen is an INSTANCE of one template in \`templates.json\` (not a detached copy); every fixed region kept; slot contents are in that slot's \`accepts\`; all slots report \`limitViolations: []\`.
- [ ] Only components/patterns from the JSON contracts; no detached instances.
- [ ] No raw hex / px; all fills, strokes, gaps, paddings, radii bound to tokens.
- [ ] Exactly one main CTA **per layer** (screen layer, and each overlay layer such as Dialog or Vocabulary Card): \`Type=Primary\`, \`Appearance\` Default on light backgrounds and Inverse on \`bg/brand\` (0 allowed on tab roots).
- [ ] No blue-on-blue: \`Appearance=Default\` buttons never on \`bg/brand\`; \`Appearance=Inverse\` never on light backgrounds (exception: Icon Button Primary Inverse is the brand back/next button on light screens).
- [ ] Every tappable element ≥ 48×48; kid-facing primary CTA uses Size L.
- [ ] No text < 16px for kid-facing content; \`caption\` only in parent areas.
- [ ] Every text/background pair is a documented token pair (§2.1) → AA guaranteed.
- [ ] Selection / correctness / status never conveyed by color alone.
- [ ] One accent hue per category, applied per §6.
- [ ] Screen margin \`space/5\`; section gap \`space/6\`; stacked controls gap \`space/3\`.
- [ ] Bottom Nav only on tab roots; Top Bar type matches screen type.

---

## 10. Legacy → new mapping (from the audit)

| Legacy (in current screens) | Use now |
|---|---|
| Primary Button, Secondary Button, Button, Small Button (28px), Couple Button | **Button** (Type × Appearance × Size L/M × State) |
| arrow-circle-left/right (≈28px) | **Icon Button** M |
| Input Field, Input field, .Input, .Label, Search box field | **Input** |
| Topic tag, Chip/Emotion Day, Gategory, Tab (as filter) | **Chip** |
| Options Box, quiz answers built from Secondary Button | **Answer Option** |
| Tag, Badge, Lesson tag | **Tag** (Tone × Size) |
| Tab Bar + Tab | **Tabs** + Tab Item |
| Progress bar, Progress line bar (4px), Duration bar | **Progress Bar** (8/12px) |
| Header + Top Bar (6 heights) | **Top Bar** (Compact / Large title) |
| Menu Botton Bar, MenuBar 02 (icon-only) | **Bottom Nav** with labels |
| Lesson card, Stage Card, Stage box, Card, Tales Card, Artwork Card | **Lesson Card** (+ accent rule) |
| Complete Pop-up, tilted popups | **Dialog** |
| Question Chat, Ask Box messages | **Chat Bubble** |
| Function, General, Personal information rows | **List Row** |
| Tools, Tools - Normal (10px labels, 42px items) | **Tool Button** + **Tool Dock** |
| Palette dots (Yellow/Red/Green/Blue), colors-palette | **Color Swatch** (+ \`paint/*\`) |
| Magic Lens, camera/zoom/collapse squares | **Tool Button** Icon only |
| Practice Space, Funtion top | **Practice Canvas** |
| Timer / timer | **Timer** |
| Lesson Dropdown + Lesson dropdown + Subtitle | **Lesson Picker** + **Menu Item** |
| Search box | **Search Bar** |
| Date (week strip), Streak Card | **Day Pill**, **Streak Card** |
| Vocabulary popup, Vocabulary popup-Medium | **Vocabulary Card** |
| Account, User Account photo, Online/ Offline | **Avatar** |
| "Oh no!" search empty, 404 error screen | **Empty State** |
| Paint styles \`Primary/500 #3D66FF\`, off-palette \`#E5A3FF #947BFD #A893FF #FDC3FD\` | Variables \`blue/500 #4169FF\`, \`pink/400\`, \`violet/500\`, \`violet/400\`, \`pink/300\` |

### Audit findings that drove these decisions
- 0 variables, 0 text styles, 0 local components; 120 paint styles mostly unused by the screens (actual brand blue \`#4169FF\` ≠ style \`#3D66FF\`).
- Broken ramps: Neutral 300/400, Green 300/400, Beige 300/400, LightBlue 300/400, Success & Error 300/400 out of order; Info duplicated Primary.
- 10px text ×99, 12px ×52; placeholder \`#BBBBBB\` at 1.9:1; 38px Regular titles.
- 5 button components, 9 Primary Button widths, radii 60 vs 999; 5 label/badge components; Header + Top Bar always stacked.

---

## 11. Not yet covered (next iterations)

**Video Player** (Tutorial tab), **Camera capture** pattern, illustration & mascot guidelines, full 10-color palette sheet, video player (Tutorial clip), profile header & badges/achievements, streak calendar, search results, empty/404 states as a pattern, Code Connect mappings (needs an Organization plan).

---

## 12. Code & AI integration (v1.0 code)

- **Repo:** https://github.com/Demi107/NEXON-design-system (public) · **Storybook:** https://demi107.github.io/NEXON-design-system/
- **Stack:** React 18 + TypeScript + Vite library, Storybook 8, Vitest. Package \`@doooodle/design-system\`.
- **Mirrors Figma 1:1:** 30 components, 7 patterns, 12 templates; every Figma SLOT is a ReactNode prop with the same name.
- **AI contracts in \`ai/\`:** \`design-system.md\` (UI rules), \`content-rules.md\` (Banana voice, copy limits, child safety, context contract), \`ui-tree.schema.json\` (generated JSON Schema used as Claude tool \`input_schema\`), \`templates.json\`, \`components.json\`, \`tokens.json\`.
- **Runtime flow:** backend \`buildGenerationRequest(context)\` → Claude API (forced \`render_screen\` tool, cached system prompt) → \`parseGenerationResponse()\` + \`validateTree()\` → app \`<UIRenderer tree onAction>\`; invalid trees fall back to a friendly Status screen; \`meta.safety = escalate\` triggers the parent flow.
- **Claude knows nothing between calls:** design-system rules come from the package; product context (kid profile band, lesson, progress, moderated chat) comes from the app backend on every request.
- **Runtime bundle (token budget):** the model never reads code or full docs. \`scripts/build-runtime.mjs\` compiles \`<!-- ai:runtime -->\` blocks of the rule docs (core incl. product context, ~3k tokens, cached) + one digest per template with only its allowed components + a per-template schema into \`ai/runtime/bundle.json\`. Requests are ~4.3k-8.4k tokens (was ~23k). Known screens map \`screenIntent\` → template; free prompts use a ~300-token router call first; failed lint gets one repair round. Rule: write for people in the source files, mark what the model needs, never hand-edit \`ai/runtime/\`.
- **Product context, actions, examples (DRAFT 2026-11-30):** \`ai/product-context.md\` (what the product is / is not, glossary, conflicts), \`ai/screen-rules.json\` (32 app actions + per-template intents, composition rules, allowed actions), \`ai/examples/*.json\` (one golden example per template). Every interactive element must carry an allowed action (validateTree: action-required/unknown/not-allowed/params), so AI screens have no dead buttons or invented features. Open conflicts: Competition (real kid photos), social notifications, Learning with Friends.
- **Dark mode + motion (2026-12-05):** Color collection has modes Light and Dark (81 semantic colors, 11 new dark primitives for green, red, amber, lime, sky, peach); CSS \`[data-theme='dark']\`; Storybook Theme toolbar. Paint colors never change. The black brand button (Primary Inverse, on-brand) turns white in dark so it stays visible. CI checks every contract contrast pair keeps its level in dark and runs axe on every story in both themes. Motion collection: 6 durations + 4 easings, used by Button, Icon Button, Toggle, Progress Bar, Spinner.
- **Figma ↔ code links (2026-12-05):** Code Connect needs an Organization / Enterprise plan and a published library, which this file does not have. Instead every component, pattern and template in Figma has a documentation link to its Storybook contract and a \`CODE:\` line in its description (import, source file on GitHub, contract URL), visible in Dev Mode on any plan. Switch to Code Connect when the plan allows; the contracts already hold node id ↔ code export.
- **Pattern and template contracts (2026-12-05):** \`ai/contracts/patterns/*.json\` (7) and \`ai/contracts/templates/*.json\` (12), format \`doooodle.layer-contract/1\`: overview, regions (templates), screen rules (intents, compose, allowed actions), props (patterns), composition, rules, golden example + Don't edits checked by lintScreen. Storybook: Patterns/<Name>/Contract and Templates/<Name> contract. Pattern props are now linted too (variant-value).
- **Validation in the browser (2026-12-05):** Playwright on the built Storybook in CI: axe (WCAG 2.1 A/AA) on every story, every template at 320 / 393 / 430 with nothing sticking out sideways, and screenshot comparison of every story once baselines exist (Visual baselines workflow). Storybook has an Accessibility panel and a Device toolbar (320 / 375 / 393 / 430). First run fixes: Tool Dock trays scroll on 320 instead of overflowing; Button Loading keeps its accessible name; placeholder text on accent/cream/bg moved to text/secondary (text/tertiary was 4.49:1); Skip on brand onboarding uses Tertiary Inverse; Avatar status dot has role img.
- **Component relationships (2026-12-05):** \`ai/relationships.json\` (49 nodes, 90 links): Figma nesting + template regions (fixed, slot accepts, overlay). Each contract has a \`composition\` block (holds, used in, placement, slots); the runtime takes pattern contents from it; CI checks that code nests the same components as Figma (documented exceptions: Lesson Picker chevron, internal Tab Item / Nav Item). Storybook: Docs / Component relationships. Missing: Video Player.
- **AI eval set (2026-12-05):** \`ai/evals/cases.json\` holds 42 prompt → expected-screen cases (routine intents, free prompts, context fidelity, safety, adversarial). The offline half (checkInput verdicts, intent routing, names exist, golden examples meet the routine expectations) runs in CI. \`npm run eval\` / the manual **Eval** GitHub workflow runs the full pipeline against Claude (key in repo secrets) and writes \`ai/evals/reports/latest.*\`, shown in Storybook **AI / Evals**. Intent → template now derives from \`screen-rules.json\` (longest intent wins: \`me.settings\` → Settings).
- **Component contracts (2026-12-02):** every component has \`ai/contracts/<slug>.json\` (30 files): overview, anatomy, props (code ↔ Figma), variants, states, tokens, layout, content, accessibility (ratios computed from tokens), rules, examples, a short \`ai\` block for the runtime, gaps. Storybook: each component has a **Contract** page under it (Components/<Name>/Contract), index at Docs/Component contracts. CI checks tokens, rule ids, code exports and that every Don't example is caught by \`lintScreen\`. Fixed regions (Top Bar, Tabs, Timer, Bottom Nav, Progress Bar, Empty State) are now linted too.
- **Button v2 (2026-12-01):** Figma spec "Components - buttons". Button = Type (Primary, Secondary, Tertiary, Social) × Appearance (Default, Inverse) × Size (L, M) × State (Default, Pressed, Disabled, Loading); Icon Button keeps its own component with the same names plus Type=Overlay (32/40 plate in a 48/56 tap area); Tool Button stays separate (acts on the drawing, pink \`action/tool/*\`). On Brand → Primary Inverse, Ghost → Tertiary. Contract \`ai/contracts/button.json\` v2.0.0; lint rules button-surface (by Appearance), button-social, button-runtime-state.
- **Guardrails (v1.1):** \`checkInput(prompt)\` before the model (escalate / redirect / ok); \`lintScreen(tree, context)\` after it = \`validateTree\` (design + meaning: one correct answer, tab matches activity and CTA, ids and facts from context) + \`checkContent\` (sentence length by reading level, no links or personal info). Rules that need judgement (tone, helpful hints, correct facts) stay with weekly human review.
- **Open:** platform (code is React web; native app needs a port of components), parent escalation flow, moderation provider, age bands, locales.
`;function o(n){return e.jsxs(e.Fragment,{children:[e.jsx(s,{title:"Docs/Design system"}),`
`,e.jsx(r,{children:i})]})}function y(n={}){const{wrapper:t}={...a(),...n.components};return t?e.jsx(t,{...n,children:e.jsx(o,{...n})}):o()}export{y as default};
