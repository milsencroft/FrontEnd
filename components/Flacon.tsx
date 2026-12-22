"use client";
import { useRef, useState } from "react";
import { haptic } from "@/lib/feel";

export type Tone = "sage" | "bronze" | "stone";
const LIQUID: Record<Tone, string> = { sage: "fill-sage", bronze: "fill-bronze", stone: "fill-stone" };

/** A quiet glass flacon drawn in SVG. It leans toward the pointer; colours come from design tokens only. */
export function Flacon({ tone, label, interactive = true, className = "" }: { tone: Tone; label: string; interactive?: boolean; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: React.PointerEvent) => {
    if (!interactive || !ref.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = ref.current.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width - 0.5) * 2, y = ((e.clientY - r.top) / r.height - 0.5) * 2;
    ref.current.style.transform = `perspective(900px) rotateY(${x * 9}deg) rotateX(${-y * 5}deg)`;
  };
  const [puff, setPuff] = useState(0);
  const spray = () => { if (!interactive) return; haptic(18); setPuff((n) => n + 1); };
  const leave = () => { if (ref.current) ref.current.style.transform = ""; };
  return (
    <div data-cursor="Spray" className={`${className} relative`} onPointerMove={move} onPointerLeave={leave} onClick={spray}>
      <span key={puff} aria-hidden className="dd-mist absolute left-1/2 top-[6%]" style={{ position: "absolute" }}>{puff > 0 && Array.from({ length: 22 }, (_, i) => <i key={i} style={{ ["--a" as string]: `${(i / 22) * 110 - 55 - 90}deg`, ["--d" as string]: `${50 + ((i * 41) % 110)}px`, ["--t" as string]: `${900 + ((i * 53) % 900)}ms` }} />)}</span>
      <div ref={ref} className={`flacon mx-auto w-full cursor-pointer ${tone === "bronze" ? "max-w-[280px] sm:max-w-[340px]" : "max-w-[240px]"}`}>
        {tone === "bronze" ? <Flask tone={tone} label={label} /> : <Jar tone={tone} label={label} />}
      </div>
    </div>
  );
}


type ShapeProps = { tone: Tone; label: string };

function Defs({ tone, clip }: { tone: Tone; clip: React.ReactNode }) {
  return (
    <defs>
      <linearGradient id={`sheen-${tone}`} x1="0" x2="1">
        <stop offset="0" stopColor="rgb(var(--c-white))" stopOpacity="0.55" />
        <stop offset="0.3" stopColor="rgb(var(--c-white))" stopOpacity="0.05" />
        <stop offset="0.8" stopColor="rgb(var(--c-white))" stopOpacity="0.1" />
        <stop offset="1" stopColor="rgb(var(--c-white))" stopOpacity="0.3" />
      </linearGradient>
      <clipPath id={`glass-${tone}`}>{clip}</clipPath>
    </defs>
  );
}

function Label({ cx, y, w, h, label }: { cx: number; y: number; w: number; h: number; label: string }) {
  return (
    <>
      <rect x={cx - w / 2} y={y} width={w} height={h} className="fill-ivory" />
      <text x={cx} y={y + h * 0.36} textAnchor="middle" className="fill-charcoal" style={{ fontFamily: "var(--font-serif)", fontSize: 10 }}>Milsen &amp; Croft</text>
      <line x1={cx - w * 0.28} x2={cx + w * 0.28} y1={y + h * 0.5} y2={y + h * 0.5} className="stroke-bronze" strokeWidth="0.8" />
      <text x={cx} y={y + h * 0.74} textAnchor="middle" className="fill-charcoal" style={{ fontFamily: "var(--font-sans)", fontSize: 6.5, letterSpacing: 1.5 }}>{label.toUpperCase()}</text>
    </>
  );
}

/** Keralam: a straight-sided glass jar with a flanged glass stopper. */
function Jar({ tone, label }: ShapeProps) {
  const body = "M22 120 Q22 100 42 100 H158 Q178 100 178 120 V276 Q178 292 162 292 H38 Q22 292 22 276 Z";
  return (
    <svg viewBox="0 0 200 312" role="img" aria-label={`${label}, 50 ml bottle`} className="block h-auto w-full">
      <Defs tone={tone} clip={<path d={body} />} />
      <ellipse cx="100" cy="302" rx="74" ry="6" className="fill-charcoal" opacity="0.22" />
      <g className="fill-white stroke-stone" strokeWidth="1.2" fillOpacity="0.16">
        <rect x="71" y="4" width="58" height="34" rx="8" />
        <rect x="48" y="36" width="104" height="22" rx="10" />
        <rect x="53" y="62" width="94" height="42" rx="4" />
      </g>
      <g clipPath={`url(#glass-${tone})`}>
        <rect x="22" y="100" width="156" height="192" className="fill-white" opacity="0.22" />
        <rect x="22" y="150" width="156" height="142" className={`liquid ${LIQUID[tone]}`} opacity="0.82" />
      </g>
      <path d={body} fill={`url(#sheen-${tone})`} className="stroke-stone" strokeWidth="1.5" />
      <Label cx={100} y={186} w={80} h={66} label={label} />
    </svg>
  );
}

/** Japan: a flat, rounded flask with a short neck and a cork. */
function Flask({ tone, label }: ShapeProps) {
  const body = "M108 56 C108 62 58 60 30 96 C10 122 10 172 30 198 C52 222 92 220 130 220 C168 220 208 222 230 198 C250 172 250 122 230 96 C202 60 152 62 152 56 Z";
  return (
    <svg viewBox="0 0 260 236" role="img" aria-label={`${label}, 50 ml bottle`} className="block h-auto w-full">
      <Defs tone={tone} clip={<path d={body} />} />
      <ellipse cx="130" cy="228" rx="104" ry="6" className="fill-charcoal" opacity="0.22" />
      <rect x="106" y="22" width="48" height="36" rx="3" className="fill-white stroke-stone" strokeWidth="1.2" fillOpacity="0.16" />
      <rect x="111" y="6" width="38" height="20" rx="3" className="fill-stone" />
      <g clipPath={`url(#glass-${tone})`}>
        <rect x="0" y="50" width="260" height="180" className="fill-white" opacity="0.22" />
        <rect x="0" y="116" width="260" height="114" className={`liquid ${LIQUID[tone]}`} opacity="0.82" />
      </g>
      <path d={body} fill={`url(#sheen-${tone})`} className="stroke-stone" strokeWidth="1.5" />
      <Label cx={130} y={112} w={84} h={66} label={label} />
    </svg>
  );
}
