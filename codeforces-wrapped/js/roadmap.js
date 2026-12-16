/* ===== Roadmap: all topics + completion checkmarks + topic-wise problem list ===== */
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

const TAG_TO_ROADMAP_TOPIC = {
    "implementation": "implementation",
    "math": "math",
    "greedy": "greedy",
    "brute force": "brute-force",
    "constructive algorithms": "constructive-algorithms",
    "sortings": "sortings",
    "binary search": "binary-search",
    "two pointers": "two-pointers",
    "bitmasks": "bitmasks",
    "divide and conquer": "divide-and-conquer",
    "ternary search": "ternary-search",
    "dp": "dp",
    "data structures": "stack-and-queue",
    "dsu": "dsu",
    "hashing": "hashing-matrices",
    "matrices": "hashing-matrices",
    "graphs": "graphs-bfs-dfs",
    "dfs and similar": "topological-sort",
    "trees": "trees",
    "shortest paths": "shortest-paths",
    "strings": "strings",
    "number theory": "number-theory",
    "combinatorics": "combinatorics",
    "probabilities": "probability",
    "games": "games"
};

let roadmapTopicSelect = "all";
let roadmapProblemStatus = "all";
let roadmapSearchQuery = "";
const roadmapCollapsedTopics = new Set();
let roadmapLastAnalysis = {
    hasUser: false,
    solvedByTag: {},
    triedByTag: {},
    solvedIds: new Set(),
    triedIds: new Set()
};

function formatTagName(tag) {
    return tag.replace(/\b\w/g, c => c.toUpperCase());
}

function roadmapProblemUrl(id) {
    const m = String(id).match(/^(\d+)([A-Z]\d*)$/i);
    if (!m) return "https://codeforces.com/problemset";
    return `https://codeforces.com/problemset/problem/${m[1]}/${m[2].toUpperCase()}`;
}

function roadmapRatingClass(r) {
    if (!r || r < 900) return "r-gray";
    if (r < 1200) return "r-green";
    if (r < 1400) return "r-cyan";
    if (r < 1600) return "r-blue";
    if (r < 1900) return "r-purple";
    if (r < 2100) return "r-orange";
    return "r-red";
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
    const solvedIds = new Set();
    const triedIds = new Set();

    for (const s of subs) {
        if (!s.problem) continue;
        const pid = (s.problem.contestId || "X") + "-" + s.problem.index;
        const pidCode = s.problem.contestId && s.problem.index
            ? `${s.problem.contestId}${String(s.problem.index).toUpperCase()}`
            : null;

        if (pidCode) {
            triedIds.add(pidCode);
            if (s.verdict === "OK") solvedIds.add(pidCode);
        }

        if (!s.problem.tags) continue;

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
    return { solvedByTag, triedByTag, solvedIds, triedIds };
}

function setRoadmapFilter(filter) {
    roadmapFilter = filter;
    renderRoadmap(lastBundle);
}

function jumpToRoadmapTopic(topicId) {
    if (!topicId) return;
    roadmapCollapsedTopics.delete(topicId);
    if (roadmapTopicSelect !== "all" && roadmapTopicSelect !== topicId) {
        roadmapTopicSelect = "all";
        const sel = $("roadmapTopicSelect");
        if (sel) sel.value = "all";
    }
    if (roadmapProblemStatus !== "all") {
        roadmapProblemStatus = "all";
    }
    if (roadmapSearchQuery) {
        roadmapSearchQuery = "";
        const searchEl = $("roadmapProblemSearch");
        if (searchEl) searchEl.value = "";
    }
    renderRoadmapProblems();
    const target = $("roadmap-topic-" + topicId);
    if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        target.classList.remove("is-highlighted");
        void target.offsetWidth;
        target.classList.add("is-highlighted");
    }
}

function setRoadmapTopicSelect(val) {
    roadmapTopicSelect = val || "all";
    renderRoadmapProblems();
}

function setRoadmapProblemStatus(status) {
    roadmapProblemStatus = status;
    document.querySelectorAll("#roadmapStatusSeg button").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.status === status);
    });
    renderRoadmapProblems();
}

function onRoadmapSearchInput(val) {
    roadmapSearchQuery = val;
    renderRoadmapProblems();
}

function toggleRoadmapTopic(topicId) {
    if (roadmapCollapsedTopics.has(topicId)) {
        roadmapCollapsedTopics.delete(topicId);
    } else {
        roadmapCollapsedTopics.add(topicId);
    }
    renderRoadmapProblems();
}

function toggleAllRoadmapTopics() {
    if (typeof ROADMAP_PROBLEM_LIST === "undefined") return;
    const allCollapsed = ROADMAP_PROBLEM_LIST.every(sec => roadmapCollapsedTopics.has(sec.id));
    if (allCollapsed) {
        roadmapCollapsedTopics.clear();
    } else {
        ROADMAP_PROBLEM_LIST.forEach(sec => roadmapCollapsedTopics.add(sec.id));
    }
    renderRoadmapProblems();
}

function renderRoadmapProblems() {
    const listEl = $("roadmapProblemsList");
    const toggleBtn = $("roadmapCollapseAllBtn");
    if (!listEl || typeof ROADMAP_PROBLEM_LIST === "undefined") return;

    const { hasUser, solvedIds, triedIds } = roadmapLastAnalysis;
    const q = roadmapSearchQuery.trim().toLowerCase();

    const allCollapsed = ROADMAP_PROBLEM_LIST.every(sec => roadmapCollapsedTopics.has(sec.id));
    if (toggleBtn) {
        toggleBtn.textContent = allCollapsed ? "Expand all" : "Collapse all";
    }

    const blocks = ROADMAP_PROBLEM_LIST
        .filter(sec => roadmapTopicSelect === "all" || sec.id === roadmapTopicSelect)
        .map(sec => {
            const topicMatches = q && (sec.topic.toLowerCase().includes(q) || sec.cfTag.toLowerCase().includes(q));
            const filtered = sec.problems.filter(p => {
                const pid = String(p.id).toUpperCase();
                const isSolved = solvedIds.has(pid);
                if (hasUser && roadmapProblemStatus === "solved" && !isSolved) return false;
                if (hasUser && roadmapProblemStatus === "unsolved" && isSolved) return false;
                if (!q || topicMatches) return true;
                return `${p.id} ${p.name} ${p.rating}`.toLowerCase().includes(q);
            });

            if (!filtered.length) return "";

            const solvedInTopic = sec.problems.filter(p => solvedIds.has(String(p.id).toUpperCase())).length;
            const isCollapsed = !q && roadmapTopicSelect === "all" && roadmapCollapsedTopics.has(sec.id);

            const rowsHtml = isCollapsed ? "" : filtered.map((p, idx) => {
                const pid = String(p.id).toUpperCase();
                const isSolved = solvedIds.has(pid);
                const isTried = !isSolved && triedIds.has(pid);
                const url = roadmapProblemUrl(pid);
                const statusBadge = isSolved
                    ? `<span class="rm-prob-status done" title="Solved on Codeforces">&#10003;</span>`
                    : isTried
                        ? `<span class="rm-prob-status tried" title="Attempted on Codeforces">&bull;</span>`
                        : `<span class="rm-prob-status todo">${idx + 1}</span>`;

                return `<div class="rm-problem-row ${isSolved ? "is-done" : isTried ? "is-tried" : ""}">
                    ${statusBadge}
                    <span class="rm-prob-id">${esc(p.id)}</span>
                    <div class="rm-prob-name-wrap">
                        <a class="rm-prob-link" href="${esc(url)}" target="_blank" rel="noopener">${esc(p.name)}</a>
                        ${isTried ? `<span class="rm-tried-pill">Attempted</span>` : ""}
                    </div>
                    <span class="rating-badge ${roadmapRatingClass(p.rating)}">${p.rating}</span>
                    <a class="rm-prob-solve" href="${esc(url)}" target="_blank" rel="noopener">Solve &#8599;</a>
                </div>`;
            }).join("");

            const countLabel = hasUser
                ? `${solvedInTopic} / ${sec.problems.length} solved`
                : `${sec.problems.length} problem${sec.problems.length === 1 ? "" : "s"}`;

            return `<article id="roadmap-topic-${esc(sec.id)}" class="rm-topic-block ${isCollapsed ? "is-collapsed" : ""}">
                <div class="rm-topic-head" role="button" tabindex="0" aria-expanded="${!isCollapsed}" onclick="toggleRoadmapTopic('${esc(sec.id)}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();toggleRoadmapTopic('${esc(sec.id)}');}">
                    <div class="rm-topic-title-wrap">
                        <h4>${esc(sec.topic)}</h4>
                        <span class="rm-topic-count ${hasUser && solvedInTopic === sec.problems.length ? "all-done" : ""}">${esc(countLabel)}</span>
                    </div>
                    <div class="rm-topic-actions">
                        <a class="rm-tag-link" href="${esc(sec.tagUrl)}" target="_blank" rel="noopener" onclick="event.stopPropagation()">CF Tag &#8599;</a>
                        <span class="rm-chevron" aria-hidden="true">${isCollapsed ? "&#9656;" : "&#9662;"}</span>
                    </div>
                </div>
                ${isCollapsed ? "" : `<div class="rm-problem-list">${rowsHtml}</div>`}
            </article>`;
        }).filter(Boolean).join("");

    listEl.innerHTML = blocks || `<div class="roadmap-empty">No curated problems match your current filter.</div>`;
}

function renderRoadmapProblemsSection() {
    if (typeof ROADMAP_PROBLEM_LIST === "undefined") return "";

    const { hasUser, solvedIds } = roadmapLastAnalysis;
    const totalEntries = ROADMAP_PROBLEM_LIST.reduce((sum, s) => sum + s.problems.length, 0);
    const uniqueMap = new Map();
    for (const sec of ROADMAP_PROBLEM_LIST) {
        for (const p of sec.problems) {
            uniqueMap.set(String(p.id).toUpperCase(), p);
        }
    }
    const totalUnique = uniqueMap.size;
    const solvedUnique = hasUser
        ? [...uniqueMap.keys()].filter(id => solvedIds.has(id)).length
        : 0;

    const notesHtml = typeof ROADMAP_NOTES !== "undefined"
        ? `<ul class="rm-notes-list">${ROADMAP_NOTES.map(n => `<li>${esc(n)}</li>`).join("")}</ul>`
        : "";

    const orderHtml = typeof ROADMAP_SUGGESTED_ORDER !== "undefined"
        ? `<div class="rm-order-grid">${ROADMAP_SUGGESTED_ORDER.map(o =>
            `<div class="rm-order-item"><span>${esc(o.label)}</span><code>${esc(o.path)}</code></div>`
        ).join("")}</div>`
        : "";

    const topicOptions = ROADMAP_PROBLEM_LIST.map(sec =>
        `<option value="${esc(sec.id)}" ${roadmapTopicSelect === sec.id ? "selected" : ""}>${esc(sec.topic)} (${sec.problems.length})</option>`
    ).join("");

    const statusSegHtml = hasUser
        ? `<div class="segmented" id="roadmapStatusSeg" role="tablist" aria-label="Problem status filter">
                <button type="button" data-status="all" class="${roadmapProblemStatus === "all" ? "active" : ""}" onclick="setRoadmapProblemStatus('all')">All</button>
                <button type="button" data-status="solved" class="${roadmapProblemStatus === "solved" ? "active" : ""}" onclick="setRoadmapProblemStatus('solved')">Solved</button>
                <button type="button" data-status="unsolved" class="${roadmapProblemStatus === "unsolved" ? "active" : ""}" onclick="setRoadmapProblemStatus('unsolved')">Unsolved</button>
           </div>`
        : "";

    return `
        <section id="roadmapProblemsSection" class="rm-problems-section" aria-label="Topic-Wise Practice Problems">
            <div class="rm-section-header">
                <div>
                    <div class="rm-eyebrow">TOPIC-WISE PRACTICE ROADMAP</div>
                    <h3>Merged Topic-Wise Problem List</h3>
                    <p>Sorted in ascending rating order inside each topic. Click any topic card above to jump straight to its problems.</p>
                </div>
                <div class="rm-summary-pill">
                    <strong>${hasUser ? `${solvedUnique} / ${totalUnique} solved` : `${totalUnique} unique · ${totalEntries} topic entries`}</strong>
                    <span>${ROADMAP_PROBLEM_LIST.length} topics</span>
                </div>
            </div>

            <div class="rm-guide-grid">
                <div class="rm-guide-card">
                    <div class="rm-guide-title">Practice Rules &amp; Notes</div>
                    ${notesHtml}
                </div>
                <div class="rm-guide-card">
                    <div class="rm-guide-title">Suggested Order</div>
                    ${orderHtml}
                </div>
            </div>

            <div class="rm-controls-bar">
                <div class="rm-controls-left">
                    <select id="roadmapTopicSelect" class="rm-topic-select" aria-label="Filter by topic" onchange="setRoadmapTopicSelect(this.value)">
                        <option value="all" ${roadmapTopicSelect === "all" ? "selected" : ""}>All Topics (${ROADMAP_PROBLEM_LIST.length})</option>
                        ${topicOptions}
                    </select>
                    ${statusSegHtml}
                </div>
                <div class="rm-controls-right">
                    <input id="roadmapProblemSearch" class="rm-search-input" type="search" value="${esc(roadmapSearchQuery)}" placeholder="Search problem, ID, or topic..." oninput="onRoadmapSearchInput(this.value)" />
                    <button type="button" id="roadmapCollapseAllBtn" class="secondary rm-collapse-btn" onclick="toggleAllRoadmapTopics()">Collapse all</button>
                </div>
            </div>

            <div id="roadmapProblemsList" class="rm-problems-list"></div>
        </section>
    `;
}

function renderRoadmap(bundle) {
    const el = $("roadmapView");
    const hasUser = Boolean(bundle && bundle.subs);
    const analysis = hasUser
        ? analyzeRoadmap(bundle.subs)
        : { solvedByTag: {}, triedByTag: {}, solvedIds: new Set(), triedIds: new Set() };

    roadmapLastAnalysis = { hasUser, ...analysis };
    const { solvedByTag, triedByTag } = analysis;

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
                <span>Enter your Codeforces handle above to check off completed topics and problems.</span>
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

            const targetTopicId = TAG_TO_ROADMAP_TOPIC[tag];
            if (targetTopicId) {
                return `<a class="topic-card ${done ? "completed" : ""}" href="#roadmap-topic-${esc(targetTopicId)}" onclick="event.preventDefault();jumpToRoadmapTopic('${esc(targetTopicId)}')">
                    <div class="topic-check" aria-label="${done ? "Completed" : "Not completed"}">
                        ${done ? "&#10003;" : ""}
                    </div>
                    <div class="topic-info">
                        <div class="topic-name">${esc(formatTagName(tag))}</div>
                        <div class="topic-meta">${esc(statusText)}</div>
                    </div>
                </a>`;
            }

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
        ${renderRoadmapProblemsSection()}
    `;
    el.style.display = "block";
    renderRoadmapProblems();
}
