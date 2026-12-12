"use client";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ShopLink } from "@/components/ShopLink";
import { haptic } from "@/lib/feel";
import { smooth, useScrollProgress } from "@/lib/useScrollProgress";

/**
 * The home page is one pinned film. A drop of scent falls, lands, and the next place spreads outward from it like a ripple or a spray of mist.
 * Everything is drawn here (no photos or video to load), colours come from the brand tokens, and the real text is always in the page.
 */
const SCENES = [
  { id: "threshold", name: "Before", caption: "" },
  { id: "keralam", name: "Keralam", caption: "Rain on warm earth, a root that keeps water cool" },
  { id: "japan", name: "Japan", caption: "Mist over tea gardens, the first light of a cold morning" },
  { id: "society", name: "The Society", caption: "" },
] as const;
const N = SCENES.length;
const IMPACT = 0.6; // where the drop lands, as a share of the screen height

function Palm({ x, s, flip }: { x: number; s: number; flip?: boolean }) {
  const f = (a: number, l: number) => `M0 0 Q${l * 0.5 * Math.cos(a)} ${-l * 0.55 * Math.sin(a) - 14} ${l * Math.cos(a)} ${-l * 0.45 * Math.sin(a) + 26}`;
  return (
    <g transform={`translate(${x} 420) scale(${flip ? -s : s} ${s})`}>
      <path d="M0 0 C-14 -90 18 -170 4 -250" strokeWidth="7" fill="none" stroke="currentColor" strokeLinecap="round" />
      <g transform="translate(4 -250)" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round">
        {[0.2, 0.55, 0.9, 1.3, 1.75, 2.2, 2.65, 2.95].map((a, i) => <path key={i} d={f(a, 74 + (i % 3) * 8)} />)}
      </g>
    </g>
  );
}

const Mountain = ({ d, o }: { d: string; o: number }) => <path d={d} fill="currentColor" opacity={o} />;

function Art({ id }: { id: (typeof SCENES)[number]["id"] }) {
  if (id === "threshold") return (
    <>
      <div className="absolute inset-0 bg-ivory" />
      <div className="th-beam absolute -inset-[20%]" />
      <div className="th-dust absolute inset-0" />
      <div className="th-floor absolute inset-x-0 bottom-0 h-[44%]" />
    </>
  );
  if (id === "keralam") return (
    <>
      <div className="absolute inset-0 bg-kerala" />
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal/60 via-transparent to-sage/40" />
      <svg aria-hidden viewBox="0 0 1000 500" preserveAspectRatio="xMidYMax slice" className="th-parallax absolute inset-0 h-full w-full text-charcoal" style={{ ["--d" as string]: 1 }}>
        <Mountain o={0.35} d="M0 330 Q120 270 260 320 T520 300 T780 325 T1000 290 V500 H0Z" />
        <Mountain o={0.55} d="M0 380 Q160 330 330 372 T640 360 T1000 350 V500 H0Z" />
      </svg>
      <svg aria-hidden viewBox="0 0 1000 500" preserveAspectRatio="xMidYMax slice" className="th-parallax absolute inset-0 h-full w-full text-charcoal/90" style={{ ["--d" as string]: 2 }}>
        <Palm x={90} s={1.25} /><Palm x={210} s={0.8} flip /><Palm x={800} s={1.1} /><Palm x={930} s={1.5} flip />
        <path d="M0 430 Q250 400 500 425 T1000 415 V500 H0Z" fill="currentColor" />
      </svg>
      <div className="th-rain absolute inset-0" />
      <div className="th-mist absolute inset-x-0 bottom-[8%] h-[34%]" />
    </>
  );
  if (id === "japan") return (
    <>
      <div className="absolute inset-0 bg-japan" />
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal/50 via-transparent to-stone/25" />
      <div className="th-sun absolute left-1/2 top-[22%] aspect-square w-[22vmin] -translate-x-1/2 rounded-full" />
      <svg aria-hidden viewBox="0 0 1000 500" preserveAspectRatio="xMidYMax slice" className="th-parallax absolute inset-0 h-full w-full text-stone" style={{ ["--d" as string]: 1 }}>
        <Mountain o={0.18} d="M0 300 L120 210 L210 270 L330 170 L450 280 L560 200 L700 290 L820 190 L1000 300 V500 H0Z" />
        <Mountain o={0.3} d="M0 350 L150 270 L260 330 L400 240 L520 340 L650 260 L800 350 L1000 280 V500 H0Z" />
      </svg>
      <svg aria-hidden viewBox="0 0 1000 500" preserveAspectRatio="xMidYMax slice" className="th-parallax absolute inset-0 h-full w-full text-charcoal" style={{ ["--d" as string]: 2 }}>
        <Mountain o={0.8} d="M0 410 L130 340 L240 395 L380 320 L520 405 L690 335 L850 410 L1000 360 V500 H0Z" />
        <path d="M0 450 Q250 430 500 448 T1000 440 V500 H0Z" fill="currentColor" />
      </svg>
      <div className="th-mist th-mist-b absolute inset-x-0 top-[38%] h-[30%]" />
      <div className="th-mist absolute inset-x-0 bottom-[6%] h-[36%]" />
    </>
  );
  return (
    <>
      <div className="absolute inset-0 bg-charcoal" />
      <div className="th-stars absolute inset-0" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-kerala/30" />
    </>
  );
}

export function Thresholds() {
  const outer = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null);
  const names = useRef<(HTMLParagraphElement | null)[]>([]), scenes = useRef<(HTMLDivElement | null)[]>([]), caps = useRef<(HTMLDivElement | null)[]>([]), inner = useRef<(HTMLDivElement | null)[]>([]);
  const drop = useRef<HTMLDivElement>(null), ring1 = useRef<HTMLDivElement>(null), ring2 = useRef<HTMLDivElement>(null);
  const cue = useRef<HTMLDivElement>(null), line = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [still, setStill] = useState(false);
  const last = useRef(0);
  useEffect(() => { try { setStill(window.matchMedia("(prefers-reduced-motion: reduce)").matches); } catch { /* ignore */ } }, []);

  const onP = useCallback((p: number) => {
    const el = stage.current; if (!el) return;
    const vw = el.clientWidth, vh = el.clientHeight;
    const pos = p * (N - 1), c = Math.min(N - 2, Math.floor(pos + 1e-6)), s = Math.min(1, pos - c);
    const cur = p >= 1 ? N - 1 : Math.round(pos);
    SCENES.forEach((_, i) => {
      const sc = scenes.current[i]; if (!sc) return;
      const isCur = i === c, isNext = i === c + 1;
      sc.style.visibility = isCur || isNext || (p >= 1 && i === N - 1) ? "visible" : "hidden";
      sc.style.zIndex = isNext ? "2" : "1";
      const t = pos - i;
      const w = i === N - 1 ? smooth(-0.1, 0.14, t) : smooth(-0.08, 0.16, t) * (1 - smooth(0.3, 0.5, t));
      const cp = caps.current[i]; if (cp) { cp.style.opacity = String(i === 0 ? 1 - smooth(0, 0.3, t) : w); cp.style.transform = `translateY(${(1 - w) * 14}px)`; }
      const nm = names.current[i]; if (nm) nm.style.opacity = String(smooth(-0.3, -0.02, t) * (1 - smooth(0.3, 0.5, t)));
      const art = inner.current[i]; if (art && isCur) art.style.transform = `scale(${1 + smooth(0, 1, s) * 0.06})`;
    });
    // The drop falls (first third), lands, and the next place spreads from the point where it landed.
    const cx = vw / 2, cy = vh * IMPACT;
    const fall = smooth(0.04, 0.34, s), e = smooth(0.34, 1, s) , maxR = Math.hypot(Math.max(cx, vw - cx), Math.max(cy, vh - cy)) * 1.08;
    const R = e * maxR, f = Math.min(R, 28 + R * 0.07);
    const d = drop.current;
    if (d) { d.style.opacity = p < 1 && s < 0.36 ? String(smooth(0.03, 0.12, s)) : "0"; d.style.transform = `translate(${cx - 9}px, ${-40 + fall * (cy - 20 + 40)}px) scaleY(${1 + (1 - fall) * 0.5})`; }
    const nx = scenes.current[c + 1];
    if (nx && p < 1) {
      const m = R <= 0 ? "radial-gradient(circle at 50% 50%, transparent 0, transparent 100%)" : `radial-gradient(circle at ${cx}px ${cy}px, #000 ${Math.max(0, R - f)}px, transparent ${R}px)`;
      nx.style.maskImage = m; nx.style.webkitMaskImage = m;
      const a = inner.current[c + 1]; if (a) a.style.transform = `scale(${1.18 - e * 0.18})`;
    }
    if (p >= 1) { const a = scenes.current[N - 1]; if (a) { a.style.maskImage = "none"; a.style.webkitMaskImage = "none"; } }
    const ring = (r: HTMLDivElement | null, k: number) => { if (!r) return; const rr = R * k; r.style.width = r.style.height = `${rr * 2}px`; r.style.transform = `translate(${cx - rr}px, ${cy - rr}px)`; r.style.opacity = p < 1 && rr > 3 ? String((1 - e) * (k === 1 ? 0.9 : 0.5)) : "0"; };
    ring(ring1.current, 1); ring(ring2.current, 0.86);
    if (cue.current) cue.current.style.opacity = String(1 - smooth(0.02, 0.1, p));
    if (line.current) line.current.style.transform = `scaleX(${p})`;
    if (cur !== last.current) { last.current = cur; setActive(cur); haptic(); }
  }, []);
  useScrollProgress(outer, onP);

  const go = (i: number) => {
    const el = outer.current; if (!el) return;
    const span = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: el.offsetTop + (i / (N - 1)) * span + 2, behavior: "smooth" });
  };

  if (still) {
    return (
      <section aria-label="Our places" className="relative">
        {SCENES.map((x) => (
          <div key={x.id} className={`relative isolate flex min-h-[80svh] items-end overflow-hidden ${x.id === "threshold" ? "text-charcoal" : "text-ivory"}`}><Art id={x.id} />
            <div className="wrap relative pb-14"><p className="font-serif text-4xl sm:text-6xl">{x.id === "threshold" ? "A sense of place. A lasting impression." : x.name}</p>{x.caption && <p className="mt-3 text-lg opacity-85">{x.caption}</p>}</div>
          </div>
        ))}
        <div className="wrap py-10 text-center"><ShopLink className="btn-light" fallback={<Link href="/society" className="btn-light">Join the Society</Link>}>Shop the collection</ShopLink></div>
      </section>
    );
  }

  return (
    <section ref={outer} aria-label="A walk through our places" className="th relative" style={{ height: `${100 + (N - 1) * 200}svh` }}>
      <div ref={stage} className="sticky top-0 h-[100svh] w-full dark-surface overflow-hidden bg-charcoal text-ivory">
        {SCENES.map((x, i) => (
          <div key={x.id} ref={(n) => { scenes.current[i] = n; }} className="absolute inset-0 overflow-hidden" style={{ visibility: i < 2 ? "visible" : "hidden" }}>
            <div ref={(n) => { inner.current[i] = n; }} className="absolute inset-0 will-change-transform [transform-origin:50%_60%]"><Art id={x.id} /></div>
            {i === 0 && <h1 className="pointer-events-none absolute inset-x-0 top-[14%] px-6 text-center font-serif text-[clamp(2.1rem,5.2vw,4.6rem)] leading-[1.04] text-charcoal">A sense of place.<br />A lasting impression.</h1>}
            {i > 0 && i < N - 1 && <p aria-hidden ref={(n) => { names.current[i] = n; }} style={{ opacity: 0 }} className="pointer-events-none absolute inset-x-0 top-[16%] px-6 text-center font-serif text-[clamp(3rem,11vw,8rem)] leading-none text-ivory/95 [text-shadow:0_2px_40px_rgb(var(--c-charcoal)/.5)]">{x.name}</p>}
            {i === N - 1 && (
              <div className="absolute inset-0 grid place-content-center px-12 text-center">
                <span aria-hidden className="mx-auto mb-8 block h-px w-16 bg-brass" />
                <h2 className="mx-auto max-w-2xl font-serif text-4xl sm:text-6xl">Two places. Two fragrances. Made in small numbers.</h2>
                <p className="mx-auto mt-5 max-w-md text-ivory/80">Pulari, from Keralam. Reimei, from Japan. Members of the Society are the first to know.</p>
                <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                  <ShopLink className="btn-light" fallback={<Link href="/launch" className="btn-light">See the launch</Link>}>Shop the collection</ShopLink>
                  <Link href="/society" className="inline-flex min-h-[48px] items-center justify-center border border-ivory/60 px-8 text-xs font-medium uppercase tracking-[0.22em] text-ivory transition-colors hover:bg-ivory/10">Join the Society</Link>
                </div>
              </div>
            )}
            <div ref={(n) => { caps.current[i] = n; }} className="pointer-events-none absolute inset-x-0 bottom-[calc(env(safe-area-inset-bottom)+5.6rem)] mx-auto max-w-md px-8 text-center font-serif text-lg italic text-ivory/90 sm:text-xl" style={{ opacity: 0 }}>{x.caption ? `${x.caption}.` : ""}</div>
          </div>
        ))}

        {/* The drop and the ripples it makes */}
        <div ref={drop} aria-hidden className="th-drop pointer-events-none absolute left-0 top-0 z-[3] opacity-0" />
        <div ref={ring1} aria-hidden className="th-ring pointer-events-none absolute left-0 top-0 z-[3] rounded-full opacity-0" />
        <div ref={ring2} aria-hidden className="th-ring pointer-events-none absolute left-0 top-0 z-[3] rounded-full opacity-0" />

        <div ref={cue} aria-hidden className="pointer-events-none absolute inset-x-0 bottom-[calc(env(safe-area-inset-bottom)+5.4rem)] z-[4] flex flex-col items-center gap-2 text-charcoal/70"><span className="font-serif text-sm italic">Scroll to let a drop fall</span></div>

        {/* A line that fills as you travel, with the places on it */}
        <nav aria-label="Places" className="absolute inset-x-0 bottom-[calc(env(safe-area-inset-bottom)+0.6rem)] z-[5] mx-auto flex max-w-xl items-end justify-between px-4">
          {SCENES.map((x, i) => (
            <button key={x.id} type="button" onClick={() => go(i)} aria-current={active === i ? "step" : undefined} data-cursor={x.name} className={`min-h-[44px] px-2 text-[0.7rem] tracking-[0.2em] uppercase transition-opacity ${i === 0 ? "text-charcoal" : "text-ivory"} ${active === i ? "opacity-100" : "opacity-55 hover:opacity-90"}`}>{x.name}</button>
          ))}
        </nav>
        <div aria-hidden className="absolute inset-x-6 bottom-[calc(env(safe-area-inset-bottom)+0.5rem)] z-[5] mx-auto h-px max-w-xl bg-brass/30"><div ref={line} className="h-full origin-left bg-brass" style={{ transform: "scaleX(0)" }} /></div>
        <p className="sr-only">Scroll down to move through Keralam and Japan to the Society.</p>
      </div>
    </section>
  );
}
