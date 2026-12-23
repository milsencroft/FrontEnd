"use client";
import { useRef } from "react";

/**
 * A specimen of the Society membership certificate. It is labelled Specimen and carries no real
 * member, launch or number. The numbering format is stated in the text below it on the Society page.
 * Pointer tilt is skipped for reduced motion and touch screens.
 */
export function Certificate() {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--ry", `${x * 7}deg`); el.style.setProperty("--rx", `${-y * 6}deg`);
    el.style.setProperty("--gx", `${(x + 0.5) * 100}%`); el.style.setProperty("--gy", `${(y + 0.5) * 100}%`);
  };
  const leave = () => { const el = ref.current; if (el) ["--rx", "--ry"].forEach((k) => el.style.setProperty(k, "0deg")); };
  return (
    <div className="cert-stage" onPointerMove={move} onPointerLeave={leave}>
      <div ref={ref} className="cert paper dark-surface relative mx-auto w-full max-w-xl bg-ivory text-charcoal" role="img" aria-label="Specimen of a Milsen & Croft Society membership certificate">
        <div aria-hidden className="grain" />
        <div aria-hidden className="cert-sheen" />
        <div className="relative m-3 border border-bronze/70 p-1.5 sm:m-4">
          <div className="border border-bronze/40 px-6 py-10 text-center sm:px-12 sm:py-14">
            <p className="font-serif text-sm tracking-[.32em] text-brass">MILSEN &amp; CROFT</p>
            <span aria-hidden className="mx-auto mt-4 block h-px w-12 bg-bronze" />
            <h3 className="mt-6 font-serif text-3xl sm:text-4xl">Certificate of Membership</h3>
            <p className="mt-2 font-serif text-lg italic text-charcoal/70">The Society</p>
            <dl className="mx-auto mt-9 grid max-w-sm gap-5 text-left text-sm">
              <div className="grid grid-cols-1 items-baseline gap-1 min-[360px]:grid-cols-[8.5rem_minmax(0,1fr)] min-[360px]:gap-3 border-b border-stone/70 pb-2"><dt className="text-charcoal/60">Member</dt><dd className="font-serif text-lg text-charcoal/50">Name of member</dd></div>
              <div className="grid grid-cols-1 items-baseline gap-1 min-[360px]:grid-cols-[8.5rem_minmax(0,1fr)] min-[360px]:gap-3 border-b border-stone/70 pb-2"><dt className="text-charcoal/60">Membership number</dt><dd className="font-serif text-lg text-charcoal/50">Assigned upon confirmation</dd></div>
              <div className="grid grid-cols-1 items-baseline gap-1 min-[360px]:grid-cols-[8.5rem_minmax(0,1fr)] min-[360px]:gap-3 border-b border-stone/70 pb-2"><dt className="text-charcoal/60">Circle</dt><dd className="font-serif text-lg text-charcoal/50">Tier of membership</dd></div>
            </dl>
            <div className="mt-10 flex items-center justify-between">
              <span className="text-xs tracking-[.2em] text-charcoal/50">SPECIMEN</span>
              <span aria-hidden className="cert-seal grid h-16 w-16 place-items-center rounded-full border border-bronze/80 font-serif text-xl text-brass">M&amp;C</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
