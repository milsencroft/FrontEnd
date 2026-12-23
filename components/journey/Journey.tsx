"use client";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { DryDown } from "@/components/DryDown";
import { imagesOf } from "@/lib/media";
import { rupees } from "@/lib/money";
import { notePyramid } from "@/lib/skuTheme";
import { notesList, useShop, type ShopRow } from "@/lib/useShop";
import { useLaunch } from "@/lib/useLaunch";
import { useScrollProgress } from "@/lib/useScrollProgress";
import { HERO, JAPAN } from "@/lib/hero";
import { HeroPicture } from "@/components/home/flagship/HeroPicture";
import { Places, PlaceBottle } from "@/components/home/flagship/Places";

const PLACES = [
  { region: "Keralam", name: "Pulari", line: "Inspired by the first monsoon rain of Keralam.", cls: "region-keralam sku-pulari", tone: "sage" as const },
  { region: "Japan", name: "Reimei", line: "Inspired by the dawn mist over Kyoto tea gardens.", cls: "region-japan sku-reimei", tone: "bronze" as const },
];

/**
 * The page travels. One pinned stage: as you scroll, the photograph, colour, bottle and words cross-fade from Keralam to Japan,
 * and a route rail shows where you are. Scroll progress is written to a CSS variable (no re-render per frame).
 * With reduced motion the plain stacked places section is shown instead. Catalogue data (notes, prices, photos) is never written here.
 */
export function Journey() {
  const box = useRef<HTMLDivElement>(null);
  const [calm, setCalm] = useState(false);
  const [ch, setCh] = useState(0);
  const { rows } = useShop();
  const { state, items } = useLaunch();
  useEffect(() => { setCalm(window.matchMedia("(prefers-reduced-motion: reduce)").matches); }, []);
  const onP = useCallback((p: number) => { box.current?.style.setProperty("--p", p.toFixed(4)); setCh(p > 0.5 ? 1 : 0); }, []);
  useScrollProgress(box, onP);
  if (calm) return <Places />;
  const open = state?.status === "preorder_active";

  return (
    <section aria-labelledby="two-places">
      <div className="wrap pb-10 pt-24 sm:pt-32"><h2 id="two-places" className="max-w-xl text-3xl sm:text-5xl">Two places. Two expressions.</h2></div>
      <div ref={box} className="jr rv-off dark-surface text-ivory">
        <div className="jr-stick">
          <HeroPicture hero={HERO!} lazy className="jr-bg" />
          <HeroPicture hero={JAPAN} file="japan" lazy className="jr-bg jr-bg-jp" />
          <div aria-hidden className="absolute inset-0 -z-[1] bg-black/45" />
          <div aria-hidden className="grain" />
          <div aria-hidden className="jr-rail">
            <span className="jr-st">Keralam</span><i className="jr-line"><b className="jr-dot" /></i><span className="jr-st">Japan</span>
          </div>
          {PLACES.map((p, i) => {
            const row: ShopRow | undefined = (rows ?? []).find((r) => r.region_name.toLowerCase() === p.region.toLowerCase());
            const launch = items.find((x) => x.region_name.toLowerCase() === p.region.toLowerCase());
            const pic = imagesOf(open ? launch?.images : row?.images)[0];
            const layers = row ? notePyramid(notesList(row.notes)) : null;
            const price = open && launch ? `${rupees(launch.launch_price_paise)} launch price` : row ? rupees(row.price_paise) : null;
            return (
              <article key={p.name} aria-hidden={ch !== i} inert={ch !== i} className={`jr-ch jr-ch-${i + 1} ${p.cls}`}>
                <div className="wrap grid w-full items-end gap-6 pb-14 lg:grid-cols-12 lg:items-center lg:gap-10 lg:pb-0">
                  <div className={`jr-copy lg:col-span-5 ${i ? "lg:order-2 lg:col-start-8" : ""}`}>
                    <p className="font-serif text-xl text-ivory/75">{p.region}</p>
                    <h3 className="mt-2 text-5xl sm:text-6xl">{row?.product_name ?? launch?.product_name ?? `${p.name} Fresh`}</h3>
                    <p className="mt-4 max-w-sm text-ivory/85">{p.line}</p>
                    {price && <p className="mt-4 text-sm text-ivory/80">{row?.size_ml ?? launch?.size_ml ?? 50} ml · {price}</p>}
                    {layers && <div className="mt-6 hidden max-w-sm lg:block"><DryDown layers={layers} /></div>}
                    <Link href={row ? `/shop/${row.product_code}` : open ? "/launch" : "/shop"} className="mt-6 inline-flex min-h-[48px] items-center border-b border-ivory/70 pb-1 text-xs font-medium uppercase tracking-[0.22em] hover:border-ivory">Discover {p.name}</Link>
                  </div>
                  <div className={`jr-plate order-first lg:order-none lg:col-span-5 ${i ? "lg:order-1 lg:col-start-2" : "lg:col-start-8"}`}>
                    <div className={`plate ${i ? "plate-l" : ""} mx-auto w-[min(56vw,31svh)] lg:w-full lg:max-w-sm`}><PlaceBottle pic={pic} tone={p.tone} name={p.name} /></div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
