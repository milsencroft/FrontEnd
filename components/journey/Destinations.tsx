"use client";
import { HeroPicture } from "@/components/home/flagship/HeroPicture";
import { HERO, JAPAN } from "@/lib/hero";

const DEST = [
  { region: "Keralam", line: "Inspired by the first monsoon rain of Keralam.", hero: HERO, file: "hero", cls: "region-keralam" },
  { region: "Japan", line: "Inspired by the dawn mist over Kyoto tea gardens.", hero: JAPAN, file: "japan", cls: "region-japan" },
];

/** Two places to arrive at. Choosing one filters the collection below; choosing it again shows everything. */
export function Destinations({ active, onPick }: { active: string; onPick: (region: string) => void }) {
  return (
    <div role="group" aria-label="Choose a place" className="dark-surface grid min-h-[56svh] text-ivory md:grid-cols-2">
      {DEST.map((d) => {
        const on = active === d.region, dim = active && !on;
        return (
          <button key={d.region} type="button" aria-pressed={on} onClick={() => onPick(on ? "" : d.region)}
            className={`dest group relative isolate flex min-h-[34svh] items-end overflow-hidden p-6 text-left sm:p-10 ${dim ? "dest-dim" : ""}`}>
            {d.hero && <HeroPicture hero={d.hero} file={d.file} lazy className="dest-img" />}
            <span aria-hidden className="absolute inset-0 -z-[1] bg-gradient-to-t from-black/75 via-black/20 to-black/10" />
            <span className="relative block">
              <span className="block font-serif text-lg text-ivory/80">{on ? "Showing" : "Arrive in"}</span>
              <span className="mt-1 block font-serif text-5xl sm:text-7xl">{d.region}</span>
              <span className="mt-3 block max-w-xs text-sm text-ivory/85">{d.line}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
