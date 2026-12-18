/* ===== Cards: builds all the story/dashboard card data ===== */
function buildExperience(mainBundle, rivalBundle) {
    const S = summarizeUser(mainBundle);
    if (!S.subs.length) {
        setMessage("No submissions found in this period for this handle.");
        return false;
    }

    const info = mainBundle.info;
    const rankAccent = applyRankTheme(info.rank);
    $("avatarImg").src = info.titlePhoto || info.avatar || "";
    $("profileHandle").textContent = info.handle;
    $("profileRank").innerHTML = `<span class="rank-tag">${esc(info.rank || "Unrated")}</span>` +
        (info.rating ? ` &middot; ${info.rating} (max ${info.maxRating || info.rating})` : "");

    const { subs, A, probList, solvedList, accepted, hardest, hardestItem, firstTryRate, contests, delta, bestRank, now, monthAgo, spanDays } = S;
    const topTag = A.tagList.filter(t => t.solved).sort((a, b) => b.solved - a.solved)[0];

    // Habits, heatmap & languages
    const dayCount = {}, hours = Array(24).fill(0), langs = {};
    for (const s of subs) {
        const k = dayKey(s.creationTimeSeconds);
        dayCount[k] = (dayCount[k] || 0) + 1;
        const d = new Date(s.creationTimeSeconds * 1000);
        hours[d.getHours()]++;
        if (s.programmingLanguage) langs[s.programmingLanguage] = (langs[s.programmingLanguage] || 0) + 1;
    }
    const bestHour = hours.indexOf(Math.max(...hours));
    const langRows = Object.entries(langs).sort((a, b) => b[1] - a[1]).slice(0, 4).map(([name, n]) => ({
        name, pct: pct(n, subs.length), num: `${pct(n, subs.length)}%`, cls: ""
    }));
    const solvedTopicList = A.tagList.filter(t => t.solved > 0).sort((a, b) => b.solved - a.solved);
    const topicCoveragePct = pct(solvedTopicList.length, ALL_TAGS.length);

    const heat = [];
    let streak = 0, longest = 0, activeDays = 0;
    const heatDays = Math.min(spanDays, 90); // grid shows at most the latest 90 days
    for (let i = spanDays - 1; i >= 0; i--) {
        const d = new Date();
        d.setHours(12, 0, 0, 0);
        d.setDate(d.getDate() - i);
        const n = dayCount[dayKey(d.getTime() / 1000)] || 0;
        if (n) { streak++; activeDays++; longest = Math.max(longest, streak); } else streak = 0;
        if (i < heatDays) {
            heat.push({ n, label: d.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" }) });
        }
    }
    const maxDay = Math.max(1, ...heat.map(h => h.n));
    const heatHtml = '<div class="heat">' + heat.map((h, idx) => {
        const lvl = h.n === 0 ? "" : "l" + Math.min(4, Math.ceil(h.n * 4 / maxDay));
        return `<div class="heat-cell ${lvl}" style="animation-delay:${Math.min(idx, 40) * 18}ms" title="${esc(h.label)}: ${h.n} submission${h.n === 1 ? "" : "s"}"></div>`;
    }).join("") + '</div>';

    // 24h sparkline
    const maxHour = Math.max(1, ...hours);
    const hourHtml = '<div class="hour-bars">' + hours.map((c, h) =>
        `<div class="hour-bar ${h === bestHour ? "peak" : ""}" data-h="${Math.max(8, Math.round(c * 100 / maxHour))}" title="${hourLabel(h)}: ${c} submissions"></div>`
    ).join("") + '</div><div class="hour-axis"><span>12 AM</span><span>6 AM</span><span>12 PM</span><span>6 PM</span><span>11 PM</span></div>';

    // Verdicts & heartbreaks
    const verdicts = {};
    for (const s of subs) if (s.verdict && s.verdict !== "OK") verdicts[s.verdict] = (verdicts[s.verdict] || 0) + 1;
    const vList = Object.entries(verdicts).sort((a, b) => b[1] - a[1]);
    const vNames = {
        WRONG_ANSWER: "Wrong Answer", TIME_LIMIT_EXCEEDED: "Time Limit", RUNTIME_ERROR: "Runtime Error",
        MEMORY_LIMIT_EXCEEDED: "Memory Limit", COMPILATION_ERROR: "Compile Error", IDLENESS_LIMIT_EXCEEDED: "Idleness"
    };
    const failTotal = subs.length - accepted;

    const vTip = !vList.length ? "Zero failed submissions. Clean sweep!"
        : vList[0][0] === "TIME_LIMIT_EXCEEDED" ? "Most fails were TLE: double-check time complexity & fast I/O."
            : vList[0][0] === "WRONG_ANSWER" ? "Mostly WA: stress-test edge cases (n=1, duplicates, overflow) before submitting."
                : vList[0][0] === "RUNTIME_ERROR" ? "Mostly RE: check array bounds, division by zero, and recursion depth."
                    : "Review your top failure verdict to raise your first-try rate.";

    // Rating bands
    const bands = {};
    for (const x of probList) {
        if (!x.p.rating) continue;
        const b = Math.floor(x.p.rating / 200) * 200;
        if (!bands[b]) bands[b] = { tried: 0, solved: 0 };
        bands[b].tried++;
        if (x.solved) bands[b].solved++;
    }
    const bandRows = Object.entries(bands).sort((a, b) => a[0] - b[0]).map(([b, v]) => {
        const r = pct(v.solved, v.tried);
        return { name: `${b}–${+b + 199}`, pct: r, num: `${v.solved}/${v.tried}`, cls: r >= 70 ? "good" : r >= 40 ? "warn" : "bad" };
    });
    const comfort = Object.entries(bands).filter(([, v]) => v.tried >= 2 && v.solved / v.tried >= 0.7).map(([b]) => +b).pop();
    const growth = Object.entries(bands).filter(([, v]) => v.tried >= 2 && v.solved / v.tried < 0.5).map(([b]) => +b)[0];

    // First half vs second half of the period
    const mid = monthAgo + (now - monthAgo) / 2;
    const r1 = solvedList.filter(x => x.solvedAt <= mid && x.p.rating).map(x => x.p.rating);
    const r2 = solvedList.filter(x => x.solvedAt > mid && x.p.rating).map(x => x.p.rating);
    const ratingShift = r1.length && r2.length ? avg(r2) - avg(r1) : null;

    const untouched = ALL_TAGS.filter(t => !A.attemptedTags.has(t)).slice(0, 8);
    const title = getPersona(topTag && topTag.name, bestHour, firstTryRate, vList[0] && vList[0][0]);

    const tagRows = (list, cls) => barsHtml(list.map(t => ({
        name: t.name, pct: Math.round(t.rate * 100), num: `${t.solved}/${t.tried}`, cls
    })));

    lastSummary = {
        handle: info.handle, rank: info.rank || "Unrated", rating: info.rating || "—", rankAccent,
        solved: solvedList.length, tried: probList.length, hardest, delta, contests: contests.length,
        activeDays, longest, firstTryRate,
        topTags: A.tagList.filter(t => t.solved).sort((a, b) => b.solved - a.solved).slice(0, 3).map(t => t.name),
        title,
        periodLabel: rangeDays ? `LAST ${rangeDays} DAYS` : "FULL CAREER",
        spanDays,
        heat: heat.slice(-30).map(h => h.n),
        maxDay: Math.max(1, ...heat.slice(-30).map(h => h.n))
    };

    cards = [
        {
            label: `${periodShort()} Output`,
            badge: `${subs.length} submissions`,
            value: solvedList.length,
            countTo: solvedList.length,
            detail: `Unique problems solved out of ${probList.length} attempted (${pct(solvedList.length, probList.length)}% problem completion).`,
            tip: `Overall submission accuracy: ${pct(accepted, subs.length)}% (${accepted} ACs).`
        },
        {
            label: "Peak Solve",
            badge: hardestItem ? `${hardestItem.attempts} attempt${hardestItem.attempts > 1 ? "s" : ""}` : "Unrated",
            value: hardest || "N/A",
            countTo: hardest || null,
            detail: hardestItem
                ? `Your toughest AC: <a style="color:var(--accent);font-weight:600;text-decoration:none" target="_blank" rel="noopener" href="https://codeforces.com/problemset/problem/${hardestItem.p.contestId}/${hardestItem.p.index}">${esc(hardestItem.p.contestId + hardestItem.p.index + " · " + hardestItem.p.name)}</a>`
                : "No rated problems solved in this period.",
            html: hardestItem && hardestItem.p.tags.length
                ? '<div class="chips">' + hardestItem.p.tags.slice(0, 4).map(t => `<span class="chip">${esc(t)}</span>`).join("") + '</div>'
                : ""
        },
        {
            label: "Growth Trajectory",
            badge: info.maxRating ? `Peak ${info.maxRating}` : "Career Progression",
            value: ratingShift !== null ? (ratingShift >= 0 ? `+${ratingShift}` : `${ratingShift}`) : (info.rating || "Unrated"),
            tone: ratingShift !== null ? (ratingShift >= 0 ? "good" : "bad") : "",
            detail: ratingShift !== null
                ? `Average solved problem rating shifted from ${avg(r1)} (early career) to ${avg(r2)} (recent career).`
                : `Current rating: ${info.rating || "Unrated"}${info.maxRating ? ` (peak ${info.maxRating})` : ""}.`,
            tip: contests.length
                ? `Competed in ${contests.length} rated contest${contests.length > 1 ? "s" : ""}${bestRank ? ` with a best rank of #${bestRank}` : ""}.`
                : "Enter rated contests to track your official Codeforces rating curve."
        },
        {
            label: "Consistency Grid",
            badge: `${longest}d streak`,
            value: `${activeDays} / ${spanDays}`,
            html: heatHtml,
            detail: `Active days ${periodText()}. Longest streak: ${longest} day${longest === 1 ? "" : "s"}.`,
            tip: spanDays > 90 ? "Grid shows your latest 90 days. Hover a square for details." : "Hover any square to inspect that day's submission count."
        },
        {
            label: "Topic Mastery Coverage",
            badge: `${topicCoveragePct}% of CF tags`,
            value: `${solvedTopicList.length} / ${ALL_TAGS.length}`,
            html: solvedTopicList.length ? barsHtml(solvedTopicList.slice(0, 4).map(t => ({
                name: t.name, pct: Math.min(100, Math.round(t.solved * 100 / solvedTopicList[0].solved)), num: `${t.solved} AC`, cls: "good"
            }))) : "",
            detail: `You have solved problems across ${solvedTopicList.length} of ${ALL_TAGS.length} Codeforces topics.`,
            tip: solvedTopicList[0] ? `Most practiced topic: ${esc(solvedTopicList[0].name)} (${solvedTopicList[0].solved} solved).` : ""
        },
        {
            label: "Language Footprint",
            badge: `${Object.keys(langs).length} language${Object.keys(langs).length === 1 ? "" : "s"}`,
            value: langRows[0] ? esc(langRows[0].name) : "N/A",
            small: true,
            html: langRows.length ? barsHtml(langRows) : "",
            detail: `Primary submission language across ${subs.length.toLocaleString()} career submissions.`,
            tip: contests.length ? `Rated contests entered: ${contests.length}${bestRank ? ` · Best rank #${bestRank}` : ""}.` : "Ready for your next rated contest."
        },
        {
            label: "Strongest Topics",
            badge: "High Conversion",
            value: A.strong.length ? esc(A.strong[0].name) : "Need Data",
            small: true,
            html: A.strong.length ? tagRows(A.strong, "good") : "",
            detail: A.strong.length ? "Topics with your highest solve rate and cleanest conversions." : "Attempt 3+ problems in a topic to unlock.",
            tip: A.strong[0] ? `Average solved rating in ${esc(A.strong[0].name)}: ${A.strong[0].avgRating || "N/A"}.` : ""
        },
        {
            label: "Weakest Topics",
            badge: "Needs Drills",
            value: A.weak.length ? esc(A.weak[0].name) : "Clean Sheet",
            small: true,
            html: A.weak.length ? tagRows(A.weak, "bad") : "",
            detail: A.weak.length ? "Lowest solve rates or highest retries per AC." : "No weak tag stood out in this period.",
            tip: A.weak[0] ? `Averaging ${A.weak[0].perSolve.toFixed(1)} submissions per AC in ${esc(A.weak[0].name)}.` : ""
        },
        {
            label: "Rating Bands",
            badge: comfort ? `Comfort ${comfort}+` : "Range",
            value: comfort ? `${comfort}+` : "N/A",
            html: barsHtml(bandRows),
            detail: "Your solve rate broken down by 200-point rating brackets.",
            tip: (comfort ? `Comfort zone: up to ${comfort + 199}. ` : "") + (growth ? `Push zone: ${growth}–${growth + 199}.` : "")
        },
        {
            label: "Mistake Patterns",
            badge: `${firstTryRate}% 1-try AC`,
            value: `${firstTryRate}%`,
            countTo: firstTryRate,
            suffix: "%",
            html: vList.length ? barsHtml(vList.slice(0, 4).map(([v, n]) => ({ name: vNames[v] || v, pct: pct(n, failTotal), num: n, cls: "bad" }))) : "",
            detail: "Problems solved cleanly on the very first submission.",
            tip: vTip
        }
    ];

    if (rivalBundle) {
        const R = summarizeUser(rivalBundle);
        const rName = rivalBundle.info.handle;
        const duelMetrics = [
            ["Solved", S.solvedList.length, R.solvedList.length],
            ["Max Rating", S.hardest, R.hardest],
            ["1st-Try %", S.firstTryRate + "%", R.firstTryRate + "%", S.firstTryRate, R.firstTryRate],
            ["CF Delta", (S.delta >= 0 ? "+" : "") + S.delta, (R.delta >= 0 ? "+" : "") + R.delta, S.delta, R.delta]
        ];
        const duelHtml = '<div class="duel-grid">' + duelMetrics.map(([lbl, a, b, na = a, nb = b]) =>
            `<div class="duel-row">
        <div class="duel-val ${na > nb ? "win" : ""}">${esc(a)}</div>
        <div class="duel-label">${esc(lbl)}</div>
        <div class="duel-val ${nb > na ? "win" : ""}">${esc(b)}</div>
      </div>`).join("") + '</div>';

        cards.push({
            label: "1v1 Duel",
            badge: `${info.handle} vs ${rName}`,
            value: `${info.handle} vs ${rName}`,
            small: true,
            wide: true,
            html: duelHtml,
            detail: "Green highlights the winner in each category for this period."
        });
    }

    cards.push(
        {
            label: "Untouched Topics",
            badge: "Explore Next",
            value: `${untouched.length}+ skipped`,
            small: true,
            html: '<div class="chips">' + untouched.map(t => `<span class="chip">${esc(t)}</span>`).join("") + '</div>',
            detail: `Common Codeforces topics you didn't touch at all ${periodText()}.`
        },
        {
            label: "Your Archetype",
            badge: "Downloadable Card",
            value: esc(title),
            small: true,
            wide: true,
            celebrate: true,
            detail: "Forged from your top topic, peak coding hour, accuracy, and verdict signature.",
            tip: "Click 'Download PNG' above to save your Wrapped poster, or click 'GET STARTED' for your adaptive Practice Sheet!"
        }
    );

    current = 0;
    navDir = 1;
    $("wrap").style.display = "block";
    renderCurrentView();
    return true;
}
