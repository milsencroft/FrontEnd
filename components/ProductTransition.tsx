"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ThemedLoader } from "@/components/ThemedLoader";

/** Time the themed screen stays up, so the move into a fragrance always feels deliberate. */
const MIN_MS = 2600;
const MAX_MS = 9000;
const EVENT = "mc:open-product";
/** Open a fragrance page through the themed screen (used where a click is handled in code). */
export const openProduct = (code: string) => window.dispatchEvent(new CustomEvent(EVENT, { detail: code }));

/**
 * Any link to /shop/<code> (and openProduct) shows the fragrance's themed loading screen for a couple of seconds,
 * then opens the page. The screen stays up until the page is actually there, so nothing half-loaded is ever shown.
 */
export function ProductTransition() {
  const router = useRouter();
  const path = usePathname();
  const [code, setCode] = useState<string | null>(null);
  const timers = useRef<number[]>([]);
  const target = useRef<string | null>(null);
  const clear = () => { timers.current.forEach((t) => window.clearTimeout(t)); timers.current = []; };

  const start = useCallback((c: string) => {
    if (target.current) return;
    target.current = `/shop/${c}`;
    setCode(c);
    router.prefetch(`/shop/${c}`);
    timers.current.push(window.setTimeout(() => router.push(`/shop/${c}`), MIN_MS));
    // Safety net: whatever happens, the screen never stays forever.
    timers.current.push(window.setTimeout(() => { target.current = null; setCode(null); }, MAX_MS));
  }, [router]);

  useEffect(() => {
    const onEvent = (e: Event) => { const c = (e as CustomEvent<string>).detail; if (typeof c === "string") start(c); };
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || a.target === "_blank") return;
      const m = /^\/shop\/([A-Za-z0-9-]{3,40})\/?$/.exec(a.getAttribute("href") ?? "");
      if (!m || path === `/shop/${m[1]}`) return;
      e.preventDefault(); start(m[1]);
    };
    window.addEventListener(EVENT, onEvent); document.addEventListener("click", onClick, true);
    return () => { window.removeEventListener(EVENT, onEvent); document.removeEventListener("click", onClick, true); };
  }, [start, path]);

  // Back button or back gesture while the screen is up: drop the pending move so nothing pushes the visitor forward again.
  useEffect(() => {
    const cancel = () => { if (!target.current) return; clear(); target.current = null; setCode(null); };
    window.addEventListener("popstate", cancel); window.addEventListener("pageshow", cancel);
    return () => { window.removeEventListener("popstate", cancel); window.removeEventListener("pageshow", cancel); };
  }, []);
  useEffect(() => {
    if (target.current && path !== target.current) { clear(); target.current = null; setCode(null); return; }
    if (!target.current || path !== target.current) return;
    clear();
    const t = window.setTimeout(() => { target.current = null; setCode(null); }, 500);
    return () => window.clearTimeout(t);
  }, [path]);
  useEffect(() => clear, []);

  if (!code) return null;
  return <div className="tl-overlay"><ThemedLoader code={code} /></div>;
}
