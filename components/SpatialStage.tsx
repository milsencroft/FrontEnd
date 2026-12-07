"use client";
import { useEffect } from "react";

/**
 * Spatial layer. Sets how far the viewer's pointer (or phone tilt) is from the centre as --px / --py (-1 to 1),
 * so glass panels and headings sit at different depths and shift against each other. Also tracks the light on each panel.
 */
export function SpatialStage() {
  useEffect(() => {
    const root = document.documentElement;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0, tx = 0, ty = 0, cx = 0, cy = 0;
    const loop = () => {
      cx += (tx - cx) * 0.08; cy += (ty - cy) * 0.08;
      root.style.setProperty("--px", cx.toFixed(3)); root.style.setProperty("--py", cy.toFixed(3));
      raf = Math.abs(tx - cx) + Math.abs(ty - cy) > 0.004 ? requestAnimationFrame(loop) : 0;
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(loop); };
    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      tx = (e.clientX / innerWidth - 0.5) * 2; ty = (e.clientY / innerHeight - 0.5) * 2; kick();
      const p = (e.target as Element | null)?.closest<HTMLElement>(".surface, .card, .surface-glass, .spatial");
      if (p) { const r = p.getBoundingClientRect(); p.style.setProperty("--gx", `${e.clientX - r.left}px`); p.style.setProperty("--gy", `${e.clientY - r.top}px`); }
    };
    // Phones: tilting the device moves the layers. Android allows this at once; iOS only after a permission the page can't force, so it stays still there.
    const tilt = (e: DeviceOrientationEvent) => {
      if (e.gamma == null || e.beta == null) return;
      tx = Math.max(-1, Math.min(1, e.gamma / 30)); ty = Math.max(-1, Math.min(1, (e.beta - 50) / 30)); kick();
    };
    document.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("deviceorientation", tilt, { passive: true });
    return () => { document.removeEventListener("pointermove", move); window.removeEventListener("deviceorientation", tilt); if (raf) cancelAnimationFrame(raf); };
  }, []);
  return null;
}

