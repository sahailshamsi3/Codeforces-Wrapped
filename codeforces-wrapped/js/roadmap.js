/* ===== Roadmap: all topics + completion checkmarks ===== */
const ROADMAP_GROUPS = [
    {
        title: "Foundations",
        tags: ["implementation", "math", "greedy", "brute force", "constructive algorithms", "sortings"]
    },
    {
        title: "Core Techniques",
        tags: ["binary search", "two pointers", "bitmasks", "divide and conquer", "ternary search"]
    },
    {
        title: "Data Structures & DP",
        tags: ["dp", "data structures", "dsu", "hashing"]
    },
    {
        title: "Graphs & Trees",
        tags: ["graphs", "dfs and similar", "trees", "shortest paths", "flows", "graph matchings", "2-sat"]
    },
    {
        title: "Strings, Math & Specialized",
        tags: ["strings", "string suffix structures", "number theory", "combinatorics", "probabilities", "geometry", "games", "matrices", "fft"]
    }
];

function formatTagName(tag) {
    return tag.replace(/\b\w/g, c => c.toUpperCase());
}

function setAppMode(mode) {
    appMode = mode === "roadmap" ? "roadmap" : "wrapped";
    $("wrappedAppBtn").classList.toggle("active", appMode === "wrapped");
    $("roadmapAppBtn").classList.toggle("active", appMode === "roadmap");

    const isRoadmap = appMode === "roadmap";
    document.querySelector(".range-row").style.display = isRoadmap ? "none" : "flex";
    $("duelToggle").style.display = isRoadmap ? "none" : "inline-flex";
    if (isRoadmap) $("duelBox").classList.remove("open");
    $("goBtn").textContent = isRoadmap ? "Show roadmap" : "Show my wrap";

    if (isRoadmap) {
        $("wrap").style.display = "none";
        setMessage("");
        renderRoadmap(lastBundle);
    } else {
        $("roadmapView").style.display = "none";
        if (lastBundle) {
            getWrap();
        }
    }
}

function analyzeRoadmap(subs) {
    const solvedByTag = {};
    const triedByTag = {};
    const seenSolved = new Set();
    const seenTried = new Set();

    for (const s of subs) {
        if (!s.problem || !s.problem.tags) continue;
        const pid = (s.problem.contestId || "X") + "-" + s.problem.index;

        if (!seenTried.has(pid)) {
            seenTried.add(pid);
            for (const t of s.problem.tags) {
                triedByTag[t] = (triedByTag[t] || 0) + 1;
            }
        }

        if (s.verdict === "OK" && !seenSolved.has(pid)) {
            seenSolved.add(pid);
            for (const t of s.problem.tags) {
                solvedByTag[t] = (solvedByTag[t] || 0) + 1;
            }
        }
    }
    return { solvedByTag, triedByTag };
}

function setRoadmapFilter(filter) {
    roadmapFilter = filter;
    renderRoadmap(lastBundle);
}

function renderRoadmap(bundle) {
    const el = $("roadmapView");
    const hasUser = Boolean(bundle && bundle.subs);
    const { solvedByTag, triedByTag } = hasUser
        ? analyzeRoadmap(bundle.subs)
        : { solvedByTag: {}, triedByTag: {} };

    if (hasUser) {
        applyRankTheme(bundle.info.rank);
    }

    const total = ALL_TAGS.length;
    const completedCount = ALL_TAGS.filter(t => (solvedByTag[t] || 0) > 0).length;
    const progressPct = pct(completedCount, total);

    const userHeader = hasUser
        ? `<div class="profile-pill">
                <img class="avatar" alt="Avatar" src="${esc(bundle.info.titlePhoto || bundle.info.avatar || "")}" />
                <div class="profile-meta">
                    <strong>${esc(bundle.info.handle)}</strong>
                    <span><span class="rank-tag">${esc(bundle.info.rank || "Unrated")}</span>${bundle.info.rating ? ` &middot; ${bundle.info.rating}` : ""}</span>
                </div>
           </div>`
        : `<div class="roadmap-preview-note">
                <strong>Topic Roadmap</strong>
                <span>Enter your Codeforces handle above to check off completed topics.</span>
           </div>`;

    const filters = [
        ["all", `All (${total})`],
        ["done", `Completed (${completedCount})`],
        ["todo", `Remaining (${total - completedCount})`]
    ];

    const groupsHtml = ROADMAP_GROUPS.map(group => {
        const filteredTags = group.tags.filter(tag => {
            const done = (solvedByTag[tag] || 0) > 0;
            if (roadmapFilter === "done") return done;
            if (roadmapFilter === "todo") return !done;
            return true;
        });
        if (!filteredTags.length) return "";

        const groupDone = group.tags.filter(t => (solvedByTag[t] || 0) > 0).length;
        const cardsHtml = filteredTags.map(tag => {
            const solved = solvedByTag[tag] || 0;
            const tried = triedByTag[tag] || 0;
            const done = solved > 0;
            const statusText = !hasUser
                ? "Not checked"
                : done
                    ? `${solved} problem${solved === 1 ? "" : "s"} solved`
                    : tried
                        ? `${tried} attempted · 0 solved`
                        : "Not started";

            return `<a class="topic-card ${done ? "completed" : ""}" target="_blank" rel="noopener" href="https://codeforces.com/problemset?tags=${encodeURIComponent(tag)}">
                <div class="topic-check" aria-label="${done ? "Completed" : "Not completed"}">
                    ${done ? "&#10003;" : ""}
                </div>
                <div class="topic-info">
                    <div class="topic-name">${esc(formatTagName(tag))}</div>
                    <div class="topic-meta">${esc(statusText)}</div>
                </div>
            </a>`;
        }).join("");

        return `<div class="roadmap-group">
            <div class="roadmap-group-head">
                <h3>${esc(group.title)}</h3>
                <span>${groupDone} / ${group.tags.length}</span>
            </div>
            <div class="topic-grid">${cardsHtml}</div>
        </div>`;
    }).join("");

    el.innerHTML = `
        <div class="topbar roadmap-topbar">
            ${userHeader}
            <div class="roadmap-progress-wrap">
                <div class="roadmap-progress-label">
                    <span>${completedCount} / ${total} topics completed</span>
                    <strong>${progressPct}%</strong>
                </div>
                <div class="track"><div class="fill good" style="width:${progressPct}%"></div></div>
            </div>
        </div>
        <div class="roadmap-filters">
            <div class="segmented">
                ${filters.map(([k, lbl]) =>
                    `<button type="button" class="${k === roadmapFilter ? "active" : ""}" onclick="setRoadmapFilter('${k}')">${lbl}</button>`
                ).join("")}
            </div>
        </div>
        <div class="roadmap-groups">
            ${groupsHtml || '<div class="roadmap-empty">No topics match this filter.</div>'}
        </div>
    `;
    el.style.display = "block";
}
