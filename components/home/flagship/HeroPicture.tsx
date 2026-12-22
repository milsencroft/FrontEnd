"use client";
import { useState } from "react";
import type { HeroImage, HeroSet } from "@/lib/hero";

const list = (base: string, tag: string, set: HeroSet, ext: string) => set.widths.map((w) => `${base}/hero-${tag}-${w}.${ext} ${w}w`).join(", ");

/**
 * The full-bleed photograph. Separate portrait and landscape files, AVIF then WebP, explicit dimensions, loaded eagerly at high priority.
 * If a file fails to load the picture removes itself, so a broken image icon is never shown.
 */
export function HeroPicture({ hero }: { hero: HeroImage }) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  const { base, desktop: d, mobile: m } = hero;
  const MOBILE = "(max-width: 767px)";
  return (
    <picture aria-hidden className="absolute inset-0 -z-[3] block">
      <source media={MOBILE} type="image/avif" srcSet={list(base, "m", m, "avif")} sizes="100vw" />
      <source media={MOBILE} type="image/webp" srcSet={list(base, "m", m, "webp")} sizes="100vw" />
      <source type="image/avif" srcSet={list(base, "d", d, "avif")} sizes="100vw" />
      <source type="image/webp" srcSet={list(base, "d", d, "webp")} sizes="100vw" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`${base}/hero-d-${d.widths[0]}.webp`} width={d.width} height={d.height} alt="" loading="eager" decoding="async" fetchPriority="high"
        onError={() => setFailed(true)} className="h-full w-full object-cover hero-focal" style={{ ["--fx" as string]: d.focal, ["--fm" as string]: m.focal }} />
    </picture>
  );
}
