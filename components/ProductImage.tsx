"use client";
import { useState } from "react";
import { mediaUrl, type ProductImage } from "@/lib/media";

/* eslint-disable @next/next/no-img-element */
/**
 * Library image with its alt text. The parent frame fixes the aspect ratio, so nothing shifts while it loads.
 * The picture is always visible and simply fills in as it downloads (no hidden-until-loaded gate that could leave it blank).
 * If a download fails it is retried once. Pass `priority` for the main image above the fold.
 */
export function Photo({ image, className = "", priority = false, onFail }: { image: ProductImage; className?: string; priority?: boolean; onFail?: () => void }) {
  const [tries, setTries] = useState(0);
  const src = mediaUrl(image.path) + (tries ? `?r=${tries}` : "");
  return <img key={src} src={src} alt={image.alt} width={800} height={1000} loading={priority ? "eager" : "lazy"} decoding="async" onError={() => { if (tries < 1) setTimeout(() => setTries((n) => n + 1), 800); else onFail?.(); }} {...(priority ? { fetchPriority: "high" as const } : {})} className={`h-full w-full object-cover ${className}`} />;
}
