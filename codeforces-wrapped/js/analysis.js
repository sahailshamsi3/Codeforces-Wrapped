/* ===== Analysis: per-window stats, persona, user summary ===== */
function analyzeWindow(subs) {
    const probs = new Map();
    const sorted = subs.slice().sort((a, b) => a.creationTimeSeconds - b.creationTimeSeconds);
    for (const s of sorted) {
        if (!s.problem) continue;
        const id = (s.problem.contestId || "X") + "-" + s.problem.index;
        if (!probs.has(id)) {
            probs.set(id, { id, p: s.problem, attempts: 0, solved: false, firstTry: false, solvedAt: 0, lastAttemptAt: 0 });
        }
        const x = probs.get(id);
        x.attempts++;
        x.lastAttemptAt = s.creationTimeSeconds;
        if (s.verdict === "OK" && !x.solved) {
            x.solved = true;
            x.solvedAt = s.creationTimeSeconds;
            x.firstTry = x.attempts === 1;
        }
    }

    const tags = {};
    for (const x of probs.values()) {
        for (const t of (x.p.tags || [])) {
            if (!tags[t]) tags[t] = { name: t, tried: 0, solved: 0, attempts: 0, ratings: [] };
            const T = tags[t];
            T.tried++;
            T.attempts += x.attempts;
            if (x.solved) {
                T.solved++;
                if (x.p.rating) T.ratings.push(x.p.rating);
            }
        }
    }

    const tagList = Object.values(tags).map(t => ({
        ...t,
        rate: t.solved / t.tried,
        perSolve: t.attempts / Math.max(t.solved, 1),
        avgRating: avg(t.ratings)
    }));
    tagList.forEach(t => t.score = t.rate * 0.65 + (1 / t.perSolve) * 0.35);

    const eligible = tagList.filter(t => t.tried >= 3).sort((a, b) => b.score - a.score);
    const strong = eligible.filter(t => t.rate >= 0.5).slice(0, 4);
    const weak = eligible.filter(t => !strong.includes(t)).reverse().slice(0, 4);

    return { probs, tagList, strong, weak, attemptedTags: new Set(tagList.map(t => t.name)) };
}

function getPersona(topTag, topHour, firstTryRate, topVerdict) {
    let when = "Evening";
    if (topHour >= 22 || topHour <= 3) when = "Midnight";
    else if (topHour <= 9) when = "Early Bird";
    else if (topHour <= 16) when = "Daylight";

    let style = "Grinder";
    if (firstTryRate >= 65) style = "Sniper";
    else if (topVerdict === "TIME_LIMIT_EXCEEDED") style = "Optimizer";
    else if (topVerdict === "WRONG_ANSWER" && firstTryRate < 35) style = "Warrior";

    const tag = topTag ? topTag.replace(/\b\w/g, c => c.toUpperCase()) : "Algorithm";
    return `${when} ${tag} ${style}`;
}

function summarizeUser(bundle) {
    const now = Date.now() / 1000;
    const monthAgo = windowStart(bundle.subs, now);
    const subs = bundle.subs.filter(s => s.creationTimeSeconds >= monthAgo);
    const A = analyzeWindow(subs);
    const probList = [...A.probs.values()];
    const solvedList = probList.filter(x => x.solved);
    const accepted = subs.filter(s => s.verdict === "OK").length;

    const hardestItem = solvedList
        .filter(x => x.p.rating)
        .sort((a, b) => b.p.rating - a.p.rating || a.attempts - b.attempts)[0] || null;
    const hardest = hardestItem ? hardestItem.p.rating : 0;
    const firstTryRate = pct(probList.filter(x => x.firstTry).length, probList.length);

    const contests = bundle.ratings.filter(r => !rangeDays || r.ratingUpdateTimeSeconds > monthAgo);
    const delta = contests.reduce((s, r) => s + (r.newRating - r.oldRating), 0);
    const bestRank = contests.length ? Math.min(...contests.map(c => c.rank)) : null;
    const spanDays = rangeDays || Math.ceil((now - monthAgo) / DAY) + 1;

    return { subs, A, probList, solvedList, accepted, hardest, hardestItem, firstTryRate, contests, delta, bestRank, now, monthAgo, spanDays };
}
