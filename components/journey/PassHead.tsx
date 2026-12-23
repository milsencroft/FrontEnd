import { PlaceClocks } from "./PlaceClocks";

/** Compact dark header for pages you pass through (cart, checkout). Sits under the fixed header. */
export function PassHead({ title }: { title: string }) {
  return (
    <header className="dark-surface relative isolate -mt-[66px] overflow-hidden pt-[66px] text-ivory sm:-mt-[74px] sm:pt-[74px]">
      <div aria-hidden className="absolute inset-0 -z-[1] tone-noir" /><div aria-hidden className="grain" />
      <div className="wrap flex flex-wrap items-end justify-between gap-6 pb-10 pt-14 sm:pb-14 sm:pt-20">
        <h1 className="hero-in text-5xl sm:text-7xl">{title}</h1>
        <PlaceClocks className="hero-in hero-in-2" />
      </div>
    </header>
  );
}
