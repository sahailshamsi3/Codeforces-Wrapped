/* ===== Main: event listeners and startup (loaded last) ===== */
$("handle").addEventListener("keydown", e => { if (e.key === "Enter") getWrap(); });
$("rivalHandle").addEventListener("keydown", e => { if (e.key === "Enter") getWrap(); });

document.addEventListener("keydown", e => {
    if (viewMode !== "story" || $("wrap").style.display === "none") return;
    if (document.activeElement?.tagName === "INPUT") return;
    if (e.key === "ArrowRight") changeCard(1);
    if (e.key === "ArrowLeft") changeCard(-1);
});

let touchX = 0;
$("cardWrap").addEventListener("touchstart", e => { touchX = e.changedTouches[0].clientX; }, { passive: true });
$("cardWrap").addEventListener("touchend", e => {
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 45) changeCard(dx < 0 ? 1 : -1);
}, { passive: true });

// Period buttons
function syncRangeButtons() {
    document.querySelectorAll("#rangeSeg button").forEach(b =>
        b.classList.toggle("active", +b.dataset.days === rangeDays));
}
$("rangeSeg").addEventListener("click", e => {
    const b = e.target.closest("button[data-days]");
    if (!b) return;
    rangeDays = +b.dataset.days;
    syncRangeButtons();
    // If a wrap is already showing, rebuild it for the new period (uses cached data)
    if ($("handle").value.trim() && $("wrap").style.display !== "none") getWrap();
});

// Read ?range=, ?mode=, and ?handle= from the URL
const urlParams = new URLSearchParams(location.search);
const urlRange = urlParams.get("range");
if (urlRange !== null && [0, 30, 60, 90].includes(+urlRange)) {
    rangeDays = +urlRange;
    syncRangeButtons();
}
const urlMode = urlParams.get("mode");
if (urlMode === "roadmap" || urlMode === "wrapped") {
    setAppMode(urlMode);
}
const initialHandle = urlParams.get("handle");
if (initialHandle) {
    $("handle").value = initialHandle;
    getWrap();
}
