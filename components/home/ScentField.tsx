"use client";
import { useEffect, useRef } from "react";

/**
 * A field of light drifting like scent in still air. It swirls on its own and parts around the pointer or a finger.
 * Colour comes from the place the hero is showing. Stops when off screen or when reduced motion is on.
 */
export function ScentField({ host }: { host: React.RefObject<HTMLElement> }) {
  const cv = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = cv.current, h = host.current; if (!c || !h) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = c.getContext("2d"); if (!ctx) return;
    let w = 0, hgt = 0, dpr = 1, raf = 0, visible = true, t = 0, mx = -999, my = -999;
    type P = { x: number; y: number; vx: number; vy: number; life: number };
    let ps: P[] = [];
    const seed = (p?: P): P => ({ x: Math.random() * w, y: Math.random() * hgt, vx: 0, vy: 0, life: p ? 0 : Math.random() * 200 });
    const size = () => {
      dpr = Math.min(2, devicePixelRatio || 1); const r = h.getBoundingClientRect(); w = r.width; hgt = r.height;
      c.width = w * dpr; c.height = hgt * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(520, Math.max(120, (w * hgt) / (matchMedia("(max-width: 700px)").matches ? 5200 : 3600))));
      ps = Array.from({ length: n }, () => seed());
    };
    const colour = () => (getComputedStyle(h).getPropertyValue("--s-spark").trim() || "200 180 120").replace(/\s+/g, ",");
    let col = colour();
    const field = (x: number, y: number) => Math.sin(x * 0.0035 + t * 0.0004) * 1.6 + Math.cos(y * 0.0042 - t * 0.0003) * 1.6 + Math.sin((x + y) * 0.002 + t * 0.0002);
    const frame = () => {
      raf = requestAnimationFrame(frame); if (!visible) return;
      t += 16;
      ctx.globalCompositeOperation = "destination-out"; ctx.fillStyle = "rgba(0,0,0,.09)"; ctx.fillRect(0, 0, w, hgt);
      ctx.globalCompositeOperation = "lighter";
      for (const p of ps) {
        const a = field(p.x, p.y);
        p.vx += Math.cos(a) * 0.05 - 0.002; p.vy += Math.sin(a) * 0.05 - 0.012;
        const dx = p.x - mx, dy = p.y - my, d2 = dx * dx + dy * dy;
        if (d2 < 19600) { const d = Math.sqrt(d2) || 1, f = (1 - d / 140) * 1.4; p.vx += (dx / d) * f; p.vy += (dy / d) * f; }
        p.vx *= 0.94; p.vy *= 0.94; p.x += p.vx; p.y += p.vy; p.life++;
        if (p.x < -10 || p.x > w + 10 || p.y < -10 || p.y > hgt + 10 || p.life > 520) Object.assign(p, seed(p), { life: 0 });
        const k = Math.min(1, p.life / 40) * Math.min(1, (520 - p.life) / 60);
        ctx.fillStyle = `rgba(${col},${(0.5 * k).toFixed(3)})`; ctx.fillRect(p.x, p.y, 1.6, 1.6);
      }
    };
    const rel = (e: PointerEvent | Touch) => { const r = h.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; };
    const pm = (e: PointerEvent) => rel(e); const out = () => { mx = my = -999; };
    const tm = (e: TouchEvent) => { if (e.touches[0]) rel(e.touches[0]); };
    h.addEventListener("pointermove", pm); h.addEventListener("pointerleave", out); h.addEventListener("touchmove", tm, { passive: true }); h.addEventListener("touchend", out);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }); io.observe(h);
    const ro = new ResizeObserver(size); ro.observe(h);
    const mo = new MutationObserver(() => { col = colour(); }); mo.observe(h, { attributes: true, attributeFilter: ["class"] });
    size(); raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); mo.disconnect(); h.removeEventListener("pointermove", pm); h.removeEventListener("pointerleave", out); h.removeEventListener("touchmove", tm); h.removeEventListener("touchend", out); };
  }, [host]);
  return <canvas ref={cv} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" />;
}
