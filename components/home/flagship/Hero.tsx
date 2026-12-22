"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Split } from "@/components/Split";
import { loadSlots } from "@/components/MediaSlot";

type Film = "loading" | "film" | "none";

/** Whether staff have placed a film or image in the home.hero slot. The picture itself is the fixed layer behind the page (ScrollVideo). */
function useFilm(): Film {
  const [f, setF] = useState<Film>("loading");
  useEffect(() => {
    let live = true;
    void loadSlots().then((all) => { const s = all["home.hero"]; if (live) setF(s && s.path && s.kind !== "embed" ? "film" : "none"); });
    return () => { live = false; };
  }, []);
  return f;
}

/**
 * The first screen. The picture is the hero: the Keralam film or photograph in the home.hero media slot fills the whole screen,
 * and the words sit inside it. While that slot is empty, a quiet monsoon-green field stands in (marked data-placeholder) so the
 * screen is never bare. It is not photography and is replaced the moment a real image is uploaded.
 */
export function Hero() {
  const film = useFilm();
  return (
    <section aria-label="Milsen & Croft" data-film={film}
      className="dark-surface relative isolate -mt-[66px] flex min-h-[92svh] flex-col sm:min-h-[100svh] justify-center overflow-hidden text-ivory sm:-mt-[74px]">
      {film === "none" && (
        <div aria-hidden data-placeholder="hero-scene" className="hero-scene absolute inset-0 -z-[2]">
          <i className="hero-mist hero-mist-a" /><i className="hero-mist hero-mist-b" />
        </div>
      )}
      <div aria-hidden className="grain" />
      <div aria-hidden className="hero-scrim absolute inset-0 -z-[1]" />

      <div className="wrap relative pb-32 pt-28 sm:pb-36 lg:pt-32">
        <div className="max-w-3xl">
          <Split as="h1" delay={200} breakAfter={3} className="text-[clamp(2.4rem,9.6vw,3.4rem)] leading-[1.04] sm:text-[clamp(3rem,6.2vw,5.6rem)]" text="A sense of place. A lasting impression." />
          <p className="hero-in hero-in-2 mt-6 max-w-md text-base text-ivory/90 sm:mt-8 sm:text-lg">An independent fragrance house in Keralam, India. Each fragrance begins with a place and is made in a limited run.</p>
          <Link href="#begins" className="hero-in hero-in-3 mt-8 inline-flex min-h-[48px] items-center border border-ivory/70 px-7 text-xs font-medium uppercase tracking-[0.22em] transition-colors hover:bg-ivory hover:text-charcoal sm:mt-10">Discover the house</Link>
        </div>
      </div>

      <div className="wrap absolute inset-x-0 bottom-0 pb-5 sm:pb-8">
        <div className="hero-in hero-in-3 flex items-end justify-between border-t border-bronze/45 pt-4">
          {/* Plain spans, not a list: list items are revealed on scroll site-wide and would hide here at the screen edge. */}
          <p className="flex flex-wrap gap-x-7 gap-y-1 font-serif text-base text-ivory/90 sm:text-lg"><span>Pulari, Keralam</span><span>Reimei, Japan</span></p>
          <a href="#begins" aria-label="Scroll to the house" className="hero-scroll inline-flex min-h-[44px] items-center gap-3 text-[0.65rem] font-medium uppercase tracking-[0.3em] text-ivory/80 hover:text-ivory">
            <span className="hidden sm:inline">Scroll</span><i aria-hidden className="hero-scroll-line" />
          </a>
        </div>
      </div>
    </section>
  );
}
