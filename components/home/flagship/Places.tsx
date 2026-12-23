"use client";
import Link from "next/link";
import { useState } from "react";
import type { ProductImage } from "@/lib/media";
import { DryDown } from "@/components/DryDown";
import { Flacon } from "@/components/Flacon";
import { Photo } from "@/components/ProductImage";
import { imagesOf } from "@/lib/media";
import { rupees } from "@/lib/money";
import { notePyramid } from "@/lib/skuTheme";
import { notesList, useShop, type ShopRow } from "@/lib/useShop";
import { useLaunch } from "@/lib/useLaunch";
import { HeroPicture } from "@/components/home/flagship/HeroPicture";
import { HERO, JAPAN } from "@/lib/hero";

const PLACES = [
  { region: "Keralam", name: "Pulari", line: "Inspired by the first monsoon rain of Keralam.", cls: "region-keralam sku-pulari", bg: "bg-kerala", tone: "sage" as const },
  { region: "Japan", name: "Reimei", line: "Inspired by the dawn mist over Kyoto tea gardens.", cls: "region-japan sku-reimei", bg: "bg-japan", tone: "bronze" as const },
];

/** Two places, each in its own colour. Everything shown (notes, prices, photos) comes from the catalogue; nothing is written in here. */
export function Places() {
  const { rows } = useShop();
  const { state, items } = useLaunch();
  const open = state?.status === "preorder_active";
  return (
    <section aria-labelledby="two-places">
      <div className="wrap pb-10 pt-24 sm:pt-32"><h2 id="two-places" className="max-w-xl text-3xl sm:text-5xl">Two places. Two expressions.</h2></div>
      {PLACES.map((p, i) => {
        const row: ShopRow | undefined = (rows ?? []).find((r) => r.region_name.toLowerCase() === p.region.toLowerCase());
        const launch = items.find((x) => x.region_name.toLowerCase() === p.region.toLowerCase());
        const pic = imagesOf(open ? launch?.images : row?.images)[0];
        const layers = row ? notePyramid(notesList(row.notes)) : null;
        const price = open && launch ? `${rupees(launch.launch_price_paise)} launch price` : row ? rupees(row.price_paise) : null;
        return (
          <article key={p.name} className={`dark-surface ${p.cls} ${p.bg} seam-t seam-b relative isolate overflow-hidden text-ivory lg:flex lg:min-h-[86svh] lg:items-center`}>
            <HeroPicture hero={i ? JAPAN : HERO!} file={i ? "japan" : "hero"} lazy className="place-drift" />
            <div aria-hidden className="absolute inset-0 -z-[1] bg-black/70" />
            <div className="wrap grid w-full gap-10 py-20 sm:py-28 lg:grid-cols-12 lg:items-center">
              <div className={`lg:col-span-5 ${i % 2 ? "lg:order-2 lg:col-start-8" : ""}`}>
                <p className="font-serif text-xl text-ivory/75">{p.region}</p>
                <h3 className="mt-2 text-5xl sm:text-6xl">{row?.product_name ?? launch?.product_name ?? `${p.name} Fresh`}</h3>
                <p className="mt-5 max-w-sm text-ivory/85">{p.line}</p>
                {price && <p className="mt-5 text-sm text-ivory/80">{row?.size_ml ?? launch?.size_ml ?? 50} ml · {price}</p>}
                {layers && <div className="mt-8 max-w-sm"><DryDown layers={layers} /></div>}
                <Link href={row ? `/shop/${row.product_code}` : open ? "/launch" : "/shop"} className="mt-8 inline-flex min-h-[48px] items-center border-b border-ivory/70 pb-1 text-xs font-medium uppercase tracking-[0.22em] hover:border-ivory">Discover {p.name}</Link>
              </div>
              <div className={`order-first lg:order-none lg:col-span-6 ${i % 2 ? "lg:order-1" : "lg:col-start-7"}`}>
                <div className={`plate ${i % 2 ? "plate-l" : ""} mx-auto max-w-md`}><PlaceBottle pic={pic} tone={p.tone} name={p.name} /></div>
              </div>
            </div>
          </article>
        );
      })}
    </section>
  );
}

/** The real catalogue photograph when there is one and it loads; otherwise the photographic bottle render. */
export function PlaceBottle({ pic, tone, name }: { pic?: ProductImage; tone: "sage" | "bronze"; name: string }) {
  const [failed, setFailed] = useState(false);
  if (pic && !failed) return <div className="mx-auto aspect-[4/5] w-full max-w-md overflow-hidden bg-ivory/10"><Photo image={pic} onFail={() => setFailed(true)} /></div>;
  return <Flacon tone={tone} label={name} className="max-w-md ring-1 ring-ivory/15" />;
}
