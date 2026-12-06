"use client";
import { useEffect, useRef, useState } from "react";

const LINES = [
  ["Pulari", "Wet earth. Malabar lime. Green apple. Crushed mint.", "Water lily. Green vetiver. Oakmoss."],
  ["Reimei", "Cold-pressed yuzu. Japanese mint. Kaffir lime.", "Ceremonial matcha. Clean vetiver. White cedar."],
] as const;

/**
 * Flashlight reading: the notes sit in the dark and a soft light, following the cursor or a finger, brings them up.
 * Without a pointer, or with reduced motion, the notes are simply visible.
 */
export function Lantern() {
  const box = useRef<HTMLElement>(null);
  const [lit, setLit] = useState(false);
  useEffect(() => {
    const el = box.current; if (!el) return;
    const fine = window.matchMedia("(prefers-reduced-motion: no-preference)").matches;
    if (!fine) { setLit(true); return; }
    const set = (x: number, y: number) => { el.style.setProperty("--lx", `${x}px`); el.style.setProperty("--ly", `${y}px`); };
    const r0 = el.getBoundingClientRect(); set(r0.width * 0.3, r0.height * 0.4);
    const move = (e: PointerEvent) => { const r = el.getBoundingClientRect(); set(e.clientX - r.left, e.clientY - r.top); };
    el.addEventListener("pointermove", move); el.addEventListener("pointerdown", move);
    // Fingers: touch events keep arriving while the page scrolls, so the light follows the finger even when the browser takes over the gesture.
    let finger = false;
    const tmove = (e: TouchEvent) => { const t = e.touches[0]; if (!t) return; finger = true; const r = el.getBoundingClientRect(); set(t.clientX - r.left, t.clientY - r.top); };
    const tend = () => { window.setTimeout(() => { finger = false; }, 1200); };
    el.addEventListener("touchstart", tmove, { passive: true }); el.addEventListener("touchmove", tmove, { passive: true }); el.addEventListener("touchend", tend, { passive: true });
    // Until someone touches it, the light drifts on its own so the section is never just black.
    let raf = 0, touched = false; const t0 = performance.now();
    const mouse = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const touch = (e: PointerEvent) => { if (mouse && e.pointerType === "mouse") touched = true; }; el.addEventListener("pointermove", touch);
    const drift = (t: number) => {
      if (!touched && !finger) { const r = el.getBoundingClientRect(); const s = (t - t0) / 1800; set(r.width * (0.5 + 0.32 * Math.sin(s)), r.height * (0.5 + 0.22 * Math.sin(s * 0.7 + 1))); }
      raf = requestAnimationFrame(drift);
    };
    raf = requestAnimationFrame(drift);
    return () => { cancelAnimationFrame(raf); el.removeEventListener("pointermove", move); el.removeEventListener("pointerdown", move); el.removeEventListener("pointermove", touch); el.removeEventListener("touchstart", tmove); el.removeEventListener("touchmove", tmove); el.removeEventListener("touchend", tend); };
  }, []);
  return (
    <section ref={box} aria-label="The notes" data-lit={lit} className="lantern dark-surface relative isolate touch-pan-y overflow-hidden text-ivory">
      <div aria-hidden className="absolute inset-0 -z-[1] tone-japan" />
      <div aria-hidden className="grain" />
      <div className="wrap grid gap-14 py-24 sm:py-32 lg:grid-cols-2">
        {LINES.map(([name, top, rest]) => (
          <div key={name}>
            <p className="font-serif text-4xl sm:text-5xl">{name}</p>
            <p className="lantern-dim mt-6 font-serif text-2xl leading-relaxed sm:text-3xl">{top}<br />{rest}</p>
          </div>
        ))}
      </div>
      <div aria-hidden className="lantern-lit absolute inset-0">
        <div className="wrap grid gap-14 py-24 sm:py-32 lg:grid-cols-2">
          {LINES.map(([name, top, rest]) => (
            <div key={name}>
              <p className="font-serif text-4xl opacity-0 sm:text-5xl">{name}</p>
              <p className="mt-6 font-serif text-2xl leading-relaxed text-ivory sm:text-3xl">{top}<br />{rest}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
