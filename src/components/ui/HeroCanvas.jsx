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

    const isMobile = width < 640;
    const count = isMobile
      ? 24
      : Math.min(54, Math.max(32, Math.floor((width * height) / 25000)));
    const maxDist = isMobile ? 145 : 165;
    const cursorRadius = 185;

    const nodes = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      r: i % 4 === 0 ? 2.2 : 1.4,
      isEmber: i % 4 === 0,
      hasHalo: i % 6 === 0,
    }));

    const pulses = Array.from({ length: isMobile ? 5 : 10 }, (_, idx) => ({
      from: idx % count,
      to: (idx * 3 + 1) % count,
      t: Math.random(),
      speed: 0.004 + Math.random() * 0.005,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Update node positions + gentle cursor attraction when nearby
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (mouse.active) {
          const dx = mouse.x - n.x;
          const dy = mouse.y - n.y;
          const d = Math.hypot(dx, dy);
          if (d < cursorRadius && d > 24) {
            n.x += (dx / d) * 0.14;
            n.y += (dy / d) * 0.14;
          }
        }

        n.x += n.vx;
        n.y += n.vy;
        if (n.x < -20) n.x = width + 20;
        if (n.x > width + 20) n.x = -20;
        if (n.y < -20) n.y = height + 20;
        if (n.y > height + 20) n.y = -20;
      }

      // Draw neuron-to-neuron connections
      const activeEdges = [];
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const alpha = 1 - dist / maxDist;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle =
              a.isEmber || b.isEmber
                ? `rgba(139, 92, 246, ${alpha * 0.34})`
                : `rgba(244, 244, 245, ${alpha * 0.14})`;
            ctx.lineWidth = 0.9;
            ctx.stroke();
            activeEdges.push([i, j]);
          }
        }
      }

      // Draw smooth cursor-to-neuron connections within cursorRadius
      if (mouse.active) {
        for (let i = 0; i < nodes.length; i++) {
          const n = nodes[i];
          const dist = Math.hypot(mouse.x - n.x, mouse.y - n.y);
          if (dist < cursorRadius) {
            const alpha = Math.pow(1 - dist / cursorRadius, 1.2);
            ctx.beginPath();
            ctx.moveTo(mouse.x, mouse.y);
            ctx.lineTo(n.x, n.y);
            ctx.strokeStyle = `rgba(139, 92, 246, ${alpha * 0.72})`;
            ctx.lineWidth = 1.05;
            ctx.stroke();
          }
        }
      }

      // Draw traveling orange signal pulses along neuron paths
      for (let p = 0; p < pulses.length; p++) {
        const pulse = pulses[p];
        const a = nodes[pulse.from];
        const b = nodes[pulse.to];
        const dist = Math.hypot(b.x - a.x, b.y - a.y);

        if (dist > maxDist * 1.25 || pulse.t >= 1) {
          if (activeEdges.length > 0) {
            const edge =
              activeEdges[Math.floor(Math.random() * activeEdges.length)];
            pulse.from = edge[0];
            pulse.to = edge[1];
            pulse.t = 0;
          }
        } else {
          pulse.t += pulse.speed;
          const px = a.x + (b.x - a.x) * pulse.t;
          const py = a.y + (b.y - a.y) * pulse.t;

          const grad = ctx.createRadialGradient(px, py, 0, px, py, 10);
          grad.addColorStop(0, "rgba(196, 181, 253, 0.95)");
          grad.addColorStop(0.4, "rgba(139, 92, 246, 0.45)");
          grad.addColorStop(1, "rgba(139, 92, 246, 0)");
          ctx.beginPath();
          ctx.arc(px, py, 10, 0, Math.PI * 2);
          ctx.fillStyle = grad;
          ctx.fill();

          ctx.beginPath();
          ctx.arc(px, py, 2, 0, Math.PI * 2);
          ctx.fillStyle = "#c4b5fd";
          ctx.fill();
        }
      }

      // Draw nodes + soft ember halos
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (n.hasHalo) {
          const halo = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, 22);
          halo.addColorStop(0, "rgba(139, 92, 246, 0.4)");
          halo.addColorStop(0.5, "rgba(139, 92, 246, 0.12)");
          halo.addColorStop(1, "rgba(139, 92, 246, 0)");
          ctx.beginPath();
          ctx.arc(n.x, n.y, 22, 0, Math.PI * 2);
          ctx.fillStyle = halo;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = n.isEmber
          ? "rgba(167, 139, 250, 0.92)"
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
