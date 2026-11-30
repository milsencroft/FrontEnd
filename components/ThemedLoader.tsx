"use client";
import { skuInfo, themeOf } from "@/lib/skuTheme";

/** Loading screen in the colours of the fragrance (or region) being opened. Falls back to the plain brand loader look. */
export function ThemedLoader({ code, region }: { code?: string; region?: string }) {
  const info = code ? skuInfo(code) : null;
  const theme = themeOf({ product_code: code, region });
  return (
    <div role="status" aria-live="polite" className={`tl ${theme}`}>
      {info ? <><p className="tl-place">{info.place}</p><p className="tl-name">{info.name}</p></> : region ? <p className="tl-name">{region}</p> : null}
      <span aria-hidden className="tl-line" />
      <span className="sr-only">Loading</span>
    </div>
  );
}
