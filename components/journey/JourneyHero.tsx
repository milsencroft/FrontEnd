import Link from "next/link";
import { Split } from "@/components/Split";
import { HERO } from "@/lib/hero";
import { HeroPicture } from "@/components/home/flagship/HeroPicture";
import { PlaceClocks } from "./PlaceClocks";

/** First screen: the photograph, the headline set large from the bottom left, and the two places' local times. */
export function JourneyHero() {
  return (
    <section aria-label="Milsen & Croft" className="dark-surface relative isolate -mt-[66px] flex min-h-[100svh] flex-col justify-end overflow-hidden text-ivory sm:-mt-[74px]">
      {HERO && <HeroPicture hero={HERO} className="place-drift" />}
      <div aria-hidden className="grain" />
      <div aria-hidden className="hero-scrim absolute inset-0 -z-[1]" />
      <div className="wrap-wide absolute inset-x-0 top-0 flex justify-end pt-24 sm:pt-28"><PlaceClocks className="hero-in hero-in-3" /></div>
      <div className="wrap-wide relative pb-24 sm:pb-28">
        <Split as="h1" delay={200} breakAfter={3} className="max-w-[16ch] text-[clamp(2.7rem,11vw,3.6rem)] leading-[1] sm:max-w-none sm:text-[clamp(3.4rem,8.4vw,10rem)]" text="A sense of place. A lasting impression." />
        <div className="hero-in hero-in-2 mt-8 flex flex-wrap items-center gap-x-12 gap-y-6 sm:mt-10">
          <p className="max-w-sm text-base text-ivory/90 sm:text-lg">An independent fragrance house in Keralam, India. Each fragrance begins with a place and is made in a limited run.</p>
          <Link href="#begins" className="inline-flex min-h-[48px] items-center border border-ivory/70 px-7 text-xs font-medium uppercase tracking-[0.22em] transition-colors hover:bg-ivory hover:text-charcoal">Discover the house</Link>
        </div>
      </div>
      <a href="#begins" aria-label="Scroll to the house" className="hero-scroll absolute bottom-4 right-5 inline-flex min-h-[44px] min-w-[44px] items-center justify-center sm:right-8"><i aria-hidden className="hero-scroll-line" /></a>
    </section>
  );
}
