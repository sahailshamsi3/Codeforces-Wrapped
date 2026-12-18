/* ===== Codeforces Contest Tracker & Personalized Contest Placeholder ===== */
let contestMode = "upcoming"; // "upcoming" | "personalized"
let activeDivFilter = "all";
let contestSearchQuery = "";
let liveContests = [];
let upcomingContests = [];
let countdownTimerId = null;

function escContest(s) {
    return String(s).replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[m]));
}

function classifyContest(name) {
    const n = String(name || "");
    const buckets = [];
    if (/div\.\s*1\b|div\.\s*2\b/i.test(n)) buckets.push("div12");
    if (/div\.\s*3\b|div\.\s*4\b/i.test(n)) buckets.push("div34");
    if (/educational|global|hello\s+20|good\s*bye|icpc|kotlin/i.test(n)) buckets.push("special");

    let badge = "Rated Round";
    if (/div\.\s*1\s*\+\s*div\.\s*2|div\.\s*1\s*,\s*div\.\s*2/i.test(n)) badge = "Div. 1 + 2";
    else if (/div\.\s*1\b/i.test(n)) badge = "Div. 1";
    else if (/div\.\s*2\b/i.test(n)) badge = "Div. 2";
    else if (/div\.\s*3\b/i.test(n)) badge = "Div. 3";
    else if (/div\.\s*4\b/i.test(n)) badge = "Div. 4";
    else if (/educational/i.test(n)) badge = "Educational";
    else if (/global/i.test(n)) badge = "Global Round";

    return { buckets, badge };
}

function formatDuration(seconds) {
    if (!seconds) return "TBD";
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    if (h && m) return `${h}h ${String(m).padStart(2, "0")}m`;
    if (h) return `${h}h 00m`;
    return `${m}m`;
}

function formatLocalStart(startTimeSeconds) {
    if (!startTimeSeconds) return "Start time TBD";
    const d = new Date(startTimeSeconds * 1000);
    return d.toLocaleString(undefined, {
        weekday: "short",
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit"
    });
}

function formatCountdown(diffSeconds) {
    if (diffSeconds <= 0) return "Starting now";
    const d = Math.floor(diffSeconds / 86400);
    const h = Math.floor((diffSeconds % 86400) / 3600);
    const m = Math.floor((diffSeconds % 3600) / 60);
    const s = Math.floor(diffSeconds % 60);
    const pad = n => String(n).padStart(2, "0");
    if (d > 0) return `${d}d ${pad(h)}h ${pad(m)}m ${pad(s)}s`;
    return `${pad(h)}h ${pad(m)}m ${pad(s)}s`;
}

function updateCountdowns() {
    const nowSec = Math.floor(Date.now() / 1000);
    document.querySelectorAll("[data-countdown-target]").forEach(el => {
        const target = Number(el.dataset.countdownTarget);
        const mode = el.dataset.countdownMode || "start";
        if (!target) return;
        const diff = target - nowSec;
        if (mode === "end") {
            el.textContent = diff > 0 ? formatCountdown(diff) : "System testing";
        } else {
            el.textContent = formatCountdown(diff);
        }
    });
}

function startCountdownTicker() {
    if (countdownTimerId) clearInterval(countdownTimerId);
    updateCountdowns();
    countdownTimerId = setInterval(updateCountdowns, 1000);
}

function contestCardHtml(c, isLive = false) {
    const { badge } = classifyContest(c.name);
    const contestUrl = `https://codeforces.com/contests/${c.id}`;
    const registerUrl = `https://codeforces.com/contestRegistration/${c.id}`;
    const nowSec = Math.floor(Date.now() / 1000);
    const startSec = c.startTimeSeconds || 0;
    const endSec = startSec && c.durationSeconds ? startSec + c.durationSeconds : 0;

    const countdownTarget = isLive ? endSec : startSec;
    const countdownLabel = isLive
        ? (c.phase === "CODING" ? "Ends in" : "Status")
        : "Starts in";
    const countdownMode = isLive ? "end" : "start";
    const initialCountdown = isLive
        ? (c.phase === "CODING" && endSec ? formatCountdown(endSec - nowSec) : c.phase.replace(/_/g, " "))
        : (startSec ? formatCountdown(startSec - nowSec) : "TBD");

    return `<article class="contest-card ${isLive ? "is-live" : ""}">
        <div>
            <div class="contest-meta-top">
                <span class="contest-id-pill">#${c.id}</span>
                <span class="contest-type-pill">${escContest(c.type || "CF")}</span>
                <span class="contest-div-pill ${isLive ? "is-live-badge" : ""}">${isLive ? "LIVE NOW" : escContest(badge)}</span>
            </div>
            <h3 class="contest-title">
                <a href="${escContest(contestUrl)}" target="_blank" rel="noopener">${escContest(c.name)}</a>
            </h3>
            <div class="contest-time-row">
                <span>${escContest(formatLocalStart(startSec))}</span>
                <span>&middot;</span>
                <span>Duration: ${escContest(formatDuration(c.durationSeconds))}</span>
            </div>
        </div>

        <div class="contest-countdown-box">
            <div class="contest-countdown-label">${escContest(countdownLabel)}</div>
            <div class="contest-countdown-val" ${countdownTarget && (!isLive || c.phase === "CODING") ? `data-countdown-target="${countdownTarget}" data-countdown-mode="${countdownMode}"` : ""}>${escContest(initialCountdown)}</div>
        </div>

        <div class="contest-actions">
            ${!isLive ? `<a class="contest-btn-link register" href="${escContest(registerUrl)}" target="_blank" rel="noopener">Register &#8599;</a>` : ""}
            <a class="contest-btn-link" href="${escContest(contestUrl)}" target="_blank" rel="noopener">Open &#8599;</a>
        </div>
    </article>`;
}

function renderContests() {
    const liveSection = document.getElementById("liveContestSection");
    const listEl = document.getElementById("upcomingContestList");
    const badgeEl = document.getElementById("contestCountBadge");
    if (!liveSection || !listEl) return;

    const q = contestSearchQuery.trim().toLowerCase();
    const matches = (c) => {
        const { buckets } = classifyContest(c.name);
        if (activeDivFilter !== "all" && !buckets.includes(activeDivFilter)) return false;
        if (q && !`${c.id} ${c.name} ${c.type}`.toLowerCase().includes(q)) return false;
        return true;
    };

    const filteredLive = liveContests.filter(matches);
    const filteredUpcoming = upcomingContests.filter(matches);

    if (badgeEl) {
        badgeEl.textContent = `${filteredUpcoming.length} upcoming${filteredLive.length ? ` · ${filteredLive.length} live` : ""}`;
    }

    if (filteredLive.length) {
        liveSection.style.display = "block";
        liveSection.innerHTML = `
            <div class="contest-section-label"><span class="live-dot"></span> Running Now</div>
            <div class="contest-list">${filteredLive.map(c => contestCardHtml(c, true)).join("")}</div>
        `;
    } else {
        liveSection.style.display = "none";
        liveSection.innerHTML = "";
    }

    if (filteredUpcoming.length) {
        listEl.innerHTML = filteredUpcoming.map(c => contestCardHtml(c, false)).join("");
    } else {
        listEl.innerHTML = `<div class="contest-empty">
            <h3>No matching upcoming contests</h3>
            <p>${upcomingContests.length ? "Try clearing your search or division filter." : "No upcoming contests are currently scheduled on Codeforces."}</p>
        </div>`;
    }

    startCountdownTicker();
}

async function loadContests(isManual = false) {
    const statusText = document.getElementById("contestStatusText");
    const btn = document.getElementById("refreshContestsBtn");
    const listEl = document.getElementById("upcomingContestList");

    if (btn) {
        btn.disabled = true;
        btn.textContent = "Refreshing...";
    }
    if (statusText && isManual) {
        statusText.textContent = "Refreshing Codeforces contest schedule...";
    }

    try {
        const res = await fetch("https://codeforces.com/api/contest.list?gym=false");
        const data = await res.json();
        if (data.status !== "OK") throw new Error(data.comment || "Codeforces API error");

        const all = data.result || [];
        liveContests = all
            .filter(c => c.phase === "CODING" || c.phase === "PENDING_SYSTEM_TEST" || c.phase === "SYSTEM_TEST")
            .sort((a, b) => (a.startTimeSeconds || 0) - (b.startTimeSeconds || 0));

        upcomingContests = all
            .filter(c => c.phase === "BEFORE")
            .sort((a, b) => (a.startTimeSeconds || Number.MAX_SAFE_INTEGER) - (b.startTimeSeconds || Number.MAX_SAFE_INTEGER));

        const nowLabel = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
        if (statusText) {
            statusText.style.color = "var(--muted)";
            statusText.textContent = `Synced with Codeforces API at ${nowLabel} (local timezone)`;
        }

        renderContests();
    } catch (err) {
        if (statusText) {
            statusText.style.color = "var(--bad)";
            statusText.textContent = `Could not load Codeforces contests: ${err.message}`;
        }
        if (listEl && !upcomingContests.length) {
            listEl.innerHTML = `<div class="contest-empty">
                <h3>Unable to fetch contests</h3>
                <p>Codeforces API may be temporarily unavailable. Click Refresh Schedule to try again.</p>
            </div>`;
        }
    } finally {
        if (btn) {
            btn.disabled = false;
            btn.textContent = "Refresh Schedule";
        }
    }
}

function setContestMode(mode) {
    contestMode = mode === "personalized" ? "personalized" : "upcoming";
    const isPers = contestMode === "personalized";

    const tabUpcoming = document.getElementById("tabUpcoming");
    const tabPersonalized = document.getElementById("tabPersonalized");
    const upcomingView = document.getElementById("upcomingView");
    const personalizedView = document.getElementById("personalizedView");

    if (tabUpcoming) tabUpcoming.classList.toggle("active", !isPers);
    if (tabPersonalized) tabPersonalized.classList.toggle("active", isPers);
    if (upcomingView) upcomingView.style.display = isPers ? "none" : "block";
    if (personalizedView) personalizedView.style.display = isPers ? "block" : "none";

    const url = new URL(location.href);
    if (isPers) url.searchParams.set("mode", "personalized");
    else url.searchParams.delete("mode");
    history.replaceState(null, "", url);
}

// Filter & search listeners
const divFiltersEl = document.getElementById("contestDivFilters");
if (divFiltersEl) {
    divFiltersEl.addEventListener("click", e => {
        const btn = e.target.closest("button[data-div]");
        if (!btn) return;
        activeDivFilter = btn.dataset.div;
        divFiltersEl.querySelectorAll("button[data-div]").forEach(b => {
            b.classList.toggle("active", b.dataset.div === activeDivFilter);
        });
        renderContests();
    });
}

const searchEl = document.getElementById("contestSearch");
if (searchEl) {
    searchEl.addEventListener("input", e => {
        contestSearchQuery = e.target.value;
        renderContests();
    });
}

// Startup
const initContestParams = new URLSearchParams(location.search);
if (initContestParams.get("mode") === "personalized") {
    setContestMode("personalized");
}
loadContests(false);
