# ProSolve (Codeforces Wrapped) — Repository Overview

**ProSolve** (currently housed in `codeforces-wrapped/`) is a zero-build, client-side web application that turns a user's Codeforces profile, submission history, and contest rating history into an engaging **Wrapped** summary (Story carousel + Bento dashboard), a **Topic Roadmap** tracker, personalized practice recommendations, a **1v1 Rival Duel**, a downloadable **1080×1350 PNG poster**, and a curated **Topic-Wise Practice Sheet**.

---

## Current Progress (What's Built)

All core client-side features are implemented and live on `master` with no build step required:

1. **Engaging Opening & Hero Animations** (`codeforces-wrapped/index.html`, `css/hero.css`, `js/hero.js`)
   - Minimalist dark split-hero inspired by `img.jpeg` with an opening curtain reveal, staggered headline/CTA entrance, and a rotating 3D ASCII dot-matrix sphere (`#asciiSphere`) with mouse-tilt parallax.
   - **What We Do** 3-card feature strip (`01 / WRAPPED`, `02 / PRACTICE & DUEL`, `03 / ROADMAP`) with scroll-triggered reveals.
   - **Get Started** navigates to `sheet.html`; **Try Demo** scrolls to the workspace and loads `tourist`.
2. **Wrapped & Topic Roadmap Workspace** (Middle Section of `index.html`)
   - **Wrapped Mode**: Fetches `user.info`, `user.status`, and `user.rating` (cached per handle) across `30`, `60`, `90` days or `Full career`, generating 10+ insight cards, a 1v1 duel comparison, "Try These Next" recommendations, confetti, shareable URLs, and a 1080×1350 PNG poster export.
   - **Roadmap Mode**: Organizes all 31 Codeforces tags into 5 progressive tiers (*Foundations*, *Core Techniques*, *Data Structures & DP*, *Graphs & Trees*, *Strings, Math & Specialized*) with completion counts and `All` / `Completed` / `Remaining` filters.
3. **Topic-Wise Practice Sheet** (`codeforces-wrapped/sheet.html`, `css/sheet.css`, `js/sheet.js`)
   - Populated from `questions.txt` in exact category and topic-wise order with ascending ratings, technique tags, and direct Codeforces problem/tag links.
   - Supports `localStorage` completion tracking (`cf_sheet_done_v1`), one-click **Sync AC** from any Codeforces handle (`user.status`), category/status/rating-band filters, search, collapsible topic cards, and a 5-stage **Suggested Learning Order** guide.

---

## Future Goals (Roadmap for Collaborators)

These are the next milestones to take **ProSolve** forward:

- **Single Canonical Entry Point**: Clean up or redirect the legacy root `files/index.html` to `codeforces-wrapped/index.html` (or promote `codeforces-wrapped/` to the repository root) so deployments have one entry point.
- **Cross-Page Handle & State Sharing**: Pass the active Codeforces handle between `index.html` (Wrapped/Roadmap) and `sheet.html` (Practice Sheet) via `localStorage` or `?handle=` so users don't have to re-enter their handle.
- **Spaced Repetition & Sheet Enhancements**: Implement the "re-solve after a few days" rule from `questions.txt` with due-date reminders, personal problem notes, and editorial links.
- **Persistence & Accounts (Optional Backend)**: Add optional authentication/cloud sync for cross-device progress, saved duels, and friend leaderboards.
- **Multi-Platform Expansion**: Extend ProSolve's Wrapped, Roadmap, and Practice Sheet model beyond Codeforces (e.g., AtCoder, LeetCode).
- **Testing & CI**: Add automated browser/smoke tests and lint checks on pull requests.

---

## Directory Structure

```
files/
├── index.html                        # Legacy root HTML copy (lacks hero, favicon & roadmap mode)
├── overview.md                       # Repository overview, current progress, future goals, and file map
├── curr_updated                      # Earlier update notes placeholder
├── curr_updated.md                   # Update log tracking completed feature milestones
├── questions.txt                     # Source topic-wise Codeforces problem list & learning order
├── img.jpeg                          # Visual design reference for the hero layout & ASCII sphere
└── codeforces-wrapped/
    ├── README.md                     # Quick-start instructions and file map
    ├── favicon.svg                   # SVG site icon
    ├── index.html                    # Main application entry point (Hero + Wrapped + Roadmap)
    ├── sheet.html                    # Topic-wise Practice Sheet page
    ├── css/
    │   ├── base.css                  # CSS variables, reset, ambient background, header
    │   ├── components.css            # Inputs, buttons, search panel, loader, topbar, segmented controls
    │   ├── cards.css                 # Story/Bento views, cards, bar charts, heatmap, hour chart, duel grid, roadmap styles
    │   ├── hero.css                  # Opening curtain, hero split layout, ASCII sphere, what-we-do strip, scroll reveals
    │   └── sheet.css                 # Practice sheet sticky nav, filters, topic accordions, rating badges, problem rows
    └── js/                           # Global-scope scripts (loaded sequentially in index.html)
        ├── config.js                 # Constants (DAY, ALL_TAGS, RANK_THEMES) and shared state
        ├── utils.js                  # DOM/formatting helpers, rank theming, UI toggles
        ├── api.js                    # Codeforces API client, caching, and getWrap() orchestration
        ├── analysis.js               # Windowed submission analysis, persona generator, user summary
        ├── recommendations.js        # "Try These Next" practice plan generator and tab/shuffle UI
        ├── cards.js                  # Builds the card deck (buildExperience)
        ├── render.js                 # Card markup, Story/Bento view switching, animations, confetti
        ├── poster.js                 # 1080×1350 PNG poster canvas renderer and share link copier
        ├── roadmap.js                # Topic Roadmap view, tag grouping, completion tracking, and filters
        ├── hero.js                   # Rotating 3D ASCII sphere animation, scroll reveals, and hero CTA helpers
        ├── sheet.js                  # Topic-wise Practice Sheet data, filters, localStorage progress, and CF AC sync
        └── main.js                   # Keyboard/touch/click listeners and URL query param startup
```

---

## File-by-File Breakdown

### HTML, Assets & Documentation
- **`files/codeforces-wrapped/index.html`**
  - Main single-page UI: opening curtain, split hero (`#asciiSphere`, **Get Started** → `sheet.html`, **Try Demo**), **What We Do** strip, and the middle `#workspaceSection` containing the **Wrapped / Roadmap** mode switcher (`#wrappedAppBtn`, `#roadmapAppBtn`), search panel (`#handle`, `#rangeSeg`, `#duelBox`), `#loader`, `#wrap` (`#storyView` and `#bentoView`), and `#roadmapView`.
- **`files/codeforces-wrapped/sheet.html`**
  - Dedicated Topic-Wise Practice Sheet page with sticky progress/sync navbar, 5-stage Suggested Learning Order banner, category/status/rating/search filters, and collapsible topic cards.
- **`files/index.html`**
  - Earlier root HTML copy without the hero, `favicon.svg`, or Roadmap mode switcher, pointing to `css/...` and `js/...` relative to the root.
- **`files/codeforces-wrapped/favicon.svg`**
  - Vector favicon for the application.
- **`files/codeforces-wrapped/README.md`**
  - Documents that no build step is required (open `index.html` in a browser) and outlines the `css/` and `js/` structure.
- **`files/curr_updated.md`** / **`files/questions.txt`** / **`files/img.jpeg`**
  - Project update tracker, curated problem list source, and hero visual reference.

### Stylesheets (`codeforces-wrapped/css/`)
- **`base.css`**: Dark-theme CSS custom properties (`--bg: #070b14`, `--panel`, `--accent`, `--accent-2`, `--good`, `--bad`, `--warn`), `.ambient` dot-grid and floating `.orb` elements, `#confetti`, and typography (`Inter`, `Space Grotesk`, `JetBrains Mono`).
- **`components.css`**: Form inputs, `.primary`/`.secondary` buttons, `.mode-switcher`, `.search-shell`, `.demo-chip` pills, `#duelBox`, `#message`, `#loader`, `.topbar`, and `.segmented` controls.
- **`cards.css`**: `#storyView`, `#bentoView`, mouse-tracking spotlight hover (`--mx`, `--my`), `.bars-wrap`, 10-column `.heat` activity grid, 24-hour `.hour-bars`, `.rec-tabs`, `.duel-grid`, and Topic Roadmap cards/filters.
- **`hero.css`**: Opening curtain lift animation, staggered hero text reveal, split hero grid, `#asciiSphere` container, `.info-strip` cards, `.workspace-section` framing, and `.reveal-on-scroll` transitions (with `prefers-reduced-motion` support).
- **`sheet.css`**: Sticky `.sheet-nav` bar, `.order-banner`, `.filter-pill` controls, collapsible `.topic-card-sheet` accordions, `.problem-row` grid, and color-coded `.rating-badge` styles.

### JavaScript Modules (`codeforces-wrapped/js/`)
1. **`config.js`** — Constants (`DAY`, `ALL_TAGS`, `RANK_THEMES`) and shared state (`cards`, `rangeDays`, `bundleCache`, `appMode`, `lastBundle`, `roadmapFilter`, etc.).
2. **`utils.js`** — DOM/formatting helpers, `applyRankTheme(rankStr)`, `barsHtml(rows)`, `quickTry(handle)`, and `toggleDuel()`.
3. **`api.js`** — `cfFetch(endpoint)`, `fetchUserBundle(handle)`, `loadBundle(handle)`, and `getWrap()` orchestration (routing to `renderRoadmap()` or `buildExperience()` + `getRecommendations()`).
4. **`analysis.js`** — `analyzeWindow(subs)`, `getPersona(...)`, and `summarizeUser(bundle)`.
5. **`recommendations.js`** — `baseRating(...)`, `getRecommendations(...)`, `pickRecs()`, `recInnerHtml()`, `setRecTab(k)`, and `shuffleRec()`.
6. **`cards.js`** — `buildExperience(mainBundle, rivalBundle)` constructing all Wrapped insight cards and `lastSummary`.
7. **`render.js`** — `cardMarkup()`, `renderCurrentView()`, Story navigation (`changeCard`, `jumpCard`), `animateInside()`, `bindCardSpotlights()`, and `fireConfetti()`.
8. **`poster.js`** — `downloadPoster()` (1080×1350 PNG canvas) and `copyShareLink()`.
9. **`roadmap.js`** — `ROADMAP_GROUPS` (31 tags in 5 tiers), `setAppMode(mode)`, `analyzeRoadmap(subs)`, `setRoadmapFilter(filter)`, and `renderRoadmap(bundle)`.
10. **`hero.js`** — Rotating 3D ASCII dot-matrix sphere (`#asciiSphere`), `IntersectionObserver` scroll reveals, `scrollToWorkspace()`, and `tryDemoHero()`.
11. **`sheet.js`** — Self-contained script for `sheet.html` containing `SHEET_DATA` (all topics & problems from `questions.txt`), `localStorage` persistence, `syncSheetFromCF()`, and category/status/rating/search filtering.
12. **`main.js`** — Keyboard/touch/click listeners and URL query parameter startup (`?range=`, `?mode=`, `?handle=`).
