"use client";
import { useState } from "react";

type Layer = { label: string; items: string[] };
/** The nine notes as small lights orbiting the bottle: top notes on the outer ring, heart in the middle, base closest. Tap or hover one to read it. */
export function NoteOrbit({ layers }: { layers: Layer[] }) {
  const [active, setActive] = useState<{ n: string; l: string } | null>(null);
  const R = [118, 82, 46];
  return (
    <figure className="orbit mx-auto mt-8 w-full max-w-[300px]" aria-label="The notes, as orbits">
      <svg viewBox="-140 -140 280 280" className="block h-auto w-full">
        {layers.map((l, ring) => (
          <g key={l.label}>
            <circle r={R[ring]} className="orbit-ring" />
            <g className={`orbit-spin orbit-spin-${ring}`}>
              {l.items.map((n, i) => {
                const a = (i / l.items.length) * Math.PI * 2 - Math.PI / 2;
                return (
                  <g key={n} transform={`translate(${Math.cos(a) * R[ring]} ${Math.sin(a) * R[ring]})`}>
                    <g className="orbit-node" tabIndex={0} role="button" aria-label={`${l.label} note: ${n}`}
                      onPointerEnter={() => setActive({ n, l: l.label })} onFocus={() => setActive({ n, l: l.label })} onClick={() => setActive({ n, l: l.label })}>
                      <circle r="14" fill="transparent" />
                      <circle r="4.5" className="orbit-dot" />
                    </g>
                  </g>
                );
              })}
            </g>
          </g>
        ))}
        <text textAnchor="middle" y="-4" className="orbit-label">{active ? active.l.toUpperCase() : "NOTES"}</text>
        <foreignObject x="-38" y="2" width="76" height="40"><p className="orbit-name">{active ? active.n : "Touch a light"}</p></foreignObject>
      </svg>
    </figure>
  );
}
