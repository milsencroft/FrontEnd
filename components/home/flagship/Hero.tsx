import Link from "next/link";
import { Split } from "@/components/Split";

/** The first screen: a place, then the line. The film behind the whole site plays here; the text sits low so the picture stays clear. */
export function Hero() {
  return (
    <section aria-label="Milsen & Croft" className="dark-surface relative isolate flex min-h-[100svh] items-end text-ivory">
      <div aria-hidden className="absolute inset-0 -z-[1] bg-gradient-to-t from-charcoal/85 via-charcoal/25 to-charcoal/35" />
      <div className="wrap grid w-full gap-10 pb-14 pt-32 sm:pb-20 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <Split as="h1" delay={200} className="max-w-3xl text-[clamp(2.4rem,6.4vw,5.6rem)] leading-[1.03]" text="A sense of place. A lasting impression." />
          <p className="hero-in hero-in-2 mt-6 max-w-md text-base text-ivory/85 sm:text-lg">An independent fragrance house in Keralam, India. Each fragrance begins with a place and is made in a limited run.</p>
          <Link href="#begins" className="hero-in hero-in-3 mt-9 inline-flex min-h-[48px] items-center border-b border-ivory/70 pb-1 text-xs font-medium uppercase tracking-[0.22em] hover:border-ivory">Discover</Link>
        </div>
        <ul aria-label="The first two places" className="hero-in hero-in-3 flex gap-8 font-serif text-lg text-ivory/85 lg:flex-col lg:items-end lg:gap-2">
          <li>Pulari, Keralam</li><li>Reimei, Japan</li>
        </ul>
      </div>
    </section>
  );
}
