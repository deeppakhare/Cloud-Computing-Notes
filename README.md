# Cloud Computing — 10-Hour Sprint

India Skills 2027 · District Level MCQ study notes.

**Live site (GitHub Pages):** https://deeppakhare.github.io/Cloud-Computing-Notes/

Static site — no build step, no server code. Open `index.html` locally or let GitHub Pages serve the repository root.

## Site structure

| File | Purpose |
| --- | --- |
| `index.html` | **Hour 1 — Cloud Foundations** (landing page; keeps the `#what-is-cloud` anchor) |
| `hour-2.html` | **Hour 2 — Security + Networking** |
| `hour-3.html` | **Hour 3 — Storage, Databases, Compute & Integration** |
| `hour-4.html` | **Hour 4 — District Module 1 (A01–A30)** |
| `hour-5.html` | **Hour 5 — Module 2 (B01–B08)** — core case-study patterns |
| `hour-6.html` | **Hour 6 — Module 2 (B09–B15)** — databases, caching & networking |
| `hour-7.html` | **Hour 7 — Module 2 (B16–B23)** — messaging, audit & scaling |
| `hour-8.html` | **Hour 8 — Module 2 (B24–B30)** — resilience & operations |
| `hour-9.html` | **Hour 9 — Timed Drill + Review** — 25-question simulation (pass 20/25) |
| `hour-10.html` | **Hour 10 — Final Recall** — master cheat sheet, weakest-pattern repair list, final mixed self-test |
| `assets/css/styles.css` | All styles: dark/light themes, layout, diagrams, quiz, print + responsive rules |
| `assets/js/sprint-data.js` | Single source of truth: hour metadata (stepper + roadmap), unlock flags, quiz banks for Hours 1–10 |
| `assets/js/app.js` | Shared logic: theme, stepper, roadmap rendering, TOC, quizzes, checklists, copy summary, completion, Mermaid, reveal animations |
| PDFs | District & State sample papers (source material) |

All 10 hours are live and unlocked. Every hour page is self-contained static HTML with its own checklist, quiz, notebook summary and completion button; progress is stored per hour in `localStorage`.

## How progress is stored

Everything is saved in the browser's `localStorage` (shared across all hour pages):

- `cloud-sprint-theme` — `dark` or `light`
- `cloud-sprint-completed` — array of completed hour numbers, e.g. `[1, 2]`
- `cloud-sprint-h{N}-best` — best quiz score for hour `N`
- `cloud-sprint-h{N}-checklist` — checklist state for hour `N`, e.g. `{"c1":true,"quiz":true}`

## Editing an hour page

1. Open the hour's own HTML file (for example `hour-7.html`) and edit its lesson sections, drill cards, traps, summary or completion copy directly — there is no build step.
   - Keep section IDs prefixed per page (`s4-…` … `s10-…`) so cross-page anchors stay unique.
   - Keep the time badges inside a lesson summing to about 50 minutes.
2. If you change questions, edit the matching bank under `quizzes[N]` in `assets/js/sprint-data.js` (`next`, `pass`, `items[{ q, options, answer, why }]`, where `answer` is the 0-based index of the correct option).
3. Hour metadata (short label, title, href, roadmap copy, `unlocked`) also lives in `HOURS` in `assets/js/sprint-data.js`. Stepper, roadmap cards, header pill, footer count and roadmap copy are rendered from it on every page.
4. Shared chrome (header pill, sprint map, roadmap shell, footer) is duplicated statically in each page for first paint; keep those fallbacks in sync with `HOURS` if you ever lock or add hours.

## Local preview

Just open `index.html` in a browser, or serve the folder for a GitHub Pages–like check:

```bash
npx serve .
```

No frameworks, no bundling, no dependencies beyond Google Fonts, Mermaid v11 and Lucide icons (CDN).
