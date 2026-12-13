/* ===== Poster: shareable PNG generator + share link ===== */
function downloadPoster() {
    if (!lastSummary) return;
    const s = lastSummary;
    const canvas = $("posterCanvas");
    const ctx = canvas.getContext("2d");
    const W = canvas.width, H = canvas.height;

    const bgGrad = ctx.createLinearGradient(0, 0, W, H);
    bgGrad.addColorStop(0, "#070b14");
    bgGrad.addColorStop(1, "#0f172a");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    const glow = ctx.createRadialGradient(W * 0.8, 180, 20, W * 0.8, 180, 540);
    glow.addColorStop(0, hexToRgba(s.rankAccent, 0.28));
    glow.addColorStop(1, "transparent");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = "rgba(148,163,184,0.22)";
    ctx.lineWidth = 3;
    roundRect(ctx, 56, 56, W - 112, H - 112, 36);
    ctx.stroke();

    ctx.fillStyle = s.rankAccent;
    ctx.font = "700 26px Inter, sans-serif";
    ctx.fillText("CODEFORCES · " + s.periodLabel + " WRAPPED", 104, 136);

    ctx.fillStyle = "#f8fafc";
    ctx.font = "700 66px 'Space Grotesk', Inter, sans-serif";
    ctx.fillText(s.handle, 104, 224);

    ctx.fillStyle = "#94a3b8";
    ctx.font = "600 28px Inter, sans-serif";
    ctx.fillText(`${s.rank.toUpperCase()}  ·  RATING ${s.rating}`, 104, 274);

    ctx.fillStyle = hexToRgba(s.rankAccent, 0.14);
    roundRect(ctx, 104, 326, W - 208, 130, 24);
    ctx.fill();
    ctx.fillStyle = "#94a3b8";
    ctx.font = "600 22px Inter, sans-serif";
    ctx.fillText("ARCHETYPE", 138, 374);
    ctx.fillStyle = "#ffffff";
    ctx.font = "700 42px 'Space Grotesk', Inter, sans-serif";
    ctx.fillText(s.title, 138, 428);

    const stats = [
        ["PROBLEMS SOLVED", `${s.solved} / ${s.tried}`],
        ["HARDEST SOLVE", s.hardest ? String(s.hardest) : "N/A"],
        ["CONTEST DELTA", s.contests ? (s.delta >= 0 ? `+${s.delta}` : `${s.delta}`) : "0"],
        ["1ST-TRY AC RATE", `${s.firstTryRate}%`]
    ];
    stats.forEach(([k, v], i) => {
        const col = i % 2, row = Math.floor(i / 2);
        const x = 104 + col * 448, y = 496 + row * 195;
        ctx.fillStyle = "rgba(30, 41, 59, 0.72)";
        roundRect(ctx, x, y, 424, 170, 24);
        ctx.fill();
        ctx.fillStyle = "#94a3b8";
        ctx.font = "600 21px Inter, sans-serif";
        ctx.fillText(k, x + 32, y + 54);
        ctx.fillStyle = s.rankAccent;
        ctx.font = "700 58px 'Space Grotesk', Inter, sans-serif";
        ctx.fillText(v, x + 32, y + 128);
    });

    ctx.fillStyle = "#94a3b8";
    ctx.font = "600 22px Inter, sans-serif";
    ctx.fillText(`${s.activeDays}/${s.spanDays} ACTIVE DAYS  ·  ${s.longest}D STREAK  ·  LATEST 30 DAYS`, 104, 940);
    s.heat.forEach((n, idx) => {
        const col = idx % 10, row = Math.floor(idx / 10);
        const x = 104 + col * 88, y = 972 + row * 64;
        const alpha = n === 0 ? 0.12 : Math.min(1, 0.25 + (n / s.maxDay) * 0.75);
        ctx.fillStyle = n === 0 ? "rgba(148,163,184,0.16)" : hexToRgba(s.rankAccent, alpha);
        roundRect(ctx, x, y, 72, 48, 10);
        ctx.fill();
    });

    ctx.fillStyle = "#cbd5e1";
    ctx.font = "600 24px Inter, sans-serif";
    ctx.fillText("Top Topics: " + (s.topTags.length ? s.topTags.join("  ·  ") : "General Practice"), 104, 1228);

    const link = document.createElement("a");
    link.download = `${s.handle}-codeforces-wrapped.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
}

function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
}

function copyShareLink() {
    navigator.clipboard?.writeText(location.href).then(() => {
        setMessage("Share link copied to clipboard!");
        $("message").style.color = "var(--good)";
        setTimeout(() => { setMessage(""); $("message").style.color = "var(--bad)"; }, 2400);
    });
}
