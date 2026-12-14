/* ===== Render: card markup, view switching, animations, confetti ===== */
function cardMarkup(c, extraClass = "") {
    const body = c.dynamic ? `<div class="rec-box">${c.dynamic()}</div>` : (c.html || "");
    return `<div class="card ${c.wide ? "wide" : ""} ${extraClass}">
    <div>
      <div class="card-head">
        <span class="label">${c.label}</span>
        ${c.badge ? `<span class="badge-pill">${esc(c.badge)}</span>` : ""}
      </div>
      <div class="value ${c.small ? "small" : ""} ${c.tone || ""}" ${c.countTo ? `data-count="${c.countTo}" data-suffix="${c.suffix || ""}"` : ""}>${c.value}</div>
      <div class="detail">${c.detail}</div>
      ${body}
    </div>
    ${c.tip ? `<div class="tip">${c.tip}</div>` : ""}
  </div>`;
}

function setMode(mode) {
    viewMode = mode;
    $("storyModeBtn").classList.toggle("active", mode === "story");
    $("bentoModeBtn").classList.toggle("active", mode === "bento");
    $("storyView").style.display = mode === "story" ? "block" : "none";
    $("bentoView").classList.toggle("active", mode === "bento");
    renderCurrentView();
}

function renderCurrentView() {
    if (!cards.length) return;
    if (viewMode === "story") {
        $("storyDots").innerHTML = cards.map((_, i) =>
            `<div class="story-dot ${i < current ? "done" : i === current ? "active" : ""}" onclick="jumpCard(${i})"></div>`
        ).join("");
        const c = cards[current];
        $("cardWrap").innerHTML = cardMarkup(c, navDir >= 0 ? "enter-next" : "enter-prev");
        $("progress").textContent = `${current + 1} / ${cards.length}`;
        $("prevBtn").disabled = current === 0;
        $("nextBtn").disabled = current === cards.length - 1;
        animateInside($("cardWrap"));
        if (c.celebrate) fireConfetti();
    } else {
        $("bentoView").innerHTML = cards.map(c => cardMarkup(c)).join("");
        animateInside($("bentoView"));
    }
    bindCardSpotlights();
}

function changeCard(step) {
    const next = current + step;
    if (next < 0 || next >= cards.length) return;
    navDir = step;
    current = next;
    renderCurrentView();
}

function jumpCard(idx) {
    navDir = idx >= current ? 1 : -1;
    current = idx;
    renderCurrentView();
}

function animateInside(root) {
    requestAnimationFrame(() => {
        root.querySelectorAll(".fill[data-w]").forEach(el => {
            el.style.width = el.dataset.w + "%";
        });
        root.querySelectorAll(".hour-bar[data-h]").forEach(el => {
            el.style.height = el.dataset.h + "%";
        });
        root.querySelectorAll("[data-count]").forEach(el => {
            const target = +el.dataset.count;
            const suffix = el.dataset.suffix || "";
            const start = performance.now();
            const dur = 650;
            function tick(now) {
                const p = Math.min(1, (now - start) / dur);
                const eased = 1 - Math.pow(1 - p, 3);
                el.textContent = Math.round(target * eased) + suffix;
                if (p < 1) requestAnimationFrame(tick);
            }
            requestAnimationFrame(tick);
        });
    });
}

function bindCardSpotlights() {
    document.querySelectorAll(".card").forEach(card => {
        card.onmousemove = e => {
            const r = card.getBoundingClientRect();
            card.style.setProperty("--mx", (e.clientX - r.left) + "px");
            card.style.setProperty("--my", (e.clientY - r.top) + "px");
        };
    });
}

function fireConfetti() {
    const canvas = $("confetti");
    const ctx = canvas.getContext("2d");
    canvas.width = innerWidth;
    canvas.height = innerHeight;
    const accent = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#38bdf8";
    const colors = [accent, "#818cf8", "#4ade80", "#fbbf24", "#f8fafc"];
    const pieces = Array.from({ length: 75 }, () => ({
        x: innerWidth * (0.2 + Math.random() * 0.6),
        y: innerHeight * 0.45,
        vx: (Math.random() - 0.5) * 11,
        vy: -Math.random() * 11 - 4,
        size: 4 + Math.random() * 5,
        color: colors[Math.floor(Math.random() * colors.length)],
        life: 1
    }));
    function frame() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        let alive = false;
        for (const p of pieces) {
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.28;
            p.life -= 0.015;
            if (p.life > 0) {
                alive = true;
                ctx.globalAlpha = p.life;
                ctx.fillStyle = p.color;
                ctx.fillRect(p.x, p.y, p.size, p.size * 0.6);
            }
        }
        ctx.globalAlpha = 1;
        if (alive) requestAnimationFrame(frame);
        else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    requestAnimationFrame(frame);
}
