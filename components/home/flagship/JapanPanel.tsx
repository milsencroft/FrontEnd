import { HeroPicture } from "@/components/home/flagship/HeroPicture";
import { JAPAN } from "@/lib/hero";

/** The second place, in its own colour. A photograph of Japan sits directly under the Keralam hero. */
export function JapanPanel() {
  return (
    <section aria-label="Reimei, Japan" className="dark-surface region-japan seam-b relative isolate flex min-h-[78svh] items-end overflow-hidden bg-japan text-ivory sm:min-h-[88svh]">
      <HeroPicture hero={JAPAN} file="japan" lazy className="place-drift" />
      <div aria-hidden className="grain" />
      <div aria-hidden className="hero-scrim absolute inset-0 -z-[1]" />
      <div className="wrap-wide relative pb-14 pt-32 sm:pb-20">
        <p className="font-serif text-xl text-ivory/80">Japan</p>
        <h2 className="mt-2 max-w-3xl text-4xl leading-[1.05] sm:text-6xl">Reimei, from Japan.</h2>
        <p className="mt-5 max-w-md text-ivory/90">Inspired by the dawn mist over Kyoto tea gardens.</p>
      </div>
    </section>
  );
}
