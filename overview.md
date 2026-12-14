# ProSolve (Codeforces Wrapped) — Repository Overview

**ProSolve** (currently housed in `codeforces-wrapped/`) is an evolving competitive programming & problem-solving platform. Today it is a zero-build, client-side Codeforces web app featuring an interactive **Wrapped** summary (Story carousel + Bento dashboard), a **Topic Roadmap** tracker, personalized recommendations, a **1v1 Rival Duel**, a **1080×1350 PNG poster** export, and a curated **Topic-Wise Practice Sheet**. Long-term (outlined in `idea.md`), ProSolve aims to become a personalized, multi-platform training & community hub.

---

## Product Vision & Long-Term Architecture (`idea.md`)

ProSolve is designed to give beginner-to-pro programmers clear direction instead of random problem grinding, tailored to **three user tracks**:
1. **ICPC Prep** — Speed, execution, and mock ICPC-style contest practice.
2. **DSA / Interview Prep** — Interview-oriented problem sets and a mock interview section.
3. **General Problem-Solving & Contest Growth** — Targeted practice to perform better in upcoming contests.

### Planned Core Systems & Pages
- **Onboarding & Multi-Platform Auth**: Sign-in/log-in flow where users link handles across **Codeforces, CodeChef, AtCoder, and LeetCode** (with consent) and answer onboarding questions so the app can analyze submission history and unsolved counts.
- **Daily Quest / Mission Engine**: Serves daily curated problems filtered by:
  - Solved vs. unsolved history
  - Untouched topics expected at the user's rating range (with a slight threshold above current rating)
  - Weak topics where the user historically took longer to break down and implement
- **Planned App Structure**:
  1. **Landing Page**: Product introduction + *Get Started* → Sign-in / Log-in & new-user handle/goal onboarding.
  2. **Main Page**: Curated resources, additional practice problems, and track-specific modules (Mock Interview for DSA, Mock ICPC for ICPC).
  3. **Profile Page**: Unified ratings across all linked platforms, improvement graphs, streaks, and heatmaps.
  4. **Contributions Section**: Community-contributed code and video solutions (in any language) for past contests across platforms, with optional pre-upload checks.
  5. **Daily Mission Section**: Adaptive daily problem queue driven by recent performance.

---

## Current Progress (What's Built Today)

All core client-side Codeforces features are implemented and live on `master` with no build step required:

1. **Engaging Opening & Hero Animations** (`codeforces-wrapped/index.html`, `css/hero.css`, `js/hero.js`)
   - Minimalist dark split-hero inspired by `img.jpeg` with an opening curtain reveal, staggered headline/CTA entrance, and a rotating 3D ASCII dot-matrix sphere (`#asciiSphere`) with mouse-tilt parallax.
   - **What We Do** 3-card feature strip (`01 / WRAPPED`, `02 / PRACTICE & DUEL`, `03 / ROADMAP`) with scroll-triggered reveals.
   - **Get Started** navigates to `sheet.html`; **Try Demo** scrolls to the workspace and loads `tourist`.
2. **Wrapped & Topic Roadmap Workspace** (Middle Section of `index.html`)
   - **Wrapped Mode**: Fetches `user.info`, `user.status`, and `user.rating` (cached per handle) across `30`, `60`, `90` days or `Full career`, generating 10+ insight cards, a 1v1 duel comparison, "Try These Next" recommendations, confetti, shareable URLs, and a 1080×1350 PNG poster export.
   - **Roadmap Mode**: Organizes all 31 Codeforces tags into 5 progressive tiers (*Foundations*, *Core Techniques*, *Data Structures & DP*, *Graphs & Trees*, *Strings, Math & Specialized*) with completion counts and `All` / `Completed` / `Remaining` filters.
3. **Personalized Practice Engine & Local Problem DB** (`codeforces-wrapped/sheet.html`, `css/sheet.css`, `js/problem_db.js`, `js/sheet.js`)
   - Local curated database (`PROBLEM_DB`) organized into the 5 Roadmap sections (*Foundations*: 38, *Core Techniques*: 32, *Data Structures & DP*: 32, *Graphs & Trees*: 32, *Strings, Math & Specialized*: 33 — 167 total logic & patience-building problems).
   - Entering a Codeforces handle fetches `user.info` and `user.status` to generate:
     - **Recovery & Weak Topics**: Unsolved CF attempts + curated weak-topic picks within `currRating ± 200`.
     - **Level-Up in Solved Topics**: Challenging curated picks in solved topics within `currRating ± 200`.
     - **Untouched Topics**: Curated picks in untouched topics within `currRating ± 100` plus foundational warmups below.

---

## Future Goals (Next Milestones for Collaborators)

To bridge the current Codeforces-only MVP to the full `idea.md` vision:

- **Entry Point & Auth Flow**: Retiring/redirecting the legacy root `files/index.html`, adding real sign-in/log-in, and routing *Get Started* through onboarding (handle linking + track selection: ICPC / DSA / Contest Growth).
- **Multi-Platform Integrations**: Add API/handle ingestion for **CodeChef, AtCoder, and LeetCode** alongside Codeforces, and unify them into the **Profile Page** (cross-platform ratings, streaks, heatmaps).
- **Daily Mission & Spaced Repetition**: Build the adaptive Daily Quest generator (untouched topics above rating threshold + slow/weak topics) and spaced-repetition "re-solve after a few days" reminders on `sheet.html`.
- **Track-Specific Practice Modes**: Add the **Mock Interview** module (DSA track) and **Mock ICPC** practice module (ICPC track) on the Main Page.
- **Community Contributions**: Build backend storage/moderation for user-submitted code & video solutions to past contests.
- **Cross-Page State & Testing**: Share active handles/preferences across `index.html` and `sheet.html`, and add automated UI/smoke tests.

---

## Directory Structure

```
files/
├── index.html                        # Legacy root HTML copy (lacks hero, favicon & roadmap mode)
├── overview.md                       # Repository overview, current progress, future goals, and file map
├── curr_updated                      # Earlier update notes placeholder
├── curr_updated.md                   # Update log tracking completed feature milestones
├── idea.md                           # Full ProSolve product vision, tracks, and planned pages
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
        ├── problem_db.js             # Local curated DB (5 Roadmap sections, 32-38 problems/section)
        ├── sheet.js                  # Personalized Practice Engine + Curated DB browser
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
- **`files/curr_updated.md`** / **`files/idea.md`** / **`files/questions.txt`** / **`files/img.jpeg`**
  - Project update tracker, full ProSolve product vision, curated problem list source, and hero visual reference.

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
11. **`problem_db.js`** & **`sheet.js`** — `PROBLEM_DB` (167 curated logic/patience-building problems across the 5 Roadmap sections) plus the Personalized Practice Engine (`buildPersonalizedPlan()`, `analyzeAndBuildSheet()`) and 5-section DB browser.
12. **`main.js`** — Keyboard/touch/click listeners and URL query parameter startup (`?range=`, `?mode=`, `?handle=`).
