"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const TICKS = 24;
/** A thin readout on the right edge of wide screens: tick marks that light as you read, with the percentage. */
export function HudRail() {
  const path = usePathname(); const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = box.current; if (!el) return;
    let raf = 0;
    const draw = () => {
      raf = 0; const h = document.documentElement.scrollHeight - innerHeight; const p = h > 0 ? Math.min(1, Math.max(0, scrollY / h)) : 0;
      el.style.setProperty("--hud", String(p));
      const n = el.querySelector("output"); if (n) n.textContent = String(Math.round(p * 100)).padStart(3, "0");
      el.querySelectorAll<HTMLElement>("i").forEach((t, i) => { t.dataset.on = i / (TICKS - 1) <= p + 0.001 ? "1" : "0"; });
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(draw); };
    draw(); addEventListener("scroll", on, { passive: true }); addEventListener("resize", on);
    return () => { removeEventListener("scroll", on); removeEventListener("resize", on); if (raf) cancelAnimationFrame(raf); };
  }, [path]);
  if (path === "/" || path.startsWith("/admin") || path.startsWith("/auth")) return null; // the home hero has its own scroll cue
  return (
    <div ref={box} aria-hidden className="hud">
      <span>SCROLL</span>
      <div>{Array.from({ length: TICKS }, (_, i) => <i key={i} data-on="0" />)}</div>
      <output>000</output>
    </div>
  );
}
