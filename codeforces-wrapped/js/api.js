/* ===== API: Codeforces fetching + main "getWrap" flow ===== */
async function cfFetch(endpoint) {
    const res = await fetch("https://codeforces.com/api/" + endpoint);
    const data = await res.json();
    if (data.status !== "OK") throw new Error(data.comment || "Codeforces API error");
    return data.result;
}

async function fetchUserBundle(handle) {
    const [infoArr, subs] = await Promise.all([
        cfFetch("user.info?handles=" + encodeURIComponent(handle)),
        cfFetch("user.status?handle=" + encodeURIComponent(handle)) // full history, needed for "Full career"
    ]);
    let ratings = [];
    try {
        ratings = await cfFetch("user.rating?handle=" + encodeURIComponent(handle));
    } catch (e) { }
    return { info: infoArr[0], subs, ratings };
}

// Fetch once per handle, then reuse when the period changes
async function loadBundle(handle) {
    const k = handle.toLowerCase();
    if (!bundleCache[k]) bundleCache[k] = await fetchUserBundle(handle);
    return bundleCache[k];
}

async function getWrap() {
    const handle = $("handle").value.trim();
    const rivalHandle = $("rivalHandle").value.trim();
    if (!handle) { setMessage("Please enter a Codeforces handle."); return; }

    const myRun = ++runId;
    setMessage("");
    $("goBtn").disabled = true;
    $("goBtn").textContent = "Loading...";
    $("wrap").style.display = "none";
    $("roadmapView").style.display = "none";
    $("loader").style.display = "block";

    try {
        const main = await loadBundle(handle);
        if (myRun !== runId) return;

        let rival = null;
        if (rivalHandle && rivalHandle.toLowerCase() !== handle.toLowerCase()) {
            $("loaderText").textContent = `Fetching rival ${rivalHandle} for 1v1 duel...`;
            try {
                rival = await loadBundle(rivalHandle);
            } catch (e) {
                setMessage(`Note: Rival "${rivalHandle}" could not be loaded; showing your wrap solo.`);
            }
        }

        if (myRun !== runId) return;
        lastBundle = main;

        const url = new URL(location.href);
        url.searchParams.set("handle", main.info.handle);
        url.searchParams.set("range", rangeDays);
        url.searchParams.set("mode", appMode);
        history.replaceState(null, "", url);

        if (appMode === "roadmap") {
            renderRoadmap(main);
            return;
        }

        const ok = buildExperience(main, rival);
        if (!ok) return;

        // Background: build the practice plan and add the card when ready
        getRecommendations(main.subs, main.info).then(recs => {
            if (myRun !== runId || !recs || !cards.length) return;
            if (!Object.values(recs).some(a => a.length)) return;
            recPools = recs;
            pickRecs();

            const recCard = {
                label: "Try These Next",
                badge: "Practice Plan",
                value: "Problems For You",
                small: true,
                wide: true,
                dynamic: recInnerHtml,
                detail: "Picked from the Codeforces problemset. You have never submitted any of these."
            };
            const idx = cards.findIndex(c => c.label === "Untouched Topics");
            cards.splice(idx < 0 ? cards.length - 1 : idx, 0, recCard);
            renderCurrentView();
        });
    } catch (err) {
        console.error(err);
        setMessage("Could not load handle: " + err.message);
    } finally {
        $("loader").style.display = "none";
        $("loaderText").textContent = "Fetching Codeforces profile & submissions...";
        $("goBtn").disabled = false;
        $("goBtn").textContent = appMode === "roadmap" ? "Show roadmap" : "Show my wrap";
    }
}
