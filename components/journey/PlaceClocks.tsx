"use client";
import { useEffect, useState } from "react";

const at = (tz: string) => new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: tz }).format(new Date());

/** Live local time in the two places. Browser clock only; nothing to fetch. */
export function PlaceClocks({ className = "" }: { className?: string }) {
  const [t, setT] = useState<[string, string] | null>(null);
  useEffect(() => { const u = () => setT([at("Asia/Kolkata"), at("Asia/Tokyo")]); u(); const i = setInterval(u, 15000); return () => clearInterval(i); }, []);
  return (
    <p className={`flex gap-x-7 font-serif text-base text-ivory/90 sm:text-lg ${className}`} aria-label="Local time in Keralam and Japan">
      <span>Keralam <time className="tabular-nums text-ivory/70">{t?.[0] ?? "--:--"}</time></span>
      <span>Japan <time className="tabular-nums text-ivory/70">{t?.[1] ?? "--:--"}</time></span>
    </p>
  );
}
