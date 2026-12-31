# Cloud Computing — 10-Hour Sprint

India Skills 2027 · District Level MCQ study notes.

**Live site (GitHub Pages):** https://deeppakhare.github.io/Cloud-Computing-Notes/

Static site — no build step, no server code. Open `index.html` locally or let GitHub Pages serve the repository root.

## Site structure

| File | Purpose |
| --- | --- |
| `index.html` | **Hour 1 — Cloud Foundations** (landing page; keeps the `#what-is-cloud` anchor) |
| `hour-2.html` | **Hour 2 — Security + Networking** |
| `assets/css/styles.css` | All styles: dark/light themes, layout, diagrams, quiz, print + responsive rules |
| `assets/js/sprint-data.js` | Single source of truth: hour metadata (stepper + roadmap), unlock flags, quiz banks |
| `assets/js/app.js` | Shared logic: theme, stepper, roadmap rendering, TOC, quizzes, checklists, copy summary, completion, Mermaid, reveal animations |
| PDFs | District & State sample papers (source material) |

Hours 3–10 are planned as `hour-3.html` … `hour-10.html` and stay locked until added.

## How progress is stored

Everything is saved in the browser's `localStorage` (shared across all hour pages):

- `cloud-sprint-theme` — `dark` or `light`
- `cloud-sprint-completed` — array of completed hour numbers, e.g. `[1, 2]`
- `cloud-sprint-h{N}-best` — best quiz score for hour `N`
- `cloud-sprint-h{N}-checklist` — checklist state for hour `N`, e.g. `{"c1":true,"quiz":true}`

## Adding the next hour

1. Copy `hour-2.html` to `hour-N.html` and edit:
   - `<title>`, `<meta name="description">`, skip link (`#lesson-N`), `data-hour="N"`, sidebar label, hero, route card, lesson sections, summary, quiz mount (`data-quiz="N"`), completion button (`data-complete-hour="N"`).
   - Prefix section IDs (`s3-…`, `s4-…`) so anchors stay unique per page.
2. Open `assets/js/sprint-data.js`:
   - Add the quiz under `quizzes[N]` (`next`, `pass`, `items`).
   - Set `unlocked: true` on hour `N` in `HOURS` (and update its `roadmap` copy if needed).
3. Done. Stepper, roadmap cards, header pill, footer count and roadmap copy update automatically on every page from `HOURS`.

## Local preview

Just open `index.html` in a browser, or serve the folder for a GitHub Pages–like check:

```bash
npx serve .
```

No frameworks, no bundling, no dependencies beyond Google Fonts, Mermaid v11 and Lucide icons (CDN).
