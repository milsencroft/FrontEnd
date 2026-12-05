"use client";
import { useEffect, useRef, useState } from "react";

type Layer = { label: string; items: string[] };
const WHEN = ["First minutes", "After an hour", "By evening"];
const STEP_MS = 2200;

/**
 * How a fragrance unfolds on skin: top notes first, the heart an hour later, the base by evening.
 * Press Spray: a mist leaves the bottle in the fragrance's own colours and the three layers come up in order.
 * The notes are always in the page for readers and search; the spray only decides which are lit.
 */
export function DryDown({ layers }: { layers: Layer[] }) {
  const [step, setStep] = useState(-1); // -1 resting, 0..2 lit up to that layer
  const [burst, setBurst] = useState(0);
  const timers = useRef<number[]>([]);
  const still = useRef(false);
  useEffect(() => { still.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches; if (still.current) setStep(2); return () => timers.current.forEach(clearTimeout); }, []);
  const spray = () => {
    if (still.current) return;
    timers.current.forEach(clearTimeout); timers.current = [];
    setStep(-1); setBurst((b) => b + 1);
    layers.forEach((_, i) => timers.current.push(window.setTimeout(() => setStep(i), 350 + i * STEP_MS)));
  };
  const lit = (i: number) => step >= i;
  return (
    <div className="dd mt-6">
      <div className="flex items-center gap-4">
        <button type="button" className="btn" onClick={spray} aria-label={step < 0 ? "Spray to see how it unfolds" : "Spray again"}>
          {step < 0 ? "Spray" : "Spray again"}
        </button>
        <p className="text-sm text-charcoal/70">{step < 0 ? "See how it unfolds on skin" : step < layers.length - 1 ? "Unfolding…" : "Fully dried down"}</p>
        <span key={burst} aria-hidden className="dd-mist">{burst > 0 && Array.from({ length: 26 }, (_, i) => <i key={i} style={{ ["--a" as string]: `${(i / 26) * 70 - 35}deg`, ["--d" as string]: `${60 + ((i * 37) % 90)}px`, ["--t" as string]: `${900 + ((i * 53) % 900)}ms` }} />)}</span>
      </div>
      <ol className="dd-track mt-6">
        {layers.map((r, i) => (
          <li key={r.label} data-lit={lit(i)} className="dd-layer grid gap-1 sm:grid-cols-[7rem_1fr] sm:gap-4">
            <div><p className="sku-label text-sm">{r.label}</p><p className="text-xs text-charcoal/60">{WHEN[i]}</p></div>
            <p>{r.items.join(" · ")}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
