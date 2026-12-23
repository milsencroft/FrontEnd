"use client";
import { Loader } from "@/components/Loader";
import { Select } from "@/components/ui/Select";
import Link from "next/link";
import { openProduct } from "@/components/ProductTransition";
import { PageHero } from "@/components/PageHero";
import { useMemo, useState } from "react";
import { useShop, type ShopBundle, type ShopRow } from "@/lib/useShop";
import { AddToCart } from "@/components/AddToCart";
import { rupees } from "@/lib/money";
import { Flacon } from "@/components/Flacon";
import { Photo } from "@/components/ProductImage";
import { imagesOf } from "@/lib/media";
import { useOffers } from "@/lib/useOffers";
import { OfferBadge } from "@/components/OfferBadge";
import { skuTheme } from "@/lib/skuTheme";

const tone = (region: string) => (region === "Japan" ? "bronze" : "sage");

export function ShopClient({ initialRows, initialBundles }: { initialRows?: ShopRow[]; initialBundles?: ShopBundle[] }) {
  const { rows, bundles } = useShop({ rows: initialRows, bundles: initialBundles });
  const offers = useOffers();
  const [q, setQ] = useState(""); const [region, setRegion] = useState(""); const [family, setFamily] = useState("");
  const [inStock, setInStock] = useState(false); const [sort, setSort] = useState("featured");

  // One card per product (cheapest size shown); sizes are chosen on the product page.
  const products = useMemo(() => {
    const m = new Map<string, NonNullable<typeof rows>[number]>();
    for (const r of rows ?? []) { const cur = m.get(r.product_code); if (!cur || r.price_paise < cur.price_paise) m.set(r.product_code, r); }
    let list = [...m.values()].filter((p) => (!region || p.region_name === region) && (!family || p.family === family) && (!inStock || p.in_stock) && (!q || `${p.product_name} ${p.region_name} ${p.family}`.toLowerCase().includes(q.toLowerCase())));
    if (sort === "low") list.sort((a, b) => a.price_paise - b.price_paise); if (sort === "high") list.sort((a, b) => b.price_paise - a.price_paise);
    return list;
  }, [rows, q, region, family, inStock, sort]);
  const regions = [...new Set((rows ?? []).map((r) => r.region_name))], families = [...new Set((rows ?? []).map((r) => r.family))];
  const sel = "field w-auto";

  return (
    <>
    <PageHero title="Shop" tone="noir" />
    <section className="wrap py-16">
      <form role="search" aria-label="Filter products" className="mt-10 flex flex-wrap items-end gap-4" onSubmit={(e) => e.preventDefault()}>
        <div><label className="label" htmlFor="q">Search</label><input id="q" className="field w-56" value={q} onChange={(e) => setQ(e.target.value)} /></div>
        <div><label className="label" htmlFor="rg">Region</label><Select id="rg" className={sel} value={region} onChange={(e) => setRegion(e.target.value)}><option value="">All</option>{regions.map((r) => <option key={r}>{r}</option>)}</Select></div>
        <div><label className="label" htmlFor="fm">Family</label><Select id="fm" className={sel} value={family} onChange={(e) => setFamily(e.target.value)}><option value="">All</option>{families.map((r) => <option key={r}>{r}</option>)}</Select></div>
        <div><label className="label" htmlFor="so">Sort</label><Select id="so" className={sel} value={sort} onChange={(e) => setSort(e.target.value)}><option value="featured">Featured</option><option value="low">Price, low to high</option><option value="high">Price, high to low</option></Select></div>
        <label className="flex min-h-[44px] items-center gap-2 text-sm"><input type="checkbox" className="h-5 w-5" checked={inStock} onChange={(e) => setInStock(e.target.checked)} />In stock only</label>
      </form>
      {rows === null && <Loader />}
      {rows && products.length === 0 && bundles.length === 0 && <p className="mt-10 text-charcoal/70">{rows.length === 0 ? <>The first fragrances are in our launch. <Link className="underline underline-offset-4" href="/launch">See the launch</Link>.</> : "No products match these filters."}</p>}
      <div className="cq mt-12"><div className="cq-grid grid grid-cols-1 gap-8">
        {products.map((p) => (
          <article key={p.product_code} data-tilt data-cursor="View" onClick={(e) => { if (!(e.target as HTMLElement).closest("a,button,input,select,label")) openProduct(p.product_code); }} className={`surface sku-card relative cursor-pointer p-6 ${skuTheme(p.product_code)}`}>
            <Link href={`/shop/${p.product_code}`} aria-label={p.product_name}>{imagesOf(p.images)[0] ? <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-stone/20"><Photo image={imagesOf(p.images)[0]} /></div> : <Flacon tone={tone(p.region_name)} label={p.product_name.split(" ")[0]} interactive={false} />}</Link>
            <p className="sku-label mt-4 text-sm">{p.region_name}</p>
            <h2 className="mt-1 text-3xl"><Link className="inline-flex min-h-[44px] items-center" href={`/shop/${p.product_code}`}>{p.product_name}</Link></h2>
            <p className="text-sm text-charcoal/70">{p.family}</p>
            {p.story && <p className="mt-2 font-serif italic text-charcoal/85">{p.story}</p>}
            <p className="mt-3">From {offers[p.sku]?.sale_price_paise != null ? <>{rupees(offers[p.sku].sale_price_paise!)} <span className="text-sm text-charcoal/70 line-through">{rupees(p.price_paise)}</span></> : rupees(p.price_paise)}</p>
            <div className="mt-2"><OfferBadge offer={offers[p.sku]} /></div>
            <div className="mt-4 flex flex-wrap gap-3">
              <AddToCart id={p.sku} line={{ sku: p.sku }} max={p.max_qty} compact />
            </div>
          </article>
        ))}
        {bundles.map((b) => (
          <article key={b.code} data-tilt className="surface p-6">
            <p className="text-sm text-brass">Set</p>
            <h2 className="mt-1 text-3xl">{b.name}</h2>
            {b.description && <p className="mt-2 text-charcoal/80">{b.description}</p>}
            <p className="mt-3">{rupees(b.price_paise)}</p>
            <div className="mt-4"><AddToCart id={b.code} line={{ bundle: b.code }} max={b.max_qty} compact /></div>
          </article>
        ))}
      </div></div>
    </section>
    </>
  );
}
