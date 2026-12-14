/* ===== Hero: 3D ASCII Sphere Animation, Scroll Reveal & CTA Helpers ===== */
(function initHero() {
    // 1. Smooth scroll / demo CTA helpers
    window.scrollToWorkspace = function () {
        const target = $("workspaceSection");
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
        setTimeout(() => {
            const input = $("handle");
            if (input) input.focus({ preventScroll: true });
        }, 450);
    };

    window.tryDemoHero = function () {
        const target = $("workspaceSection");
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
        setTimeout(() => quickTry("tourist"), 350);
    };

    // 2. Scroll-triggered reveal for "What We Do" & middle workspace
    const revealEls = document.querySelectorAll(".reveal-on-scroll");
    if ("IntersectionObserver" in window && revealEls.length) {
        const io = new IntersectionObserver((entries) => {
            for (const entry of entries) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    io.unobserve(entry.target);
                }
            }
        }, { threshold: 0.12 });
        revealEls.forEach(el => io.observe(el));
    } else {
        revealEls.forEach(el => el.classList.add("is-visible"));
    }

    // 3. Rotating 3D ASCII Dot-Matrix Sphere
    const canvas = $("asciiSphere");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const size = 440;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    // Precompute sphere surface points (Fibonacci lattice for even distribution)
    const points = [];
    const totalPts = 680;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < totalPts; i++) {
        const y = 1 - (i / (totalPts - 1)) * 2;
        const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
        const theta = goldenAngle * i;
        points.push({
            x: Math.cos(theta) * radiusAtY,
            y,
            z: Math.sin(theta) * radiusAtY
        });
    }

    const glyphs = [".", ",", ":", ";", "^", "+"];
    let angleY = 0.4;
    let angleX = 0.25;
    let targetTiltX = 0;
    let targetTiltY = 0;

    window.addEventListener("mousemove", (e) => {
        const nx = (e.clientX / window.innerWidth - 0.5) * 0.45;
        const ny = (e.clientY / window.innerHeight - 0.5) * 0.35;
        targetTiltY = nx;
        targetTiltX = ny;
    }, { passive: true });

    const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function drawSphere() {
        ctx.clearRect(0, 0, size, size);
        ctx.font = "500 12px 'JetBrains Mono', monospace";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        if (!reducedMotion) {
            angleY += 0.0055;
            angleX += (0.28 + targetTiltX - angleX) * 0.04;
        }

        const effectiveY = angleY + targetTiltY;
        const cosY = Math.cos(effectiveY);
        const sinY = Math.sin(effectiveY);
        const cosX = Math.cos(angleX);
        const sinX = Math.sin(angleX);

        const R = 166;
        const cx = size / 2;
        const cy = size / 2;

        // Sort back-to-front for clean depth layering
        const projected = [];
        for (let i = 0; i < points.length; i++) {
            const p = points[i];
            // Rotate around Y
            const x1 = p.x * cosY - p.z * sinY;
            const z1 = p.z * cosY + p.x * sinY;
            // Rotate around X
            const y2 = p.y * cosX - z1 * sinX;
            const z2 = z1 * cosX + p.y * sinX;

            // Create a subtle diagonal ribbon/crescent density like the reference visual
            const band = Math.abs(x1 * 0.65 + y2 * 0.75);
            if (z2 < -0.25 || band < 0.14) continue;

            const depth = (z2 + 1) / 2; // 0..1
            projected.push({
                sx: cx + x1 * R,
                sy: cy + y2 * R,
                depth
            });
        }

        projected.sort((a, b) => a.depth - b.depth);

        for (let i = 0; i < projected.length; i++) {
            const pt = projected[i];
            const glyphIdx = Math.min(glyphs.length - 1, Math.floor(pt.depth * glyphs.length));
            const alpha = (0.18 + pt.depth * 0.78).toFixed(2);
            ctx.fillStyle = `rgba(226, 232, 240, ${alpha})`;
            ctx.fillText(glyphs[glyphIdx], pt.sx, pt.sy);
        }

        if (!reducedMotion) requestAnimationFrame(drawSphere);
    }

    drawSphere();
})();
