/* ===== Utils: small helpers, formatting, theming ===== */
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const pct = (n, d) => d ? Math.round(n * 100 / d) : 0;
const avg = a => a.length ? Math.round(a.reduce((x, y) => x + y, 0) / a.length) : 0;
const dayKey = ts => { const d = new Date(ts * 1000); return d.getFullYear() + "-" + d.getMonth() + "-" + d.getDate(); };
const hourLabel = h => (h % 12 || 12) + (h < 12 ? " AM" : " PM");
const setMessage = t => { $("message").textContent = t; };

function periodText() { return rangeDays ? `in the last ${rangeDays} days` : "across your whole career"; }
function periodShort() { return rangeDays ? `${rangeDays}-Day` : "Career"; }
function windowStart(subs, now) {
    if (rangeDays) return now - rangeDays * DAY;
    return subs.reduce((m, s) => Math.min(m, s.creationTimeSeconds), now);
}

function hexToRgba(hex, a) {
    const n = parseInt(hex.slice(1), 16);
    return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`;
}

function applyRankTheme(rankStr) {
    const r = (rankStr || "").toLowerCase();
    const found = RANK_THEMES.find(x => r.includes(x.match)) || { accent: "#38bdf8", accent2: "#818cf8" };
    document.documentElement.style.setProperty("--accent", found.accent);
    document.documentElement.style.setProperty("--accent-2", found.accent2);
    document.documentElement.style.setProperty("--accent-soft", hexToRgba(found.accent, 0.22));
    document.documentElement.style.setProperty("--accent-glow", hexToRgba(found.accent, 0.45));
    return found.accent;
}

function barsHtml(rows) {
    return '<div class="bars-wrap">' + rows.map(r =>
        `<div class="row">
      <span class="name" title="${esc(r.name)}">${esc(r.name)}</span>
      <div class="track"><div class="fill ${r.cls || ""}" data-w="${Math.max(3, r.pct)}"></div></div>
      <span class="num">${esc(r.num)}</span>
    </div>`).join("") + '</div>';
}

function quickTry(handle) {
    $("handle").value = handle;
    getWrap();
}

function toggleDuel() {
    const box = $("duelBox");
    box.classList.toggle("open");
    $("duelToggle").textContent = box.classList.contains("open") ? "− Hide comparison" : "+ Compare with a friend";
    if (!box.classList.contains("open")) $("rivalHandle").value = "";
}
