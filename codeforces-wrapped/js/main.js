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

// Read ?handle= from the URL
const urlParams = new URLSearchParams(location.search);
const initialHandle = urlParams.get("handle");
if (initialHandle) {
    $("handle").value = initialHandle;
    getWrap();
}
