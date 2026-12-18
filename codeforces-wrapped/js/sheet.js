/* ===== Personalized Practice Engine (uses PROBLEM_DB + Codeforces API) ===== */
const CACHE_KEY = "prosolve_user_cache_v1";
const PROFILE_KEY = "prosolve_profile_v1";
const ALL_CF_TAGS = [
    "implementation", "math", "greedy", "dp", "data structures", "brute force", "constructive algorithms",
    "graphs", "sortings", "binary search", "dfs and similar", "trees", "strings", "number theory", "combinatorics",
    "two pointers", "bitmasks", "geometry", "dsu", "shortest paths", "probabilities", "divide and conquer", "hashing",
    "games", "matrices", "flows", "string suffix structures", "graph matchings", "fft", "2-sat", "ternary search"
];

let sheetView = "personal"; // "personal" | "db"
let activeDbSection = "all";
let dbSearchQuery = "";
let userPlan = null; // populated after handle analysis
let isSyncing = false;

function escHtml(s) {
    return String(s).replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[m]));
}

function problemUrl(id) {
    const m = String(id).match(/^(\d+)([A-Z]\d*)$/i);
    if (!m) return "https://codeforces.com/problemset";
    return `https://codeforces.com/problemset/problem/${m[1]}/${m[2].toUpperCase()}`;
}

function ratingClass(r) {
    if (!r) return "r-gray";
    if (r < 900) return "r-gray";
    if (r < 1200) return "r-green";
    if (r < 1400) return "r-cyan";
    if (r < 1600) return "r-blue";
    if (r < 1900) return "r-purple";
    if (r < 2100) return "r-orange";
    return "r-red";
}

function showSyncPill(label) {
    const pill = document.getElementById("autoSyncPill");
    const txt = document.getElementById("autoSyncText");
    if (pill && txt) {
        pill.style.display = "inline-flex";
        txt.textContent = label;
    }
}

function setSheetView(view) {
    sheetView = view === "db" ? "db" : "personal";
    document.getElementById("tabPersonal").classList.toggle("active", sheetView === "personal");
    document.getElementById("tabDb").classList.toggle("active", sheetView === "db");
    document.getElementById("dbControls").style.display = sheetView === "db" ? "block" : "none";
    renderCurrentSheetView();
}

function quickSheetTry(handle) {
    document.getElementById("sheetHandle").value = handle;
    analyzeAndBuildSheet();
}

function allDbProblems() {
    const seen = new Set();
    const list = [];
    for (const sec of PROBLEM_DB) {
        for (const p of sec.problems) {
            if (seen.has(p.id)) continue;
            seen.add(p.id);
            list.push({ ...p, section: sec.section });
        }
    }
    return list;
}

function buildPersonalizedPlan(info, subs) {
    const currRating = info.rating || 1000;
    const solvedIds = new Set();
    const problemMap = new Map();

    for (const s of subs) {
        if (!s.problem || !s.problem.contestId || !s.problem.index) continue;
        const pid = `${s.problem.contestId}${String(s.problem.index).toUpperCase()}`;
        if (!problemMap.has(pid)) {
            problemMap.set(pid, {
                id: pid,
                name: s.problem.name || pid,
                rating: s.problem.rating || 0,
                tags: s.problem.tags || [],
                attempts: 0,
                solved: false,
                lastTime: s.creationTimeSeconds || 0
            });
        }
        const entry = problemMap.get(pid);
        entry.attempts++;
        if (s.creationTimeSeconds > entry.lastTime) entry.lastTime = s.creationTimeSeconds;
        if (s.verdict === "OK") {
            entry.solved = true;
            solvedIds.add(pid);
        }
    }

    // Per-tag stats
    const tagStats = {};
    for (const t of ALL_CF_TAGS) {
        tagStats[t] = { tried: 0, solved: 0, unsolved: 0 };
    }
    const attemptedUnsolved = [];
    for (const p of problemMap.values()) {
        for (const t of p.tags) {
            if (!tagStats[t]) tagStats[t] = { tried: 0, solved: 0, unsolved: 0 };
            tagStats[t].tried++;
            if (p.solved) tagStats[t].solved++;
            else tagStats[t].unsolved++;
        }
        if (!p.solved) attemptedUnsolved.push(p);
    }

    const weakTags = new Set();
    const solvedTags = new Set();
    const untouchedTags = new Set();

    for (const t of ALL_CF_TAGS) {
        const st = tagStats[t];
        if (st.tried === 0) {
            untouchedTags.add(t);
        } else {
            if (st.solved > 0) solvedTags.add(t);
            if (st.unsolved > 0 || (st.tried >= 2 && st.solved / st.tried < 0.6)) {
                weakTags.add(t);
            }
        }
    }

    // 1. Actual unsolved CF attempts (prioritize within currRating +- 200, then nearest)
    const min200 = Math.max(800, currRating - 200);
    const max200 = currRating + 200;
    const min100 = Math.max(800, currRating - 100);
    const max100 = currRating + 100;

    attemptedUnsolved.sort((a, b) => {
        const aIn = a.rating >= min200 && a.rating <= max200 ? 0 : 1;
        const bIn = b.rating >= min200 && b.rating <= max200 ? 0 : 1;
        if (aIn !== bIn) return aIn - bIn;
        return b.lastTime - a.lastTime;
    });

    const dbPool = allDbProblems().filter(p => !solvedIds.has(p.id));

    // Bucket 1B: Curated DB problems in weak/unsolved topics within currRating +- 200
    const weakDb = dbPool
        .filter(p => p.rating >= min200 && p.rating <= max200 && p.tags.some(t => weakTags.has(t)))
        .sort((a, b) => Math.abs(a.rating - currRating) - Math.abs(b.rating - currRating))
        .slice(0, 14);

    // Bucket 2: Challenging problems in solved topics within currRating +- 200 (prefer >= currRating first)
    const weakUsedIds = new Set(weakDb.map(p => p.id));
    const solvedChallengeDb = dbPool
        .filter(p => !weakUsedIds.has(p.id) && p.rating >= min200 && p.rating <= max200 && p.tags.some(t => solvedTags.has(t)))
        .sort((a, b) => {
            const aUp = a.rating >= currRating ? 0 : 1;
            const bUp = b.rating >= currRating ? 0 : 1;
            if (aUp !== bUp) return aUp - bUp;
            return b.rating - a.rating;
        })
        .slice(0, 16);

    // Bucket 3: Untouched topics -> currRating +- 100 AND below (< currRating - 100)
    const usedIds = new Set([...weakUsedIds, ...solvedChallengeDb.map(p => p.id)]);
    const untouchedInRange = dbPool
        .filter(p => !usedIds.has(p.id) && p.rating >= min100 && p.rating <= max100 && p.tags.some(t => untouchedTags.has(t)))
        .sort((a, b) => a.rating - b.rating)
        .slice(0, 12);

    const untouchedBelow = dbPool
        .filter(p => !usedIds.has(p.id) && p.rating < min100 && p.tags.some(t => untouchedTags.has(t)))
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 12);

    return {
        info,
        currRating,
        min200,
        max200,
        min100,
        max100,
        solvedIds,
        solvedCount: solvedIds.size,
        unsolvedAttempts: attemptedUnsolved.slice(0, 14),
        totalUnsolvedAttempts: attemptedUnsolved.length,
        weakTags: [...weakTags],
        solvedTags: [...solvedTags],
        untouchedTags: [...untouchedTags],
        weakDb,
        solvedChallengeDb,
        untouchedInRange,
        untouchedBelow
    };
}

async function analyzeAndBuildSheet(silent = false) {
    if (isSyncing) return;
    const input = document.getElementById("sheetHandle");
    const btn = document.getElementById("analyzeBtn");
    const msg = document.getElementById("sheetStatusMsg");
    const txt = document.getElementById("autoSyncText");
    const handle = input.value.trim();

    if (!handle) {
        msg.style.color = "var(--bad)";
        msg.textContent = "Please enter your Codeforces handle.";
        input.focus();
        return;
    }

    isSyncing = true;
    if (!silent) {
        btn.disabled = true;
        btn.textContent = "Analyzing...";
        msg.style.color = "var(--muted)";
        msg.textContent = `Fetching profile & submissions for ${handle}...`;
    } else if (txt) {
        txt.textContent = "Syncing CF...";
    }

    try {
        const [infoRes, statusRes] = await Promise.all([
            fetch("https://codeforces.com/api/user.info?handles=" + encodeURIComponent(handle)).then(r => r.json()),
            fetch("https://codeforces.com/api/user.status?handle=" + encodeURIComponent(handle)).then(r => r.json())
        ]);

        if (infoRes.status !== "OK") throw new Error(infoRes.comment || "Failed to load user info");
        if (statusRes.status !== "OK") throw new Error(statusRes.comment || "Failed to load submissions");

        userPlan = buildPersonalizedPlan(infoRes.result[0], statusRes.result);

        const url = new URL(location.href);
        url.searchParams.set("handle", userPlan.info.handle);
        history.replaceState(null, "", url);

        const nowStr = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
        msg.style.color = "var(--good)";
        msg.textContent = `Synced ${userPlan.info.handle} (rating ${userPlan.currRating}) at ${nowStr}.`;

        try {
            localStorage.setItem(CACHE_KEY, JSON.stringify({
                handle: userPlan.info.handle,
                info: infoRes.result[0],
                subs: statusRes.result,
                fetchedAt: Date.now()
            }));
        } catch (e) { }

        showSyncPill(`Synced ${nowStr}`);
        if (!silent) setSheetView("personal");
        else renderCurrentSheetView();
    } catch (err) {
        msg.style.color = "var(--bad)";
        msg.textContent = "Could not load handle: " + err.message;
    } finally {
        isSyncing = false;
        btn.disabled = false;
        btn.textContent = "Build My Sheet";
    }
}

function problemRowHtml(p) {
    const isDone = Boolean(userPlan && userPlan.solvedIds && userPlan.solvedIds.has(p.id));
    const url = problemUrl(p.id);
    const primaryTag = p.tags && p.tags.length ? p.tags[0] : "";
    return `<div class="problem-row ${isDone ? "is-done" : ""}">
        <span class="prob-status-dot" title="${isDone ? "Solved on Codeforces" : "Synced automatically from Codeforces"}">${isDone ? "&#10003;" : "&bull;"}</span>
        <div class="prob-id">${escHtml(p.id)}</div>
        <div class="prob-name-wrap">
            <a class="prob-link" href="${escHtml(url)}" target="_blank" rel="noopener">${escHtml(p.name)}</a>
            ${primaryTag ? `<span class="prob-tag-pill">${escHtml(primaryTag)}</span>` : ""}
            ${p.note ? `<span class="prob-note-pill">${escHtml(p.note)}</span>` : ""}
        </div>
        <span class="rating-badge ${ratingClass(p.rating)}">${p.rating || "Unrated"}</span>
        <a class="prob-solve-btn" href="${escHtml(url)}" target="_blank" rel="noopener">Solve &#8599;</a>
    </div>`;
}

function renderProfileBanner() {
    const el = document.getElementById("profileBanner");
    if (!userPlan || sheetView !== "personal") {
        el.style.display = "none";
        return;
    }
    const { info, currRating, solvedCount, totalUnsolvedAttempts, untouchedTags } = userPlan;
    el.style.display = "flex";
    el.innerHTML = `
        <div class="profile-pill">
            <img class="avatar" alt="Avatar" src="${escHtml(info.titlePhoto || info.avatar || "")}" />
            <div class="profile-meta">
                <strong>${escHtml(info.handle)}</strong>
                <span>${escHtml(info.rank || "Unrated")} &middot; Rating ${currRating}</span>
            </div>
        </div>
        <div class="profile-stats-grid">
            <div class="p-stat"><span>Solved on CF</span><strong>${solvedCount}</strong></div>
            <div class="p-stat"><span>Unsolved Attempts</span><strong>${totalUnsolvedAttempts}</strong></div>
            <div class="p-stat"><span>Untouched Topics</span><strong>${untouchedTags.length}</strong></div>
            <div class="p-stat"><span>Target Band</span><strong>${userPlan.min200}&ndash;${userPlan.max200}</strong></div>
        </div>
    `;
}

function renderPersonalView() {
    const container = document.getElementById("sheetContainer");
    renderProfileBanner();

    if (!userPlan) {
        container.innerHTML = `<div class="sheet-empty">
            <h3>Enter your Codeforces handle above</h3>
            <p>ProSolve will analyze your submission history against our curated 5-section database (167 logic &amp; patience-building problems) to build your custom recovery, level-up, and untouched-topic sheet.</p>
        </div>`;
        return;
    }

    const p = userPlan;
    const html = [];

    // 1. Unsolved & Weak-Topic Recovery (currRating +- 200)
    const unsolvedRows = p.unsolvedAttempts.map(item => problemRowHtml({ ...item, note: `${item.attempts} attempt${item.attempts === 1 ? "" : "s"}` })).join("");
    const weakDbRows = p.weakDb.map(item => problemRowHtml(item)).join("");
    html.push(`<section class="bucket-card">
        <div class="bucket-head">
            <div>
                <div class="bucket-eyebrow">01 / RECOVERY &amp; WEAK TOPICS</div>
                <h2>Unsolved Attempts &amp; Weak-Topic Sets</h2>
                <p>Problems you attempted without AC on Codeforces, plus curated weak-topic picks in <strong>${p.min200}&ndash;${p.max200}</strong> (currRating &plusmn;200).</p>
            </div>
            <span class="bucket-badge">${p.unsolvedAttempts.length + p.weakDb.length} problems</span>
        </div>
        ${unsolvedRows ? `<div class="bucket-subhead">Your Unsolved Codeforces Attempts</div>${unsolvedRows}` : ""}
        ${weakDbRows ? `<div class="bucket-subhead">Curated Weak-Topic Practice (${p.min200}&ndash;${p.max200})</div>${weakDbRows}` : ""}
        ${!unsolvedRows && !weakDbRows ? `<div class="sheet-empty"><p>No unsolved attempts or weak-topic gaps found in ${p.min200}&ndash;${p.max200}.</p></div>` : ""}
    </section>`);

    // 2. Level-Up in Solved Topics (currRating +- 200)
    const challengeRows = p.solvedChallengeDb.map(item => problemRowHtml(item)).join("");
    html.push(`<section class="bucket-card">
        <div class="bucket-head">
            <div>
                <div class="bucket-eyebrow">02 / STRETCH &amp; PATIENCE</div>
                <h2>Challenging Picks in Solved Topics</h2>
                <p>Logic-building problems from topics you already solve, tuned to <strong>${p.min200}&ndash;${p.max200}</strong> (currRating &plusmn;200) to push your ceiling.</p>
            </div>
            <span class="bucket-badge">${p.solvedChallengeDb.length} problems</span>
        </div>
        ${challengeRows || `<div class="sheet-empty"><p>No unattempted curated picks left in ${p.min200}&ndash;${p.max200} for your solved topics.</p></div>`}
    </section>`);

    // 3. Untouched Topics (currRating +- 100 & Below)
    const untouchedRangeRows = p.untouchedInRange.map(item => problemRowHtml(item)).join("");
    const untouchedBelowRows = p.untouchedBelow.map(item => problemRowHtml(item)).join("");
    html.push(`<section class="bucket-card">
        <div class="bucket-head">
            <div>
                <div class="bucket-eyebrow">03 / EXPLORE UNTOUCHED TOPICS</div>
                <h2>New Topics (${p.min100}&ndash;${p.max100} &amp; Foundations Below)</h2>
                <p>Topics you haven&rsquo;t attempted yet (${p.untouchedTags.length} untouched), kept in <strong>${p.min100}&ndash;${p.max100}</strong> (currRating &plusmn;100) plus foundational problems below.</p>
            </div>
            <span class="bucket-badge">${p.untouchedInRange.length + p.untouchedBelow.length} problems</span>
        </div>
        ${untouchedRangeRows ? `<div class="bucket-subhead">At Your Rating (${p.min100}&ndash;${p.max100})</div>${untouchedRangeRows}` : ""}
        ${untouchedBelowRows ? `<div class="bucket-subhead">Foundational Warmups (Below ${p.min100})</div>${untouchedBelowRows}` : ""}
        ${!untouchedRangeRows && !untouchedBelowRows ? `<div class="sheet-empty"><p>You have already explored all topics in the curated database!</p></div>` : ""}
    </section>`);

    container.innerHTML = html.join("");
}

function renderDbSectionPills() {
    const el = document.getElementById("dbSectionFilters");
    const items = ["all", ...PROBLEM_DB.map(s => s.section)];
    el.innerHTML = items.map(s =>
        `<button type="button" class="filter-pill ${s === activeDbSection ? "active" : ""}" data-sec="${escHtml(s)}">${s === "all" ? "All Sections (5)" : escHtml(s)}</button>`
    ).join("");
}

function renderDbView() {
    renderProfileBanner();
    renderDbSectionPills();
    const container = document.getElementById("sheetContainer");
    const q = dbSearchQuery.trim().toLowerCase();

    const blocks = PROBLEM_DB
        .filter(sec => activeDbSection === "all" || sec.section === activeDbSection)
        .map(sec => {
            const filtered = sec.problems.filter(p => {
                if (!q) return true;
                return `${p.id} ${p.name} ${p.tags.join(" ")} ${p.note || ""}`.toLowerCase().includes(q);
            });
            if (!filtered.length) return "";
            return `<section class="bucket-card">
                <div class="bucket-head">
                    <div>
                        <div class="bucket-eyebrow">ROADMAP SECTION</div>
                        <h2>${escHtml(sec.section)}</h2>
                        <p>Tags: ${escHtml(sec.tags.join(", "))}</p>
                    </div>
                    <span class="bucket-badge">${filtered.length} problems</span>
                </div>
                ${filtered.map(p => problemRowHtml(p)).join("")}
            </section>`;
        }).filter(Boolean).join("");

    container.innerHTML = blocks || `<div class="sheet-empty"><h3>No matching problems</h3><p>Try clearing your search filter.</p></div>`;
}

function renderCurrentSheetView() {
    if (sheetView === "db") renderDbView();
    else renderPersonalView();
}

// Event Listeners
document.getElementById("sheetHandle").addEventListener("keydown", e => {
    if (e.key === "Enter") analyzeAndBuildSheet();
});

document.getElementById("dbSectionFilters").addEventListener("click", e => {
    const btn = e.target.closest("button[data-sec]");
    if (!btn) return;
    activeDbSection = btn.dataset.sec;
    renderDbView();
});

document.getElementById("dbSearch").addEventListener("input", e => {
    dbSearchQuery = e.target.value;
    renderDbView();
});

// Startup: use cached CF data if available to avoid lag
const initParams = new URLSearchParams(location.search);
let initHandle = initParams.get("handle");
if (!initHandle) {
    try {
        const prof = JSON.parse(localStorage.getItem(PROFILE_KEY) || "null");
        if (prof && prof.handle) initHandle = prof.handle;
    } catch (e) { }
}
if (initHandle) {
    document.getElementById("sheetHandle").value = initHandle;
    try {
        const cached = JSON.parse(localStorage.getItem(CACHE_KEY) || "null");
        if (cached && cached.handle && cached.handle.toLowerCase() === initHandle.toLowerCase() && cached.info && cached.subs) {
            userPlan = buildPersonalizedPlan(cached.info, cached.subs);
            showSyncPill("Cached");
            setSheetView("personal");
        } else {
            analyzeAndBuildSheet();
        }
    } catch (e) {
        analyzeAndBuildSheet();
    }
} else {
    renderCurrentSheetView();
    document.getElementById("sheetHandle").focus();
}
