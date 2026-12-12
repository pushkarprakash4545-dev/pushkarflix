import { useEffect, useRef } from "react";
import "./SpaceChromeBg.css";

function createStars(count) {
  const stars = [];
  for (let i = 0; i < count; i++) {
    const seed1 = Math.sin(i * 12.9898 + 1.23) * 43758.5453;
    const seed2 = Math.sin(i * 78.233 + 4.56) * 28461.1923;
    const seed3 = Math.sin(i * 39.425 + 7.89) * 19384.7123;
    const rx = seed1 - Math.floor(seed1);
    const ry = seed2 - Math.floor(seed2);
    const rz = seed3 - Math.floor(seed3);

    stars.push({
      x: rx,
      y: ry,
      depth: 0.25 + rz * 0.95,
      size: 0.65 + rz * 1.6,
      phase: rz * Math.PI * 2,
      isCrosshair: i % 14 === 0,
    });
  }
  return stars;
}

const STARS = createStars(120);

// Monochrome Swiss-Chrome Solar System Planets
const PLANETS = [
  { id: "mercury", orbit: 74, radius: 4.5, speed: 1.45, offset: 0.4, shade: "steel" },
  { id: "venus", orbit: 108, radius: 7.5, speed: 1.05, offset: 2.1, shade: "silver" },
  { id: "earth", orbit: 148, radius: 8.5, speed: 0.78, offset: 4.0, shade: "chrome", hasMoon: true },
  { id: "mars", orbit: 188, radius: 6.2, speed: 0.58, offset: 5.5, shade: "obsidian" },
  { id: "jupiter", orbit: 256, radius: 17, speed: 0.34, offset: 1.2, shade: "banded" },
  { id: "saturn", orbit: 326, radius: 14, speed: 0.24, offset: 3.4, shade: "chrome", hasRing: true },
  { id: "uranus", orbit: 392, radius: 10, speed: 0.16, offset: 5.1, shade: "silver" },
  { id: "neptune", orbit: 452, radius: 9.5, speed: 0.11, offset: 2.6, shade: "steel" },
];

const ASTEROIDS = Array.from({ length: 48 }, (_, i) => ({
  angle: (i / 48) * Math.PI * 2,
  radiusOffset: ((i * 7) % 19) - 9,
  size: i % 3 === 0 ? 1.5 : 1,
}));

function SpaceChromeBg() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    let animId = 0;
    let time = 0;
    let pointerX = 0;
    let pointerY = 0;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const handlePointerMove = (event) => {
      if (reducedMotion) return;
      pointerX = (event.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (event.clientY / window.innerHeight - 0.5) * 2;
    };

    const drawShadedSphere = (x, y, r, shade, sunX, sunY) => {
      // Lighting vector toward the monochrome Sun
      const dx = sunX - x;
      const dy = sunY - y;
      const dist = Math.hypot(dx, dy) || 1;
      const lx = (dx / dist) * r * 0.42;
      const ly = (dy / dist) * r * 0.42;

      const grad = ctx.createRadialGradient(x + lx, y + ly, r * 0.08, x - lx * 0.4, y - ly * 0.4, r * 1.15);

      if (shade === "chrome") {
        grad.addColorStop(0, "#ffffff");
        grad.addColorStop(0.35, "#cbd5e1");
        grad.addColorStop(0.72, "#334155");
        grad.addColorStop(1, "#090a0d");
      } else if (shade === "banded") {
        grad.addColorStop(0, "#f8fafc");
        grad.addColorStop(0.32, "#94a3b8");
        grad.addColorStop(0.62, "#475569");
        grad.addColorStop(1, "#0b0c10");
      } else if (shade === "obsidian") {
        grad.addColorStop(0, "#cbd5e1");
        grad.addColorStop(0.4, "#475569");
        grad.addColorStop(0.8, "#111318");
        grad.addColorStop(1, "#07080a");
      } else {
        grad.addColorStop(0, "#f1f5f9");
        grad.addColorStop(0.45, "#64748b");
        grad.addColorStop(1, "#0c0d10");
      }

      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.strokeStyle = "rgba(255, 255, 255, 0.25)";
      ctx.lineWidth = 0.8;
      ctx.stroke();
    };

    const draw = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      if (!reducedMotion) {
        time += 0.009;
      }

      const scrollOffset = window.scrollY || 0;

      // 1. Monochrome Starfield Parallax + Swiss Crosshair Stars
      for (let i = 0; i < STARS.length; i++) {
        const st = STARS[i];
        const sx = ((st.x * w - pointerX * st.depth * 14) % w + w) % w;
        const rawY = st.y * h - scrollOffset * (0.06 * st.depth) - pointerY * st.depth * 10;
        const sy = ((rawY % h) + h) % h;
        const twinkle = reducedMotion ? 0.65 : 0.4 + 0.6 * Math.sin(time * 2 + st.phase);
        const alpha = (0.2 + st.depth * 0.5) * twinkle;

        if (st.isCrosshair) {
          const arm = 4 * st.depth;
          ctx.strokeStyle = `rgba(255, 255, 255, ${alpha * 0.8})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(sx - arm, sy);
          ctx.lineTo(sx + arm, sy);
          ctx.moveTo(sx, sy - arm);
          ctx.lineTo(sx, sy + arm);
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.arc(sx, sy, st.size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(226, 232, 240, ${alpha})`;
          ctx.fill();
        }
      }

      // 2. Architectural Solar System Origin & Scale (centered in open Hero focal zone)
      const sunX = w * 0.51 + pointerX * 16;
      const sunY = h * 0.49 - Math.min(scrollOffset * 0.03, 40) + pointerY * 12;
      const sysScale = Math.min(Math.max(w / 1380, 0.56), 1.15);
      const tiltRatio = 0.36 + pointerY * 0.06;
      const planeAngle = -0.22 + pointerX * 0.04;
      const cosP = Math.cos(planeAngle);
      const sinP = Math.sin(planeAngle);

      const projectOrbitPoint = (orbitR, theta) => {
        const ox = Math.cos(theta) * orbitR * sysScale;
        const oy = Math.sin(theta) * orbitR * sysScale * tiltRatio;
        return {
          x: sunX + ox * cosP - oy * sinP,
          y: sunY + ox * sinP + oy * cosP,
          depthZ: Math.sin(theta), // > 0 in front of Sun, < 0 behind Sun
        };
      };

      // Smoothly dim solar glow & orbits when scrolling below Hero or on narrow mobile viewports
      const scrollFade = Math.max(0.18, 1 - scrollOffset / 420);
      const sunAlpha = (w < 768 ? 0.42 : 1) * scrollFade;

      // 3. Concentric Swiss Orbital Ellipses + Sample 3 Subtle Framing Vectors
      ctx.save();
      ctx.globalAlpha = Math.max(0.35, scrollFade);
      ctx.translate(sunX, sunY);
      ctx.rotate(planeAngle);

      PLANETS.forEach((p, idx) => {
        ctx.beginPath();
        ctx.ellipse(
          0,
          0,
          p.orbit * sysScale,
          p.orbit * sysScale * tiltRatio,
          0,
          0,
          Math.PI * 2
        );
        ctx.strokeStyle =
          idx % 2 === 0
            ? "rgba(255, 255, 255, 0.22)"
            : "rgba(203, 213, 225, 0.13)";
        ctx.lineWidth = 1;
        if (idx % 2 === 1) ctx.setLineDash([4, 7]);
        else ctx.setLineDash([]);
        ctx.stroke();
      });
      ctx.setLineDash([]);

      // Asteroid Belt between Mars & Jupiter
      ASTEROIDS.forEach((ast, idx) => {
        const th = ast.angle + time * 0.12;
        const r = (222 + ast.radiusOffset) * sysScale;
        const ax = Math.cos(th) * r;
        const ay = Math.sin(th) * r * tiltRatio;
        ctx.beginPath();
        ctx.arc(ax, ay, ast.size, 0, Math.PI * 2);
        ctx.fillStyle = idx % 2 === 0 ? "rgba(255,255,255,0.48)" : "rgba(148,163,184,0.34)";
        ctx.fill();
      });

      ctx.restore();

      // Compute planet 3D positions & depth-sort relative to Sun (depthZ = 0)
      const bodies = PLANETS.map((p) => {
        const theta = p.offset + time * p.speed;
        const pos = projectOrbitPoint(p.orbit, theta);
        const r = Math.max(3, p.radius * sysScale);
        return { ...p, ...pos, drawRadius: r };
      });

      const backBodies = bodies.filter((b) => b.depthZ < 0).sort((a, b) => a.depthZ - b.depthZ);
      const frontBodies = bodies.filter((b) => b.depthZ >= 0).sort((a, b) => a.depthZ - b.depthZ);

      const renderPlanet = (b) => {
        if (b.hasRing) {
          // Back ring arc
          ctx.save();
          ctx.translate(b.x, b.y);
          ctx.rotate(-0.36);
          ctx.beginPath();
          ctx.ellipse(0, 0, b.drawRadius * 2.1, b.drawRadius * 0.48, 0, Math.PI, Math.PI * 2);
          ctx.strokeStyle = "rgba(255, 255, 255, 0.36)";
          ctx.lineWidth = 1.6;
          ctx.stroke();
          ctx.restore();
        }

        drawShadedSphere(b.x, b.y, b.drawRadius, b.shade, sunX, sunY);

        if (b.hasRing) {
          // Front ring arc
          ctx.save();
          ctx.translate(b.x, b.y);
          ctx.rotate(-0.36);
          ctx.beginPath();
          ctx.ellipse(0, 0, b.drawRadius * 2.1, b.drawRadius * 0.48, 0, 0, Math.PI);
          ctx.strokeStyle = "rgba(255, 255, 255, 0.62)";
          ctx.lineWidth = 1.8;
          ctx.stroke();
          ctx.restore();
        }

        if (b.hasMoon) {
          const mTheta = time * 2.8;
          const mx = b.x + Math.cos(mTheta) * (b.drawRadius * 2.1);
          const my = b.y + Math.sin(mTheta) * (b.drawRadius * 0.9);
          drawShadedSphere(mx, my, Math.max(2, b.drawRadius * 0.3), "chrome", sunX, sunY);
        }
      };

      // Draw planets behind Sun
      ctx.save();
      ctx.globalAlpha = Math.max(0.38, scrollFade);
      backBodies.forEach(renderPlanet);
      ctx.restore();

      // 4. Luminous Monochrome Liquid-Chrome Central Star (Sun)
      const sunR = 32 * sysScale;
      ctx.save();
      ctx.globalAlpha = sunAlpha;
      const corona = ctx.createRadialGradient(sunX, sunY, sunR * 0.25, sunX, sunY, sunR * 4.2);
      corona.addColorStop(0, "rgba(255, 255, 255, 0.72)");
      corona.addColorStop(0.28, "rgba(226, 232, 240, 0.26)");
      corona.addColorStop(0.65, "rgba(148, 163, 184, 0.08)");
      corona.addColorStop(1, "rgba(12, 13, 16, 0)");
      ctx.beginPath();
      ctx.arc(sunX, sunY, sunR * 3.6, 0, Math.PI * 2);
      ctx.fillStyle = corona;
      ctx.fill();

      // Calibration corona ring around Sun
      ctx.beginPath();
      ctx.arc(sunX, sunY, sunR * 1.48, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(255, 255, 255, 0.22)";
      ctx.setLineDash([2, 5]);
      ctx.stroke();
      ctx.setLineDash([]);

      const sunCore = ctx.createRadialGradient(
        sunX - sunR * 0.2,
        sunY - sunR * 0.2,
        sunR * 0.1,
        sunX,
        sunY,
        sunR
      );
      sunCore.addColorStop(0, "#ffffff");
      sunCore.addColorStop(0.65, "#e2e8f0");
      sunCore.addColorStop(1, "#94a3b8");
      ctx.beginPath();
      ctx.arc(sunX, sunY, sunR, 0, Math.PI * 2);
      ctx.fillStyle = sunCore;
      ctx.shadowColor = "rgba(255, 255, 255, 0.7)";
      ctx.shadowBlur = 24;
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.restore();

      // Draw planets passing in front of Sun
      ctx.save();
      ctx.globalAlpha = Math.max(0.38, scrollFade);
      frontBodies.forEach(renderPlanet);
      ctx.restore();

      if (!reducedMotion) {
        animId = window.requestAnimationFrame(draw);
      }
    };

    draw();
    window.addEventListener("mousemove", handlePointerMove, { passive: true });
    if (reducedMotion) {
      window.addEventListener("resize", draw);
      window.addEventListener("scroll", draw, { passive: true });
    }

    return () => {
      if (animId) window.cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", handlePointerMove);
      window.removeEventListener("resize", draw);
      window.removeEventListener("scroll", draw);
    };
  }, []);

  return <canvas ref={canvasRef} className="space-chrome-bg" aria-hidden="true" />;
}

export default SpaceChromeBg;
