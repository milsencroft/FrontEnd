"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { db } from "@/lib/api";
import type { PageRow } from "@/components/PageBody";

/** Real journal entries only. With none published it says so plainly and invents nothing. */
export function Stories() {
  const [list, setList] = useState<PageRow[] | null>(null);
  useEffect(() => { db.rpc("public_pages", { p_kind: "journal" }).then(({ data }) => setList((data as PageRow[]) ?? [])); }, []);
  const some = (list ?? []).slice(0, 3);
  return (
    <section aria-labelledby="stories" className="wrap py-20 sm:py-28">
      <div className="flex flex-wrap items-end justify-between gap-6"><h2 id="stories" className="text-3xl sm:text-5xl">Stories from places.</h2><Link href="/journal" className="inline-flex min-h-[48px] items-center border-b border-charcoal/60 pb-1 text-xs font-medium uppercase tracking-[0.22em] hover:border-charcoal">The Journal</Link></div>
      {list && some.length === 0 && <p className="mt-8 max-w-md text-charcoal/80">There are no entries yet. Stories from each region will be published here.</p>}
      <ul className="mt-10 grid gap-px border-y border-stone/60 bg-stone/40 sm:grid-cols-3">
        {some.map((e) => (
          <li key={e.slug} className="bg-ivory"><Link href={`/journal/${e.slug}`} className="block min-h-[44px] p-6 transition-colors hover:bg-bone"><h3 className="text-2xl">{e.title}</h3>{e.summary && <p className="mt-3 text-sm text-charcoal/75">{e.summary}</p>}</Link></li>
        ))}
      </ul>
    </section>
  );
}
