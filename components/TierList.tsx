"use client";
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
const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];

export function TierList({ level = "h2" }: { level?: "h2" | "h3" }) {
  const Heading = level;
  const [tiers, setTiers] = useState<[string, string][]>(FALLBACK);
  useEffect(() => {
    db.rpc("public_society_tiers").then(({ data }) => {
      if (data && data.length) setTiers(data.map((t: { name: string; benefits: string }, i: number) => [t.name, t.benefits || FALLBACK[i]?.[1] || ""]));
    });
  }, []);
  return (
    <ol className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {tiers.map(([name, benefit], i) => (
        <li key={name} className="tier-card paper dark-surface relative flex min-h-[15rem] flex-col bg-ivory p-7 text-charcoal">
          <div aria-hidden className="grain" />
          <span aria-hidden className="font-serif text-5xl leading-none text-brass">{ROMAN[i] ?? i + 1}</span>
          <span className="sr-only">Tier {i + 1}</span>
          <span aria-hidden className="mt-5 block h-px w-10 bg-bronze" />
          <Heading className="mt-5 text-2xl sm:text-3xl">{name}</Heading>
          <p className="mt-3 text-charcoal/80">{benefit}</p>
        </li>
      ))}
    </ol>
  );
}
