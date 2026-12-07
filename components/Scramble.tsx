"use client";
import { useEffect } from "react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/+#";
const TARGET = "header nav a, .menu-link, .btn, .btn-light, .btn-ghost, [data-scramble]";

/** Labels decode letter by letter, like a screen coming online: on hover for links and buttons, once on arrival for headings. */
export function Scramble() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const run = (el: HTMLElement, ms = 520) => {
      if (el.children.length || el.dataset.scr === "1") return;
      const final = el.textContent ?? ""; if (final.trim().length < 2) return;
      el.dataset.scr = "1"; const t0 = performance.now();
      // The element keeps its real text for readers and layout; only what is drawn changes.
      const step = (now: number) => {
        const p = Math.min(1, (now - t0) / ms);
        const keep = Math.floor(p * final.length);
        el.textContent = final.split("").map((ch, i) => (i < keep || ch === " " ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0])).join("");
        if (p < 1) requestAnimationFrame(step); else { el.textContent = final; el.dataset.scr = "0"; }
      };
      requestAnimationFrame(step);
    };
    const over = (e: PointerEvent) => { if (e.pointerType !== "mouse") return; const el = (e.target as Element | null)?.closest<HTMLElement>(TARGET); if (el) run(el); };
    document.addEventListener("pointerover", over, { passive: true });
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { io.unobserve(e.target); run(e.target as HTMLElement, 700); } }), { threshold: 0.6 });
    const seen = new WeakSet<Element>();
    const scan = () => document.querySelectorAll<HTMLElement>("main h1").forEach((h) => { if (!seen.has(h) && !h.children.length) { seen.add(h); io.observe(h); } });
    scan(); const mo = new MutationObserver(scan); const main = document.querySelector("main"); if (main) mo.observe(main, { childList: true, subtree: true });
    return () => { document.removeEventListener("pointerover", over); io.disconnect(); mo.disconnect(); };
  }, []);
  return null;
}
