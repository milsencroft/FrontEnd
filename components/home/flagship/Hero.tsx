import Link from "next/link";
import { Split } from "@/components/Split";
import { HERO } from "@/lib/hero";
import { HeroPicture } from "@/components/home/flagship/HeroPicture";

/**
 * The first screen. A full-bleed photograph (lib/hero.ts) with the words set inside it. Until a licensed photograph is
 * added, nothing stands in for it: the screen is plain Noir over the site film, never a drawn imitation of a picture.
 */
export function Hero() {
  return (
    <section aria-label="Milsen & Croft"
      className="dark-surface relative isolate -mt-[66px] flex min-h-[100svh] flex-col justify-center overflow-hidden text-ivory sm:-mt-[74px]">
      {HERO && <HeroPicture hero={HERO} className="place-drift" />}
      <div aria-hidden className="grain" />
      <div aria-hidden className="hero-scrim absolute inset-0 -z-[1]" />

      <div className="wrap-wide relative pb-32 pt-28 sm:pb-36 lg:pt-32">
        <div className="max-w-3xl 2xl:max-w-5xl">
          <Split as="h1" delay={200} breakAfter={3} className="text-[clamp(2.4rem,9.6vw,3.4rem)] leading-[1.04] sm:text-[clamp(3rem,5.6vw,7rem)]" text="A sense of place. A lasting impression." />
          <p className="hero-in hero-in-2 mt-6 max-w-md text-base text-ivory/90 sm:mt-8 sm:text-lg">An independent fragrance house in Keralam, India. Each fragrance begins with a place and is made in a limited run.</p>
          <Link href="#begins" className="hero-in hero-in-3 mt-8 inline-flex min-h-[48px] items-center border border-ivory/70 px-7 text-xs font-medium uppercase tracking-[0.22em] transition-colors hover:bg-ivory hover:text-charcoal sm:mt-10">Discover the house</Link>
        </div>
      </div>

      <div className="wrap-wide absolute inset-x-0 bottom-0 pb-5 sm:pb-8">
        <div className="hero-in hero-in-3 flex items-end justify-between border-t border-bronze/45 pt-4">
          {/* Plain spans, not a list: list items are revealed on scroll site-wide and would hide here at the screen edge. */}
          <p className="flex flex-wrap gap-x-7 gap-y-1 font-serif text-base text-ivory/90 sm:text-lg"><span>Pulari, Keralam</span><span>Reimei, Japan</span></p>
          <a href="#begins" aria-label="Scroll to the house" className="hero-scroll inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-3 text-[0.65rem] font-medium uppercase tracking-[0.3em] text-ivory/80 hover:text-ivory">
            <span className="hidden sm:inline">Scroll</span><i aria-hidden className="hero-scroll-line" />
          </a>
        </div>
      </div>
    </section>
  );
}
