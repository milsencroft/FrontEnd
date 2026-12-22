import { HeroPicture } from "@/components/home/flagship/HeroPicture";
import { HERO, JAPAN } from "@/lib/hero";

export type Tone = "sage" | "bronze" | "stone";

/**
 * Stand-in shown only where a product has no catalogue photograph yet. It is a real photograph of the product's place
 * (never a drawn bottle). Real bottle photographs uploaded to the catalogue take priority everywhere this is used.
 */
export function Flacon({ tone, label, className = "" }: { tone: Tone; label: string; interactive?: boolean; className?: string }) {
  const hero = tone === "bronze" ? JAPAN : HERO;
  return (
    <div className={`${className} relative isolate mx-auto aspect-[4/5] w-full max-w-[340px] overflow-hidden bg-charcoal`} role="img" aria-label={label}>
      {hero && <HeroPicture hero={hero} file={tone === "bronze" ? "japan" : "hero"} lazy />}
      <div aria-hidden className="absolute inset-0 -z-[1] bg-black/35" />
    </div>
  );
}
