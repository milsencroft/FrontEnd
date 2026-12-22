/* eslint-disable @next/next/no-img-element */
export type Tone = "sage" | "bronze" | "stone";

const W = [600, 900, 1200];
const set = (n: string, ext: string) => W.map((w) => `/products/${n}-${w}.${ext} ${w}w`).join(", ");

/**
 * Product image shown where the catalogue has no photograph yet: a photographic render of the bottle (see docs/PHOTO-CREDITS.md).
 * A real photograph uploaded to the catalogue always takes priority over this at every call site.
 */
export function Flacon({ tone, label, className = "" }: { tone: Tone; label: string; interactive?: boolean; className?: string }) {
  const n = tone === "bronze" ? "reimei" : "pulari";
  return (
    <div className={`${className} relative mx-auto aspect-[4/5] w-full max-w-[420px] overflow-hidden bg-charcoal`}>
      <picture>
        <source type="image/avif" srcSet={set(n, "avif")} sizes="(min-width: 1024px) 420px, 90vw" />
        <source type="image/webp" srcSet={set(n, "webp")} sizes="(min-width: 1024px) 420px, 90vw" />
        <img src={`/products/${n}-900.webp`} alt={`${label}, 50 ml bottle`} width={1200} height={1500} loading="lazy" decoding="async" className="h-full w-full object-cover" />
      </picture>
    </div>
  );
}
