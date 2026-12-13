# Codeforces Wrapped — Repository Overview

**Codeforces Wrapped** is a zero-build, client-side web application that fetches a user's Codeforces profile, submission history, and contest rating history to generate an interactive "Wrapped" summary (available in both a **Story** carousel view and a **Dashboard / Bento** grid view), personalized practice recommendations, a 1v1 friend comparison, and a downloadable 1080×1350 PNG poster.

---

## Directory Structure

```
files/
├── index.html                        # Root HTML copy (lacks favicon; references css/ and js/ directly)
└── codeforces-wrapped/
    ├── README.md                     # Quick-start instructions and file map
    ├── index.html                    # Main application entry point
    ├── css/
    │   ├── base.css                  # CSS variables, reset, ambient background, header
    │   ├── components.css            # Inputs, buttons, search panel, loader, topbar, segmented controls
    │   └── cards.css                 # Story/Bento views, cards, bar charts, heatmap, hour chart, duel grid
    └── js/                           # Global-scope scripts (loaded sequentially in index.html)
        ├── config.js                 # Constants (DAY, ALL_TAGS, RANK_THEMES) and shared state
        ├── utils.js                  # DOM/formatting helpers, rank theming, UI toggles
        ├── api.js                    # Codeforces API client, caching, and getWrap() orchestration
        ├── analysis.js               # Windowed submission analysis, persona generator, user summary
        ├── recommendations.js        # "Try These Next" practice plan generator and tab/shuffle UI
        ├── cards.js                  # Builds the card deck (buildExperience)
        ├── render.js                 # Card markup, Story/Bento view switching, animations, confetti
        ├── poster.js                 # 1080×1350 PNG poster canvas renderer and share link copier
        └── main.js                   # Keyboard/touch/click listeners and URL query param startup
```

---

## File-by-File Breakdown

### HTML & Documentation
- **`files/index.html`** & **`files/codeforces-wrapped/index.html`**
  - Both define the full single-page UI: ambient orb background, hidden `<canvas>` elements (`#confetti` and `#posterCanvas`), header, search panel (`#handle`, period selector `#rangeSeg`, collapsible 1v1 `#duelBox`, demo chips for `tourist`, `jiangly`, `ecnerwala`), `#loader`, and `#wrap` results container (`#storyView` and `#bentoView`).
  - `codeforces-wrapped/index.html` includes `<link rel="icon" href="https://codeforces.com/favicon.ico">`, whereas the root `files/index.html` omits it (and points to `css/...` and `js/...` relative to the root).
  - Scripts are loaded synchronously in order so they share a single global scope.
- **`files/codeforces-wrapped/README.md`**
  - Documents that no build step is required (just open `index.html` in a browser) and outlines the `css/` and `js/` structure.

### Stylesheets (`codeforces-wrapped/css/`)
- **`base.css`**
  - Defines dark-theme CSS custom properties (`--bg: #070b14`, `--panel`, `--accent`, `--accent-2`, `--good`, `--bad`, `--warn`, `--radius: 18px`).
  - Styles the `.ambient` dot-grid background with two animated floating `.orb` elements, `#confetti` overlay, and typography (`Inter`, `Space Grotesk`, `JetBrains Mono`).
- **`components.css`**
  - Styles form inputs, `.primary`/`.secondary` buttons, the glassmorphic `.search-shell`, `.demo-chip` pills, `#duelBox` toggle, `#message` alert area, `#loader` shimmer bar, `.topbar` profile pill, and `.segmented` controls.
- **`cards.css`**
  - Styles `#storyView` (single-card view with `.story-dots` progress bar and slide animations) and `#bentoView` (responsive CSS grid with `.card.wide` spanning 2 columns above 700px).
  - Adds mouse-tracking radial spotlight hover effects (`--mx`, `--my`), animated horizontal progress bars (`.bars-wrap`), the 10-column `.heat` activity grid, 24-hour `.hour-bars` chart, `.chips`/`.list` items, `.rec-tabs`, and `.duel-grid`.

### JavaScript Modules (`codeforces-wrapped/js/`)
1. **`config.js`**
   - Constants: `DAY` (`86400`), `ALL_TAGS` (31 Codeforces problem tags), and `RANK_THEMES` (8 rank-to-accent-color mappings from `newbie` to `legendary grandmaster`).
   - Shared state: `cards`, `current`, `navDir`, `viewMode`, `runId`, `cachedProblemset`, `lastSummary`, `rangeDays` (default `30`), `bundleCache`, and recommendation pools (`recPools`, `recPick`, `recTab`).
2. **`utils.js`**
   - Helpers: `$`, `esc` (HTML escaping), `pct`, `avg`, `dayKey`, `hourLabel`, `setMessage`, `periodText`, `periodShort`, `windowStart`, `hexToRgba`.
   - `applyRankTheme(rankStr)`: dynamically updates `--accent`, `--accent-2`, and `--accent-soft` CSS variables based on the user's Codeforces rank.
   - `barsHtml(rows)`, `quickTry(handle)`, and `toggleDuel()`.
3. **`api.js`**
   - `cfFetch(endpoint)`: calls `https://codeforces.com/api/` and validates `status === "OK"`.
   - `fetchUserBundle(handle)` & `loadBundle(handle)`: fetches `user.info`, `user.status`, and `user.rating` in parallel, caching results per handle in `bundleCache` so switching time periods does not re-fetch.
   - `getWrap()`: orchestrates loading the primary user (and optional rival), invokes `buildExperience()`, updates URL query params (`?handle=...&range=...`), and asynchronously triggers `getRecommendations()` to splice the **Try These Next** card into the deck.
4. **`analysis.js`**
   - `analyzeWindow(subs)`: groups submissions chronologically by problem (`contestId-index`), tracks attempts/ACs/first-try solves, and aggregates per-tag stats (`tried`, `solved`, `rate`, `perSolve`, `avgRating`, `score`). Identifies `strong` (rate ≥ 0.5, tried ≥ 3) and `weak` tags.
   - `getPersona(topTag, topHour, firstTryRate, topVerdict)`: combines time-of-day (`Midnight`, `Early Bird`, `Daylight`, `Evening`), top tag, and solving style (`Sniper`, `Optimizer`, `Warrior`, `Grinder`) into an archetype title.
   - `summarizeUser(bundle)`: filters submissions and rating updates to the active `rangeDays` window (`30`, `60`, `90`, or `0` for full career) and computes `hardestItem`, `firstTryRate`, `delta`, `bestRank`, and `spanDays`.
5. **`recommendations.js`**
   - `baseRating(allSubs, info)`: estimates current solving level from the last 90 days of ACs (or `info.rating - 200`, fallback `900`), clamped to `[800, 3300]` and rounded to 100.
   - `getRecommendations(allSubs, info)`: fetches `problemset.problems` once (`cachedProblemset`) and builds 3 pools of up to 24 unattempted problems sorted by `solvedCount`:
     - `weak` (**Fix weak spots**): weak tags at `[base, base + 200]`
     - `level` (**Level up**): strong tags at `[base + 100, base + 300]`
     - `explore` (**Explore new**): untouched tags at `[max(800, base - 200), base + 100]`
   - `pickRecs()`, `recInnerHtml()`, `setRecTab(k)`, `shuffleRec()`: randomly samples 4 problems per tab and updates `.rec-box` containers.
6. **`cards.js`**
   - `buildExperience(mainBundle, rivalBundle)`: populates the profile topbar, computes daily heatmap (latest 90 days), 24-hour distribution, failure verdicts, 200-point rating bands, first-half vs. second-half difficulty shift, pending upsolves (`heartbreaks`), and optional `1v1 Duel` comparison.
   - Populates `lastSummary` (for PNG export) and the `cards` array:
     - Output, Peak Solve, Contest Momentum, Consistency Grid, Peak Focus Clock, Strongest Topics, Weakest Topics, Rating Bands, Mistake Patterns, Pending Upsolves (conditional), 1v1 Duel (conditional), Untouched Topics, Your Archetype (with `celebrate: true`).
7. **`render.js`**
   - `cardMarkup(c, extraClass)` & `renderCurrentView()`: renders either the single-card `#storyView` or full-grid `#bentoView`.
   - `changeCard(step)`, `jumpCard(idx)`: handles Story navigation.
   - `animateInside(root)`: animates bar widths, hour bar heights, and `data-count` number count-ups via `requestAnimationFrame`.
   - `bindCardSpotlights()`: updates `--mx`/`--my` on card `mousemove`.
   - `fireConfetti()`: renders a 75-piece particle burst on `#confetti` canvas when viewing the Archetype card.
8. **`poster.js`**
   - `downloadPoster()`: draws a 1080×1350 PNG summary onto `#posterCanvas` (rank-tinted glow, handle, rank/rating, archetype, 4 key stats, 30-day heatmap, top 3 topics) and triggers a `<handle>-codeforces-wrapped.png` download.
   - `copyShareLink()`: copies `location.href` (including `?handle=` and `&range=`) to the clipboard.
9. **`main.js`**
   - Binds `Enter` key on `#handle` and `#rivalHandle`, `ArrowLeft`/`ArrowRight` keys and touch swipe gestures (`> 45px`) for Story mode, and click handlers on `#rangeSeg`.
   - On load, parses `?range=` and `?handle=` from `location.search` and auto-runs `getWrap()` if a handle is present.
