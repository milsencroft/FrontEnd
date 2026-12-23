import Link from "next/link";
import { TierList } from "@/components/TierList";

/** Six circles as paper cards, the same cards as the Society page. Names and benefits come from the Society settings, with the approved text as fallback. */
export function Circles() {
  return (
    <section aria-labelledby="society" className="dark-surface bg-charcoal text-ivory">
      <div className="wrap py-20 sm:py-28">
        <div className="grid gap-6 lg:grid-cols-12">
          <h2 id="society" className="text-3xl sm:text-5xl lg:col-span-6">Kept for the Society.</h2>
          <p className="max-w-md text-ivory/80 lg:col-span-5 lg:col-start-8">Those who collect with us join the Milsen &amp; Croft Society, with six tiers and numbered memberships. Each launch opens a limited number of places. A confirmed pre-order qualifies a new customer for one membership.</p>
        </div>
        <TierList level="h3" />
        <Link href="/society" className="mt-8 inline-flex min-h-[48px] items-center border-b border-ivory/70 pb-1 text-xs font-medium uppercase tracking-[0.22em] hover:border-ivory">About the Society</Link>
      </div>
    </section>
  );
}
