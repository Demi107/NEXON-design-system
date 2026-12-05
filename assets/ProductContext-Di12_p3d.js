import{j as e}from"./jsx-runtime-BYYWji4R.js";import{useMDXComponents as o}from"./react-x_x4CBN7.js";import{M as s,e as i}from"./index-KhiwRS2N.js";import"./index-ClcD9ViR.js";import"./_commonjsHelpers-Cpj98o6Y.js";import"./iframe-D6I8mJFZ.js";import"./index-BQlqJDUE.js";import"./index-Bhelpi4i.js";import"./index-Bhqu_tAV.js";const r=`# Doooodle Product Context

> Version 0.1.0 · **DRAFT** drafted from the Figma screens (Page 1: Onboarding, MiniGame, Home & Main pages, Details) on 2026-11-30. Needs confirmation from product.
> Companion to \`design-system.md\` (UI), \`content-rules.md\` (words, safety) and \`screen-rules.json\` (actions and per-screen rules).
> Purpose: tell people and AI **what the product is**, so generated screens only use real features. Blocks marked \`ai:runtime\` are sent to the model; the rest is for people.
> Status labels: **Live** = in the designs and in scope · **Draft** = in the designs, rules not settled · **Not in product** = the AI must never offer it.

---

<!-- ai:runtime -->
## 1. What Doooodle is

Doooodle is an iOS drawing-and-learning app for kids aged 4-10. Kids learn to draw through short lessons grouped in stages, practice on an in-app canvas, and get gentle feedback from Banana, an AI drawing buddy (a blue mascot). Parents set up the account and manage settings.

## 2. Navigation

- Bottom Nav (tab roots only): Home · Lessons · [Create +] · Gallery · Me.
- Create (+) opens a free-draw canvas (Fullscreen Drawing).
- Home: greeting + mood check-in, the next suggested activity (level assessment or continue lesson), stage cards, daily streak.
- Lessons: all stages and their lessons.
- Gallery: the kid's finished drawings, grouped by stage/lesson.
- Me: profile (nickname, level, progress), Magic Lens mode, language, music, sound, log out (parent).
- Also reachable: Banana Chat, My Streak, Notifications, Dooodle Tales (picture stories).

## 3. Learning structure

- 6 stages, each with one category hue (rotation violet → pink → lime → sky → peach → cream): 1 Play with shapes · 2 Color logic · 3 Value & depth · 4 Style & creativity · 5 Emotion & action · 6 Story & sequence.
- A stage has about 10-20 lessons. Lessons unlock in order (state: Locked, In progress, Completed).
- A lesson has up to three tabs: Tutorial (short video, optional) · Practice · Vocabulary.
- Practice types: Drawing (canvas + tool dock, optional timer), Choose (pick the right answer, optional timer), Creative (free drawing on a theme).
- After a drawing is submitted: Completed works screen with the artwork, time spent, points earned and a message from Banana.
- Level assessment ("Find your level"): a short quiz that places a new kid in a stage.
- Magic Eye test: a color-vision mini-game (Quiz). Magic Lens: an optional canvas aid that helps kids who struggle with colors.

## 4. Progress & rewards

- Points (shown as a number with a star tag) are earned by finishing lessons and practice. The app calculates them; the AI only displays values from the context.
- Level (Lv. n) and progress % on the profile.
- Daily streak: days in a row with any lesson done; daily goals for Practice and Vocabulary.

## 5. Glossary (use these exact words)

| Term | Means | Never call it |
|---|---|---|
| Banana | The AI drawing buddy | bot, assistant, ChatGPT |
| Stage | A group of lessons on one skill | level, unit, chapter |
| Lesson | One learning step inside a stage | class, module |
| Practice | The activity tab of a lesson | homework, exercise |
| Gallery | The kid's saved drawings | portfolio, album |
| Points | The reward number | coins, XP, money |
| Streak | Days in a row of learning | combo |
| Magic Lens | Color-help mode on the canvas | filter |
| Magic Eye test | The color-vision mini-game | eye exam |

## 6. Not in the product (never offer, never invent)

Leaderboards or ranking kids against each other · chatting or messaging other users · following, likes or comments · a shop, purchases, coins, ads or subscriptions in kid areas · sharing outside the app · uploading photos of people · new stages, lessons, points or rewards that are not in the context · features from other apps.
<!-- /ai:runtime -->

---

## 7. Users

| User | Where | Tone |
|---|---|---|
| Kid (4-10, primary) | Everything except account and parent settings | Banana voice, \`content-rules.md\` |
| Parent | Sign up / sign in, Settings (Me → General), notifications about progress | Plain adult tone |

## 8. Feature inventory (from Figma)

| Feature | Figma frames | Template | Status |
|---|---|---|---|
| Sign up / sign in (email, Apple, Google) | Onboarding → Sign up, Sign in | Onboarding Step - Light + Auth Form | Live |
| Onboarding intro (3 steps) | Onboarding 8-10 | Onboarding Step - Brand | Live |
| Favourite topics, app language | MiniGame → Favourite Topics, Application Language | Onboarding Step - Light | Live |
| Magic Eye test + result | MiniGame → Mini Game ×3, Finish test | Quiz, Lesson Result / Dialog | Live |
| Home: mood check-in, assessment card, stage grid | Home ×3 | Tab Root | Live |
| Level assessment ("Find your level") | Home → Assess card | Quiz | Draft (questions not designed) |
| Stage lesson list | Details → Stage 1/2/4 - Lesson List | Stage Overview | Live |
| Lesson: Tutorial / Practice / Vocabulary | Details → Stage n - Practice, Tutorial, Vocabulary | Lesson | Live (Tutorial video player is a design gap) |
| Practice with timer, Magic Lens, creative mode | Details → after 10s, Magic lens, Creative | Lesson, Fullscreen Drawing | Live |
| Completed works + Banana message | Details → Completed Works ×3 | Lesson Result | Live |
| Banana Chat | AI Chat Support ×3 | Chat | Live |
| My Streak | My Streak | Tab Root (Me) / Settings | Live |
| My Gallery + detail | My Gallery ×2, My Gallery - Detail | Tab Root / Status - Empty | Live |
| Me / account | My Account ×2 | Settings | Live |
| Notifications | Notification | Tab Root | Draft (see conflicts) |
| Dooodle Tales (picture stories) | Read stories with pictures | Tab Root / Stage Overview | Draft |
| Learning with Friends: Fun Competition, compare pictures, measure vocabulary together | Home (Create sheet), Fun Competition | none | **Blocked: conflicts with safety rules** |
| Search with empty result, 404 | AI Chat Support (search), Error 406 | Status - Empty / Error | Live |

## 9. Conflicts and open decisions

| # | Found in Figma | Conflicts with | Proposal |
|---|---|---|---|
| 1 | **Competition** shows a real child's photo and name in swipe cards ("Child Artist Community") | content-rules §3 no comparing kids, §4.1 no photos of people, §4.4 no contact with others | Remove from kid areas, or redesign as "compete with yourself" using only the kid's own past drawings. Until decided: AI must not generate it. |
| 2 | **Notifications** contain "Robert mention you!", "Let's competition with Lena!" | §4.4 no messaging/following others | Limit notifications to reminders and the kid's own progress; parent-facing only. |
| 3 | **Learning with Friends** sheet from the Create button | Same as 1-2; also Create (+) is defined as free draw | Decide: Create opens free draw directly (current Bottom Nav), friends features out of scope. |
| 4 | Search bar on Banana Chat and Gallery | No search component rules for kids under 6 who cannot type | Keep for Gallery (parent/older kids); voice-first in Chat (Chat Composer). |
| 5 | Level assessment questions | Not designed | Product to define question bank; Quiz template is ready. |
| 6 | Points values, level formula, streak rules | Not specified | Backend owns them; AI shows context values only (already a rule). |

## 10. Changelog

| Version | Date | Change |
|---|---|---|
| 0.1.0 | 2026-11-30 | First draft from Figma screens. |
`;function a(n){return e.jsxs(e.Fragment,{children:[e.jsx(s,{title:"Docs/Product context"}),`
`,e.jsx(i,{children:r})]})}function y(n={}){const{wrapper:t}={...o(),...n.components};return t?e.jsx(t,{...n,children:e.jsx(a,{...n})}):a()}export{y as default};
