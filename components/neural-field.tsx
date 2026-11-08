"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

/* A living neural field: drifting nodes, synapse links, and signal pulses
   that travel along them — the visitor's cursor bends and lights the net.
   Pure canvas: crisp on retina, seamless, ~zero bandwidth.
   Reduced motion: one static frame. Paused offscreen and on hidden tabs. */

type Node = { x: number; y: number; vx: number; vy: number; r: number; hue: 0 | 1 };
type Pulse = { a: number; b: number; t: number; speed: number };

const BLUE = "206,169,108";
const VIOLET = "230,201,141";
const LINK_DIST = 150;

export function NeuralField() {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0, h = 0, dpr = 1;
    let nodes: Node[] = [];
    let pulses: Pulse[] = [];
    let raf = 0;
    let running = false;
    const mouse = { x: -9999, y: -9999 };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(110, Math.max(45, (w * h) / 16000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        r: 1 + Math.random() * 1.8,
        hue: Math.random() < 0.82 ? 0 : 1,
      }));
      pulses = [];
    };

    const step = () => {
      ctx.clearRect(0, 0, w, h);

      for (const n of nodes) {
        // cursor gently attracts nearby nodes
        const dxm = mouse.x - n.x, dym = mouse.y - n.y;
        const dm2 = dxm * dxm + dym * dym;
        if (dm2 < 32400) {
          const dm = Math.sqrt(dm2) || 1;
          n.vx += (dxm / dm) * 0.012;
          n.vy += (dym / dm) * 0.012;
        }
        n.x += n.vx; n.y += n.vy;
        n.vx *= 0.995; n.vy *= 0.995;
        if (n.x < -20) n.x = w + 20; if (n.x > w + 20) n.x = -20;
        if (n.y < -20) n.y = h + 20; if (n.y > h + 20) n.y = -20;
      }

      // links
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i], b = nodes[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 > LINK_DIST * LINK_DIST) continue;
          const d = Math.sqrt(d2);
          const near =
            Math.min(
              (a.x - mouse.x) ** 2 + (a.y - mouse.y) ** 2,
              (b.x - mouse.x) ** 2 + (b.y - mouse.y) ** 2
            ) < 32400;
          const alpha = (1 - d / LINK_DIST) * (near ? 0.34 : 0.14);
          ctx.strokeStyle = `rgba(${a.hue || b.hue ? VIOLET : BLUE},${alpha})`;
          ctx.lineWidth = near ? 1.1 : 0.7;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
          // occasionally fire a signal down this synapse
          if (pulses.length < 26 && Math.random() < 0.0016) {
            pulses.push({ a: i, b: j, t: 0, speed: 0.012 + Math.random() * 0.02 });
          }
        }
      }

      // nodes
      for (const n of nodes) {
        const dm2 = (n.x - mouse.x) ** 2 + (n.y - mouse.y) ** 2;
        const lit = dm2 < 32400;
        ctx.fillStyle = `rgba(${n.hue ? VIOLET : BLUE},${lit ? 0.75 : 0.4})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, lit ? n.r + 0.8 : n.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // travelling signals
      for (let k = pulses.length - 1; k >= 0; k--) {
        const p = pulses[k];
        p.t += p.speed;
        if (p.t >= 1) { pulses.splice(k, 1); continue; }
        const a = nodes[p.a], b = nodes[p.b];
        const x = a.x + (b.x - a.x) * p.t;
        const y = a.y + (b.y - a.y) * p.t;
        const g = ctx.createRadialGradient(x, y, 0, x, y, 7);
        g.addColorStop(0, `rgba(${BLUE},0.85)`);
        g.addColorStop(1, `rgba(${BLUE},0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, 7, 0, Math.PI * 2);
        ctx.fill();
      }

      raf = requestAnimationFrame(step);
    };

    const start = () => {
      if (running) return;
      running = true;
      raf = requestAnimationFrame(step);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    resize();
    if (reduce) {
      // one calm static frame, no animation
      step();
      cancelAnimationFrame(raf);
    } else {
      start();
    }

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.x;
      mouse.y = e.clientY - rect.y;
    };
    const onLeave = () => { mouse.x = -9999; mouse.y = -9999; };
    const onVis = () => {
      if (reduce) return;
      document.hidden ? stop() : start();
    };
    const io = new IntersectionObserver(([entry]) => {
      if (reduce) return;
      entry.isIntersecting ? start() : stop();
    });
    io.observe(canvas);

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      stop();
      io.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [reduce]);

  return <canvas ref={ref} className="absolute inset-0 h-full w-full" aria-hidden />;
}
