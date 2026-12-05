"use client";
import { useEffect, useRef } from "react";

/** Monsoon ripples: thin rings spread from the cursor (or a tap) like rain on still water. Decoration only. */
export function Ripples({ target }: { target: React.RefObject<HTMLElement> }) {
  const layer = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const host = target.current, box = layer.current; if (!host || !box) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let last = 0, lx = -999, ly = -999;
    const drop = (x: number, y: number, big: boolean) => {
      const s = document.createElement("span"); s.className = big ? "ripple ripple-big" : "ripple";
      s.style.left = `${x}px`; s.style.top = `${y}px`; box.appendChild(s);
      s.addEventListener("animationend", () => s.remove(), { once: true });
      while (box.childElementCount > 24) box.firstElementChild?.remove();
    };
    const at = (e: PointerEvent) => { const r = host.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top] as const; };
    const move = (e: PointerEvent) => {
      const now = performance.now(); const [x, y] = at(e);
      if (now - last < 140 || Math.hypot(x - lx, y - ly) < 36) return;
      last = now; lx = x; ly = y; drop(x, y, false);
    };
    const down = (e: PointerEvent) => { const [x, y] = at(e); drop(x, y, true); };
    host.addEventListener("pointermove", move); host.addEventListener("pointerdown", down);
    return () => { host.removeEventListener("pointermove", move); host.removeEventListener("pointerdown", down); };
  }, [target]);
  return <div ref={layer} aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden" />;
}
