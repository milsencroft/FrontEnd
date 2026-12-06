"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { useShop } from "@/lib/useShop";
import { themeOf } from "@/lib/skuTheme";
import { rupees } from "@/lib/money";
import { haptic } from "@/lib/feel";
import { Loader } from "@/components/Loader";

type Pick = { label: string; hint: string; region?: string; family?: string };
const STEPS: { q: string; opts: Pick[] }[] = [
  { q: "Where does your mind go?", opts: [
    { label: "A forest after the first rain", hint: "Wet earth, green leaves", region: "Keralam" },
    { label: "Tea gardens in the morning mist", hint: "Cool air, fresh green", region: "Japan" },
    { label: "A temple at twilight", hint: "Warm, a little smoky", family: "Spicy" },
    { label: "A garden after dark", hint: "White flowers, quiet", family: "Floral" },
  ] },
  { q: "When will you wear it?", opts: [
    { label: "Morning", hint: "Light, bright, awake", family: "Fresh" },
    { label: "Evening", hint: "Deeper, closer to the skin", family: "Spicy" },
    { label: "Whenever I like", hint: "No rule" },
  ] },
  { q: "How should it feel?", opts: [
    { label: "Cool and clean", hint: "Like rain or mist", family: "Fresh" },
    { label: "Warm and deep", hint: "Like spice and wood", family: "Spicy" },
    { label: "Soft and floral", hint: "Like petals", family: "Floral" },
  ] },
];

export function FindClient() {
  const { rows } = useShop();
  const [answers, setAnswers] = useState<Pick[]>([]);
  const step = answers.length;
  const stage = answers.find((a) => a.region)?.region;
  const theme = stage ? themeOf({ region: stage }) : "";

  const ranked = useMemo(() => {
    if (!rows || step < STEPS.length) return [];
    const byCode = new Map<string, (typeof rows)[number]>();
    for (const r of rows) if (!byCode.has(r.product_code)) byCode.set(r.product_code, r);
    return [...byCode.values()].map((r) => {
      let s = 0;
      for (const a of answers) { if (a.region && a.region === r.region_name) s += 3; if (a.family && a.family === r.family) s += 2; }
      return { r, s };
    }).sort((a, b) => b.s - a.s);
  }, [rows, answers, step]);

  const pick = (o: Pick) => { haptic(10); setAnswers((a) => [...a, o]); };
  const best = ranked[0]?.r; const rest = ranked.slice(1, 3).map((x) => x.r);
  const resultTheme = best ? themeOf({ product_code: best.product_code, region: best.region_name }) : theme;

  return (
    <section className={`find-stage dark-surface min-h-[calc(100svh-4rem)] ${step >= STEPS.length ? resultTheme : theme}`}>
      <div className="wrap py-14 sm:py-20">
        <div className="flex items-center gap-2" aria-hidden>{STEPS.map((_, i) => <span key={i} className={`h-1 flex-1 rounded-full transition-colors duration-500 ${i < step ? "bg-ivory" : "bg-ivory/20"}`} />)}</div>
        {step < STEPS.length ? (
          <div key={step} className="mt-10 max-w-2xl">
            <h1 className="text-4xl sm:text-5xl" style={{ animation: "fade-up .6s both" }}>{STEPS[step].q}</h1>
            <div className="mt-8 grid gap-3">
              {STEPS[step].opts.map((o, i) => (
                <button key={o.label} type="button" className="find-opt" style={{ animationDelay: `${120 + i * 90}ms` }} onClick={() => pick(o)}>
                  <span className="block font-serif text-2xl">{o.label}</span><span className="block text-sm text-ivory/70">{o.hint}</span>
                </button>
              ))}
            </div>
            {step > 0 && <button type="button" className="mt-6 min-h-[44px] text-sm underline underline-offset-4" onClick={() => setAnswers((a) => a.slice(0, -1))}>Back</button>}
          </div>
        ) : rows === null ? <div className="mt-16 grid place-items-center"><Loader /></div> : best ? (
          <div className="mt-10 max-w-2xl" style={{ animation: "fade-up .7s both" }}>
            <p className="text-sm text-ivory/70">Your fragrance</p>
            <h1 className="mt-2 text-6xl sm:text-7xl">{best.product_name}</h1>
            <p className="mt-2 text-ivory/80">{best.region_name} · {best.family}</p>
            {best.story && <p className="mt-6 font-serif text-2xl italic leading-snug">{best.story}</p>}
            <p className="mt-6 text-ivory/80">From {rupees(Math.min(...rows.filter((x) => x.product_code === best.product_code).map((x) => x.price_paise)))}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={`/shop/${best.product_code}`} className="btn-light">Meet {best.product_name}</Link>
              <button type="button" className="inline-flex min-h-[48px] items-center rounded-full border border-ivory/50 px-9 text-xs font-medium uppercase tracking-[0.2em] hover:bg-ivory hover:text-charcoal" onClick={() => setAnswers([])}>Start again</button>
            </div>
            {rest.length > 0 && <div className="mt-12"><p className="text-sm text-ivory/70">Also worth a smell</p>
              <ul className="mt-3 grid gap-2">{rest.map((r) => <li key={r.product_code}><Link className="font-serif text-2xl underline underline-offset-4" href={`/shop/${r.product_code}`}>{r.product_name}</Link></li>)}</ul></div>}
          </div>
        ) : (
          <div className="mt-10 max-w-2xl"><h1 className="text-4xl">Our fragrances are on their way.</h1><p className="mt-4 text-ivory/80">Join the Society to be first to know.</p><Link href="/society" className="btn-light mt-8 inline-flex">The Society</Link></div>
        )}
      </div>
    </section>
  );
}
