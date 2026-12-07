"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { useCart } from "@/lib/cart";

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
  return <Dock />;
}

const I = {
  home: <path d="M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z" />,
  shop: <><path d="M5 8h14l-1 12H6z" /><path d="M9 8a3 3 0 0 1 6 0" /></>,
  find: <><circle cx="12" cy="12" r="9" /><path d="m15.5 8.5-2 5-5 2 2-5z" /></>,
  cart: <><path d="M3 4h3l2.5 11h9L20 7H7" /><circle cx="10" cy="19" r="1.2" /><circle cx="17" cy="19" r="1.2" /></>,
};
/** A floating bar of the four places people go most, on phones and tablets. */
function Dock() {
  const path = usePathname(); const { count } = useCart();
  if (path.startsWith("/admin") || path.startsWith("/auth")) return null;
  const items: [string, string, keyof typeof I][] = [["/", "Home", "home"], ["/shop", "Shop", "shop"], ["/find", "Find", "find"], ["/cart", "Cart", "cart"]];
  return (
    <nav aria-label="Quick" className="dock">
      {items.map(([h, l, k]) => {
        const on = h === "/" ? path === "/" : path.startsWith(h);
        return (
          <Link key={h} href={h} aria-current={on ? "page" : undefined} className="dock-item">
            <svg aria-hidden width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round">{I[k]}</svg>
            <span>{l}</span>{k === "cart" && count > 0 && <b className="dock-count">{count}</b>}
          </Link>
        );
      })}
    </nav>
  );
}
