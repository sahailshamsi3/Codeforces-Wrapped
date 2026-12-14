# ProSolve (Codeforces Wrapped) — Project Summary

This document summarizes everything built and updated in **ProSolve** so far.

---

## Timeline of Updates

### 1. Repository Audit & Foundation
- Audited the existing `codeforces-wrapped/` client-side application (Story carousel, Bento dashboard, 1v1 Duel, "Try These Next" recommendations, 1080×1350 PNG poster export, and 31-tag Topic Roadmap).
- Updated `overview.md` with a complete directory map, file-by-file breakdown, current progress, and future goals aligned with `idea.md`.

### 2. Update-1 — Engaging Opening, Animations & Middle Workspace
- **Split-Hero Opening** (`codeforces-wrapped/index.html`, `css/hero.css`, `js/hero.js`):
  - Built a minimalist dark split-hero inspired by `img.jpeg` featuring *"Codeforces in Motion"*, a clear explanation of what ProSolve does, and **Get Started** / **Try Demo** CTAs.
  - Added a 3-card **What We Do** strip (`01 / WRAPPED`, `02 / PRACTICE & DUEL`, `03 / ROADMAP`).
- **Animations**:
  - Opening curtain lift reveal with staggered headline/CTA entrance.
  - Interactive rotating **3D ASCII Dot-Matrix Sphere** (`#asciiSphere`) with mouse-tilt parallax.
  - `IntersectionObserver` scroll-triggered reveals (with `prefers-reduced-motion` support).
- **Middle Workspace**: Moved the **Wrapped / Roadmap** mode switcher, search panel, and results into `#workspaceSection` in the middle portion of the page.

### 3. Update-2 — Dedicated Practice Sheet Page
- Built `codeforces-wrapped/sheet.html`, `css/sheet.css`, and `js/sheet.js` and wired the hero **Get Started** button directly to `sheet.html`.
- Organized curated Codeforces problems from `questions.txt` into topic-wise sections with ascending ratings, tag links, and filters.

### 4. Update-3 — Local Problem Database & Personalized Practice Engine
- Replaced the static classic sheet with **`codeforces-wrapped/js/problem_db.js`** (`PROBLEM_DB`), containing **167 curated logic- & patience-building problems** across the 5 Roadmap sections (32–38 problems per section):
  - *Foundations* (38)
  - *Core Techniques* (32)
  - *Data Structures & DP* (32)
  - *Graphs & Trees* (32)
  - *Strings, Math & Specialized* (33)
- Upgraded **`codeforces-wrapped/js/sheet.js`** into a personalized analysis engine:
  - Fetches `user.info` and `user.status` from the Codeforces API for the entered handle.
  - **Recovery & Weak Topics**: Surfaces actual unsolved CF attempts plus curated weak-topic picks in `currRating ± 200`.
  - **Stretch & Patience (Solved Topics)**: Picks challenging curated problems in solved topics within `currRating ± 200`.
  - **Explore Untouched Topics**: Picks problems in untouched topics within `currRating ± 100` plus foundational warmups below `currRating - 100`.
  - Includes a **Curated DB (5 Sections)** browser tab.

### 5. Update-4 (In Progress) — Auto-Synced Sheet & Study/Focus Theme
- Remove manual question-marking in the personalized practice sheet and auto-refresh from the Codeforces API every 45 seconds.
- Refine the background and button palette into a calm, distraction-free **study & focus** theme.
