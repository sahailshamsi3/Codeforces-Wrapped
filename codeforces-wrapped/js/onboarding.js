/* ===== Onboarding & Auto-Login Flow ===== */
const PROFILE_KEY = "prosolve_profile_v1";
const USERS_DB_KEY = "prosolve_users_db_v1";
const CACHE_KEY = "prosolve_user_cache_v1";

// Auto-redirect if already logged in
(function checkExistingSession() {
    try {
        const raw = localStorage.getItem(PROFILE_KEY);
        if (raw && JSON.parse(raw).handle) {
            location.replace("dashboard.html");
        }
    } catch (e) { }
})();

let verifiedInfo = null;
let selectedTrack = "ICPC";
let selectedDreamRating = "1600";
let selectedTime = "1-2 hrs";
let selectedCompany = "Google";
let selectedRole = "SDE-1 / New Grad";
let selectedSource = "YouTube";

function fillHandle(h) {
    document.getElementById("cfHandleInput").value = h;
    verifyAndContinue();
}

function getUsersDb() {
    try {
        return JSON.parse(localStorage.getItem(USERS_DB_KEY) || "{}");
    } catch (e) {
        return {};
    }
}

function saveUsersDb(db) {
    try {
        localStorage.setItem(USERS_DB_KEY, JSON.stringify(db));
    } catch (e) { }
}

async function verifyAndContinue() {
    const input = document.getElementById("cfHandleInput");
    const btn = document.getElementById("verifyHandleBtn");
    const msg = document.getElementById("handleMsg");
    const handle = input.value.trim();

    if (!handle) {
        msg.textContent = "Please enter your Codeforces handle.";
        input.focus();
        return;
    }

    btn.disabled = true;
    btn.textContent = "Checking...";
    msg.style.color = "var(--muted)";
    msg.textContent = `Verifying ${handle} on Codeforces...`;

    try {
        const res = await fetch("https://codeforces.com/api/user.info?handles=" + encodeURIComponent(handle)).then(r => r.json());
        if (res.status !== "OK" || !res.result || !res.result.length) {
            throw new Error(res.comment || "Handle not found on Codeforces");
        }

        verifiedInfo = res.result[0];
        const key = verifiedInfo.handle.toLowerCase();
        const db = getUsersDb();

        // Returning user -> direct login to dashboard
        if (db[key]) {
            localStorage.setItem(PROFILE_KEY, JSON.stringify(db[key]));
            location.href = "dashboard.html";
            return;
        }

        // New user -> show Step 2 customization questionnaire
        document.getElementById("onboardUserLabel").textContent = verifiedInfo.handle;
        document.getElementById("stepHandle").classList.remove("active");
        document.getElementById("stepQuestions").classList.add("active");
        msg.textContent = "";
    } catch (err) {
        msg.style.color = "var(--bad)";
        msg.textContent = err.message;
    } finally {
        btn.disabled = false;
        btn.textContent = "Continue →";
    }
}

function backToHandle() {
    document.getElementById("stepQuestions").classList.remove("active");
    document.getElementById("stepHandle").classList.add("active");
}

async function finishOnboarding() {
    if (!verifiedInfo) return;
    const btn = document.getElementById("finishOnboardBtn");
    btn.disabled = true;
    btn.textContent = "Setting up...";

    const profile = {
        handle: verifiedInfo.handle,
        track: selectedTrack,
        dreamRating: selectedTrack === "DSA" ? null : +selectedDreamRating,
        dailyTime: selectedTrack === "DSA" ? null : selectedTime,
        dreamCompany: selectedTrack === "DSA" ? selectedCompany : null,
        dreamRole: selectedTrack === "DSA" ? selectedRole : null,
        source: selectedSource,
        createdAt: Date.now()
    };

    const db = getUsersDb();
    db[verifiedInfo.handle.toLowerCase()] = profile;
    saveUsersDb(db);
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));

    // Pre-fetch submissions once and cache so Dashboard loads instantaneously
    try {
        const [subsRes, ratingRes] = await Promise.all([
            fetch("https://codeforces.com/api/user.status?handle=" + encodeURIComponent(verifiedInfo.handle)).then(r => r.json()),
            fetch("https://codeforces.com/api/user.rating?handle=" + encodeURIComponent(verifiedInfo.handle)).then(r => r.json())
        ]);
        if (subsRes.status === "OK") {
            const cache = {
                handle: verifiedInfo.handle,
                info: verifiedInfo,
                subs: subsRes.result || [],
                ratings: ratingRes.status === "OK" ? ratingRes.result : [],
                fetchedAt: Date.now()
            };
            localStorage.setItem(CACHE_KEY, JSON.stringify(cache));
        }
    } catch (e) { }

    location.href = "dashboard.html";
}

// Pill selection helpers
function bindPillGroup(containerId, onSelect) {
    const el = document.getElementById(containerId);
    if (!el) return;
    el.addEventListener("click", e => {
        const btn = e.target.closest("button");
        if (!btn) return;
        el.querySelectorAll("button").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        onSelect(btn.dataset.val || btn.dataset.track);
    });
}

bindPillGroup("trackOptions", track => {
    selectedTrack = track;
    const isDSA = track === "DSA";
    document.getElementById("cpQuestions").style.display = isDSA ? "none" : "block";
    document.getElementById("dsaQuestions").style.display = isDSA ? "block" : "none";
});
bindPillGroup("dreamRatingOptions", val => { selectedDreamRating = val; });
bindPillGroup("timeOptions", val => { selectedTime = val; });
bindPillGroup("dreamCompanyOptions", val => { selectedCompany = val; });
bindPillGroup("dreamRoleOptions", val => { selectedRole = val; });
bindPillGroup("sourceOptions", val => { selectedSource = val; });

document.getElementById("cfHandleInput").addEventListener("keydown", e => {
    if (e.key === "Enter") verifyAndContinue();
});
