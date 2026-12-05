"use client";
import { useCallback, useRef } from "react";
import { useScrollProgress } from "@/lib/useScrollProgress";

/** Scrolling pours one place into the next: Keralam's forest green rises into Japan's indigo, and the words follow. */
export function PlaceTide() {
  const outer = useRef<HTMLElement>(null);
  const onP = useCallback((p: number) => {
    const el = outer.current; if (!el) return;
    const t = Math.min(1, Math.max(0, (p - 0.2) / 0.6));
    el.style.setProperty("--tide", String(t));
  }, []);
  useScrollProgress(outer, onP);
  return (
    <section ref={outer} aria-label="Keralam, then Japan" className="tide relative h-[220svh]">
      <div className="dark-surface sticky top-0 h-[100svh] overflow-hidden text-ivory">
        <div aria-hidden className="absolute inset-0 bg-kerala" />
        <div aria-hidden className="tide-japan absolute inset-0 bg-japan" />
        <div aria-hidden className="grain" />
        <div className="wrap relative grid h-full content-center">
          <div className="tide-word tide-a"><p className="font-serif text-6xl sm:text-8xl">Keralam</p><p className="mt-4 max-w-md text-lg text-ivory/80">Rain on warm earth, a root that keeps water cool.</p></div>
          <div className="tide-word tide-b"><p className="font-serif text-6xl sm:text-8xl">Japan</p><p className="mt-4 max-w-md text-lg text-ivory/80">Mist over tea gardens, the first light of a cold morning.</p></div>
        </div>
      </div>
    </section>
  );
}
