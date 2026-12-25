import { useEffect, useRef } from "react";

export default function HeroCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animId;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = window.innerWidth;
    let height = window.innerHeight;

    const mouse = { x: -9999, y: -9999, active: false };

    const onMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };
    const onMouseLeave = () => {
      mouse.active = false;
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);

    // Build distributed small 3-4 node constellations across the whole screen
    const isMobile = width < 640;
    const cols = isMobile ? 3 : 5;
    const rows = isMobile ? 4 : 3;
    const nodes = [];
    const edges = [];

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        // Leave a couple cells empty randomly for organic breathing room
        if ((r + c) % 3 === 1 && Math.random() < 0.35) continue;

        const cx = ((c + 0.25 + Math.random() * 0.5) / cols) * width;
        const cy = ((r + 0.25 + Math.random() * 0.5) / rows) * height;
        const clusterSize = 3 + (Math.random() > 0.55 ? 1 : 0);
        const baseIdx = nodes.length;
        const vx = (Math.random() - 0.5) * 0.22;
        const vy = (Math.random() - 0.5) * 0.22;

        for (let k = 0; k < clusterSize; k++) {
          const angle = (k / clusterSize) * Math.PI * 2 + Math.random() * 0.8;
          const spread = 28 + Math.random() * 48;
          nodes.push({
            x: cx + Math.cos(angle) * spread,
            y: cy + Math.sin(angle) * spread,
            vx: vx + (Math.random() - 0.5) * 0.08,
            vy: vy + (Math.random() - 0.5) * 0.08,
            r: k === 0 ? 2.1 : 1.3,
            isEmber: k === 0 || (k === 2 && Math.random() > 0.4),
            hasHalo: k === 0 && Math.random() > 0.35,
          });
        }

        // Connect only within this small constellation (chain + 1 optional link, no spider web)
        for (let k = 0; k < clusterSize - 1; k++) {
          edges.push([baseIdx + k, baseIdx + k + 1]);
        }
        if (clusterSize >= 3 && Math.random() > 0.45) {
          edges.push([baseIdx, baseIdx + clusterSize - 1]);
        }
      }
    }

    // Orange signal pulses moving smoothly along constellation edges
    const pulses = edges
      .filter((_, idx) => idx % 2 === 0)
      .slice(0, isMobile ? 5 : 9)
      .map((edge) => ({
        from: edge[0],
        to: edge[1],
        t: Math.random(),
        speed: 0.004 + Math.random() * 0.004,
      }));

    const cursorRadius = 155;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Drift each node gently (wrap around edges, no clumping)
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < -30) n.x = width + 30;
        if (n.x > width + 30) n.x = -30;
        if (n.y < -30) n.y = height + 30;
        if (n.y > height + 30) n.y = -30;
      }

      // Draw small constellation edges (skip if wrapped across screen)
      for (let e = 0; e < edges.length; e++) {
        const a = nodes[edges[e][0]];
        const b = nodes[edges[e][1]];
        const dist = Math.hypot(b.x - a.x, b.y - a.y);
        if (dist > 160) continue;

        const alpha = 1 - dist / 160;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle =
          a.isEmber || b.isEmber
            ? `rgba(255, 106, 26, ${alpha * 0.32})`
            : `rgba(244, 244, 245, ${alpha * 0.16})`;
        ctx.lineWidth = 0.85;
        ctx.stroke();
      }

      // Connect nearby nodes cleanly to cursor within cursorRadius
      if (mouse.active) {
        let connected = 0;
        for (let i = 0; i < nodes.length && connected < 5; i++) {
          const n = nodes[i];
          const dist = Math.hypot(mouse.x - n.x, mouse.y - n.y);
          if (dist < cursorRadius) {
            connected++;
            const alpha = Math.pow(1 - dist / cursorRadius, 1.3);
            ctx.beginPath();
            ctx.moveTo(mouse.x, mouse.y);
            ctx.lineTo(n.x, n.y);
            ctx.strokeStyle = `rgba(255, 106, 26, ${alpha * 0.65})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      // Draw traveling orange dots along constellation paths
      for (let p = 0; p < pulses.length; p++) {
        const pulse = pulses[p];
        const a = nodes[pulse.from];
        const b = nodes[pulse.to];
        const dist = Math.hypot(b.x - a.x, b.y - a.y);
        if (dist > 160) continue;

        pulse.t += pulse.speed;
        if (pulse.t >= 1) pulse.t = 0;

        const px = a.x + (b.x - a.x) * pulse.t;
        const py = a.y + (b.y - a.y) * pulse.t;

        const grad = ctx.createRadialGradient(px, py, 0, px, py, 9);
        grad.addColorStop(0, "rgba(255, 184, 107, 0.95)");
        grad.addColorStop(0.45, "rgba(255, 106, 26, 0.45)");
        grad.addColorStop(1, "rgba(255, 106, 26, 0)");
        ctx.beginPath();
        ctx.arc(px, py, 9, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(px, py, 1.8, 0, Math.PI * 2);
        ctx.fillStyle = "#ffb86b";
        ctx.fill();
      }

      // Draw nodes + soft halos
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (n.hasHalo) {
          const halo = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, 20);
          halo.addColorStop(0, "rgba(255, 106, 26, 0.38)");
          halo.addColorStop(0.5, "rgba(255, 106, 26, 0.1)");
          halo.addColorStop(1, "rgba(255, 106, 26, 0)");
          ctx.beginPath();
          ctx.arc(n.x, n.y, 20, 0, Math.PI * 2);
          ctx.fillStyle = halo;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = n.isEmber
          ? "rgba(255, 138, 70, 0.92)"
          : "rgba(244, 244, 245, 0.55)";
        ctx.fill();
      }

      animId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 opacity-90"
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}
