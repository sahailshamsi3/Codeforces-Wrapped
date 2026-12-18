/* ===== Hero: Three.js Stardust Field, Glowing 3D Sphere, Tilt Showcase & Scroll Rail ===== */
(function initHero() {
    const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // 1. Demo CTA helper
    window.tryDemoHero = function () {
        const target = $("workspaceSection");
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
        setTimeout(() => quickTry("tourist"), 380);
    };

    // 2. Scroll-triggered reveal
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

    // 3. Right-edge vertical scroll rail active indicator
    const railDots = document.querySelectorAll(".rail-dot");
    if ("IntersectionObserver" in window && railDots.length) {
        const sectionObserver = new IntersectionObserver((entries) => {
            for (const entry of entries) {
                if (entry.isIntersecting) {
                    const id = entry.target.id;
                    railDots.forEach(d => d.classList.toggle("active", d.dataset.section === id));
                }
            }
        }, { threshold: 0.35 });
        ["heroStage", "aboutSection", "workspaceSection"].forEach(id => {
            const el = $(id);
            if (el) sectionObserver.observe(el);
        });
    }

    // 4. Three.js 3D Floating Stardust Background (when Three.js CDN is available)
    const threeCanvas = $("threeBg");
    if (threeCanvas && typeof THREE !== "undefined" && !reducedMotion) {
        try {
            const renderer = new THREE.WebGLRenderer({ canvas: threeCanvas, alpha: true, antialias: true });
            renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
            renderer.setSize(window.innerWidth, window.innerHeight);

            const scene = new THREE.Scene();
            const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
            camera.position.z = 5;

            const count = 420;
            const positions = new Float32Array(count * 3);
            const colors = new Float32Array(count * 3);
            const palette = [new THREE.Color("#34d399"), new THREE.Color("#60a5fa"), new THREE.Color("#f8fafc"), new THREE.Color("#c084fc")];

            for (let i = 0; i < count; i++) {
                positions[i * 3] = (Math.random() - 0.5) * 18;
                positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
                positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
                const col = palette[i % palette.length];
                colors[i * 3] = col.r;
                colors[i * 3 + 1] = col.g;
                colors[i * 3 + 2] = col.b;
            }

            const geo = new THREE.BufferGeometry();
            geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
            geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

            const mat = new THREE.PointsMaterial({
                size: 0.045,
                vertexColors: true,
                transparent: true,
                opacity: 0.72
            });
            const stars = new THREE.Points(geo, mat);
            scene.add(stars);

            let mx = 0, my = 0;
            window.addEventListener("mousemove", e => {
                mx = (e.clientX / window.innerWidth - 0.5) * 0.4;
                my = (e.clientY / window.innerHeight - 0.5) * 0.4;
            }, { passive: true });

            window.addEventListener("resize", () => {
                camera.aspect = window.innerWidth / window.innerHeight;
                camera.updateProjectionMatrix();
                renderer.setSize(window.innerWidth, window.innerHeight);
            });

            (function animateThree() {
                stars.rotation.y += 0.0008;
                stars.rotation.x += 0.0003;
                camera.position.x += (mx - camera.position.x) * 0.03;
                camera.position.y += (-my - camera.position.y) * 0.03;
                renderer.render(scene, camera);
                requestAnimationFrame(animateThree);
            })();
        } catch (e) { }
    }

    // 5. Tilted Showcase Mouse Parallax + Glowing 3D ASCII Sphere
    const showcase = $("heroShowcase");
    const canvas = $("asciiSphere");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    const size = 460;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    const points = [];
    const totalPts = 720;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < totalPts; i++) {
        const y = 1 - (i / (totalPts - 1)) * 2;
        const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
        const theta = goldenAngle * i;
        points.push({ x: Math.cos(theta) * radiusAtY, y, z: Math.sin(theta) * radiusAtY });
    }

    const glyphs = [".", ",", ":", ";", "^", "+", "*"];
    let angleY = 0.4;
    let angleX = 0.25;
    let targetTiltX = 0;
    let targetTiltY = 0;

    window.addEventListener("mousemove", (e) => {
        const nx = (e.clientX / window.innerWidth - 0.5);
        const ny = (e.clientY / window.innerHeight - 0.5);
        targetTiltY = nx * 0.5;
        targetTiltX = ny * 0.4;
        if (showcase && !reducedMotion && window.innerWidth > 900) {
            showcase.style.transform = `perspective(1200px) rotateY(${(-9 + nx * 5).toFixed(2)}deg) rotateX(${(-ny * 4).toFixed(2)}deg) rotateZ(-2.5deg)`;
        }
    }, { passive: true });

    function drawSphere() {
        ctx.clearRect(0, 0, size, size);
        ctx.font = "600 12px 'JetBrains Mono', monospace";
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

        const R = 172;
        const cx = size / 2;
        const cy = size / 2;
        const accentHex = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#34d399";

        const projected = [];
        for (let i = 0; i < points.length; i++) {
            const p = points[i];
            const x1 = p.x * cosY - p.z * sinY;
            const z1 = p.z * cosY + p.x * sinY;
            const y2 = p.y * cosX - z1 * sinX;
            const z2 = z1 * cosX + p.y * sinX;

            const band = Math.abs(x1 * 0.62 + y2 * 0.78);
            if (z2 < -0.25 || band < 0.13) continue;

            const depth = (z2 + 1) / 2;
            projected.push({ sx: cx + x1 * R, sy: cy + y2 * R, depth });
        }

        projected.sort((a, b) => a.depth - b.depth);

        ctx.shadowColor = accentHex;
        for (let i = 0; i < projected.length; i++) {
            const pt = projected[i];
            const glyphIdx = Math.min(glyphs.length - 1, Math.floor(pt.depth * glyphs.length));
            const alpha = (0.24 + pt.depth * 0.76).toFixed(2);
            ctx.shadowBlur = pt.depth > 0.65 ? 10 : 0;
            ctx.fillStyle = pt.depth > 0.78 ? accentHex : `rgba(241, 245, 249, ${alpha})`;
            ctx.fillText(glyphs[glyphIdx], pt.sx, pt.sy);
        }
        ctx.shadowBlur = 0;

        if (!reducedMotion) requestAnimationFrame(drawSphere);
    }

    drawSphere();
})();
