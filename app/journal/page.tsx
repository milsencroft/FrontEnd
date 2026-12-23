"use client";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { useEffect, useState } from "react";
import { db } from "@/lib/api";
import type { PageRow } from "@/components/PageBody";

const when = (d: string) => new Date(d).toLocaleDateString("en-IN", { dateStyle: "long" });

export default function Journal() {
  const [list, setList] = useState<PageRow[] | null>(null);
  useEffect(() => { db.rpc("public_pages", { p_kind: "journal" }).then(({ data }) => setList((data as PageRow[]) ?? [])); }, []);
  return (
    <>
    <PageHero title="Journal" tone="kerala" />
    <section className="wrap py-16 sm:py-24">
      {list && list.length === 0 && <p className="text-lg text-charcoal/80">There are no entries yet. Stories from each region will be published here.</p>}
      {list && list.length > 0 && (
        <>
          <Link href={`/journal/${list[0].slug}`} data-tilt className="paper dark-surface group relative block bg-ivory p-8 text-charcoal sm:p-14">
            <div aria-hidden className="grain" />
            {list[0].published_at && <time dateTime={list[0].published_at} className="text-sm text-charcoal/60">{when(list[0].published_at)}</time>}
            <h2 className="mt-4 max-w-3xl text-4xl sm:text-6xl">{list[0].title}</h2>
            {list[0].summary && <p className="mt-5 max-w-2xl font-serif text-xl text-charcoal/80">{list[0].summary}</p>}
            <span className="mt-8 inline-block border-b border-bronze pb-1 text-sm tracking-[.18em] text-brass">READ THE ENTRY</span>
          </Link>
          <ul className="mt-14 border-t border-stone/60">{list.slice(1).map((e) => (
            <li key={e.slug} className="border-b border-stone/60">
              <Link href={`/journal/${e.slug}`} className="grid min-h-[44px] gap-2 py-8 sm:grid-cols-[11rem_1fr] sm:gap-10">
                {e.published_at ? <time dateTime={e.published_at} className="text-sm text-charcoal/60 sm:pt-2">{when(e.published_at)}</time> : <span />}
                <span><h2 className="text-3xl transition-colors hover:text-sage">{e.title}</h2>{e.summary && <p className="mt-2 max-w-2xl text-charcoal/80">{e.summary}</p>}</span>
              </Link>
            </li>
          ))}</ul>
        </>
      )}
    </section>
    </>
  );
}
