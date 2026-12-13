"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { db } from "@/lib/api";

const FALLBACK: [string, string][] = [
  ["Origin Circle", "Numbered card, certificate, collector package and Society access."],
  ["Collector Circle", "Updated card and certificate, and selected early access."],
  ["Connoisseur Circle", "Discovery offers, previews and announcements."],
  ["Prestige Circle", "Priority limited releases and selected offers."],
  ["Grand Reserve", "Private previews and exclusive products or experiences."],
  ["Privé Circle", "Store-opening invitations, VIP shopping, private events and selected exclusive products."],
];

/** Six circles as collector cards. Names and benefits come from the Society settings, with the approved text as fallback. */
export function Circles() {
  const [tiers, setTiers] = useState<[string, string][]>(FALLBACK);
  useEffect(() => {
    db.rpc("public_society_tiers").then(({ data }) => {
      if (data && data.length) setTiers(data.map((t: { name: string; benefits: string }, i: number) => [t.name, t.benefits || FALLBACK[i]?.[1] || ""]));
    });
  }, []);
  return (
    <section aria-labelledby="society" className="dark-surface bg-charcoal text-ivory">
      <div className="wrap py-20 sm:py-28">
        <div className="grid gap-6 lg:grid-cols-12">
          <h2 id="society" className="text-3xl sm:text-5xl lg:col-span-6">Kept for the Society.</h2>
          <p className="max-w-md text-ivory/80 lg:col-span-5 lg:col-start-8">Collectors of the house are numbered members. A confirmed pre-order qualifies a new customer for one membership, in one of six circles.</p>
        </div>
        <ol className="mt-14 grid gap-px bg-stone/25 sm:grid-cols-2 lg:grid-cols-3">
          {tiers.map(([name, benefit], i) => (
            <li key={name} className="group relative bg-charcoal p-7 transition-colors duration-300 hover:bg-ivory/[0.04]">
              <span aria-hidden className="absolute right-6 top-4 font-serif text-7xl leading-none text-brass/25 transition-colors duration-300 group-hover:text-brass/55">{i + 1}</span>
              <h3 className="relative mt-14 text-2xl">{name}</h3>
              <p className="relative mt-3 max-w-xs text-sm text-ivory/75">{benefit}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-sm text-ivory/65">Membership numbers follow the form MS-launch-tier-number.</p>
        <Link href="/society" className="mt-8 inline-flex min-h-[48px] items-center border-b border-ivory/70 pb-1 text-xs font-medium uppercase tracking-[0.22em] hover:border-ivory">About the Society</Link>
      </div>
    </section>
  );
}
