/* ===== Recommendations: "Try these next" practice plan ===== */
function baseRating(allSubs, info) {
    // Current level = average rating of problems solved in the last 90 days
    const since = Date.now() / 1000 - 90 * DAY;
    const r = allSubs
        .filter(s => s.verdict === "OK" && s.creationTimeSeconds > since && s.problem && s.problem.rating)
        .map(s => s.problem.rating);
    let base;
    if (r.length >= 5) base = avg(r);
    else if (info && info.rating) base = info.rating - 200;
    else base = 900;
    return Math.min(3300, Math.max(800, Math.round(base / 100) * 100));
}

async function getRecommendations(allSubs, info) {
    try {
        const start = windowStart(allSubs, Date.now() / 1000);
        const A = analyzeWindow(allSubs.filter(s => s.creationTimeSeconds >= start));
        if (!A.tagList.length) return null;

        const base = baseRating(allSubs, info);
        const seen = new Set(allSubs.filter(s => s.problem).map(s => (s.problem.contestId || "X") + "-" + s.problem.index));

        if (!cachedProblemset) cachedProblemset = await cfFetch("problemset.problems");
        const stats = new Map(cachedProblemset.problemStatistics.map(s => [s.contestId + "-" + s.index, s.solvedCount]));

        // Weak topics (fallback: lowest solve-rate tags)
        let weakNames = A.weak.map(t => t.name);
        if (!weakNames.length) {
            weakNames = A.tagList.filter(t => t.tried >= 2).sort((a, b) => a.rate - b.rate).slice(0, 3).map(t => t.name);
        }
        // Strong topics (fallback: most solved tags)
        let strongNames = A.strong.map(t => t.name);
        if (!strongNames.length) {
            strongNames = A.tagList.filter(t => t.solved).sort((a, b) => b.solved - a.solved).slice(0, 3).map(t => t.name);
        }
        // Topics never touched in this period
        const untouchedNames = ALL_TAGS.filter(t => !A.attemptedTags.has(t));

        const pool = (names, lo, hi) => cachedProblemset.problems
            .filter(p => {
                const id = p.contestId + "-" + p.index;
                return p.rating && p.rating >= lo && p.rating <= hi && !seen.has(id) &&
                    (p.tags || []).some(t => names.includes(t));
            })
            .sort((a, b) => (stats.get(b.contestId + "-" + b.index) || 0) - (stats.get(a.contestId + "-" + a.index) || 0))
            .slice(0, 24)
            .map(p => ({
                p,
                solvedBy: stats.get(p.contestId + "-" + p.index) || 0,
                why: p.tags.filter(t => names.includes(t)).slice(0, 2).join(", ")
            }));

        return {
            weak: pool(weakNames, base, base + 200),
            level: pool(strongNames, base + 100, base + 300),
            explore: pool(untouchedNames, Math.max(800, base - 200), base + 100)
        };
    } catch (e) {
        console.error(e);
        return null;
    }
}

function pickRecs() {
    for (const k of Object.keys(recPools)) {
        const arr = recPools[k].slice();
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        recPick[k] = arr.slice(0, 4);
    }
}

function recInnerHtml() {
    const tabs = [["weak", "Fix weak spots"], ["level", "Level up"], ["explore", "Explore new"]];
    const notes = {
        weak: "Problems in your weakest topics, at your current level.",
        level: "A bit harder than usual, in topics you already do well.",
        explore: "Easier problems in topics you have not touched in this period."
    };
    const items = recPick[recTab] || [];
    const list = items.length
        ? '<ul class="list">' + items.map(it =>
            `<li>
            <a target="_blank" rel="noopener" href="https://codeforces.com/problemset/problem/${it.p.contestId}/${it.p.index}">${esc(it.p.contestId + it.p.index + " · " + it.p.name)}</a>
            <small>Rating ${it.p.rating} &middot; ${esc(it.why)} &middot; solved by ${it.solvedBy.toLocaleString()}</small>
        </li>`).join("") + '</ul>'
        : '<div class="rec-note">Not enough data for this list yet. Try another tab or a longer period.</div>';

    return `<div class="rec-tabs">
        <div class="segmented">${tabs.map(([k, l]) =>
        `<button type="button" class="${k === recTab ? "active" : ""}" onclick="setRecTab('${k}')">${l}</button>`).join("")}</div>
        <button type="button" class="secondary shuffle" onclick="shuffleRec()">Shuffle</button>
    </div>
    <div class="rec-note">${notes[recTab]}</div>${list}`;
}

function refreshRecBoxes() {
    document.querySelectorAll(".rec-box").forEach(el => { el.innerHTML = recInnerHtml(); });
}
function setRecTab(k) { recTab = k; refreshRecBoxes(); }
function shuffleRec() { pickRecs(); refreshRecBoxes(); }
