"use client";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ShopLink } from "@/components/ShopLink";
import { haptic } from "@/lib/feel";
import { smooth, useScrollProgress } from "@/lib/useScrollProgress";

/**
 * The home page is one pinned film. Each world ends at a door; scrolling walks up to it, it opens, and the next place is on the other side.
 * Everything is drawn here (no photos or video to load), colours come from the brand tokens, and the real text is always in the page.
 */
const SCENES = [
  { id: "threshold", name: "The threshold", caption: "" },
  { id: "keralam", name: "Keralam", caption: "For the first rain on warm earth" },
  { id: "japan", name: "Japan", caption: "For the cold hour before the tea gardens wake" },
  { id: "society", name: "The Society", caption: "For those who arrive early" },
] as const;
const N = SCENES.length;
const DOOR_ASPECT = 0.5; // width / height of the whole door
const GROUND = 0.62; // where the door's centre stands, as a share of the screen height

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
  const scenes = useRef<(HTMLDivElement | null)[]>([]), caps = useRef<(HTMLDivElement | null)[]>([]), inner = useRef<(HTMLDivElement | null)[]>([]);
  const door = useRef<HTMLDivElement>(null), left = useRef<HTMLDivElement>(null), right = useRef<HTMLDivElement>(null), glow = useRef<HTMLDivElement>(null);
  const cue = useRef<HTMLDivElement>(null), cta = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [still, setStill] = useState(false);
  const last = useRef(0);
  useEffect(() => { try { setStill(window.matchMedia("(prefers-reduced-motion: reduce)").matches); } catch { /* ignore */ } }, []);

  const onP = useCallback((p: number) => {
    const el = stage.current; if (!el) return;
    const vw = el.clientWidth, vh = el.clientHeight;
    const pos = p * (N - 1), c = Math.min(N - 2, Math.floor(pos + 1e-6)), s = Math.min(1, pos - c);
    const cur = p >= 1 ? N - 1 : c;
    // The scene being walked out of and the one waiting behind the door.
    SCENES.forEach((_, i) => {
      const sc = scenes.current[i]; if (!sc) return;
      const isCur = i === c, isNext = i === c + 1;
      sc.style.visibility = isCur || isNext || (p >= 1 && i === N - 1) ? "visible" : "hidden";
      sc.style.zIndex = isNext ? "2" : "1";
      const t = pos - i;
      const cp = caps.current[i];
      if (cp) { const w = smooth(-0.1, 0.14, t) * (1 - smooth(0.38, 0.58, t)); cp.style.opacity = String(i === N - 1 ? smooth(-0.1, 0.14, t) : w); cp.style.transform = `translateY(${(1 - (i === N - 1 ? smooth(-0.1, 0.14, t) : w)) * 14}px)`; }
      const art = inner.current[i];
      if (art) art.style.transform = `scale(${isCur ? 1 + s * 0.1 : 1})`;
    });
    // Phase A: the door rises into view and stops at a comfortable size. It opens. Phase B: you walk through it.
    const hA = vh * 0.2 + (Math.min(vh * 0.4, (vw * 0.78) / DOOR_ASPECT) - vh * 0.2) * smooth(0.02, 0.5, s);
    const hEnd = Math.max(vh * 1.5, (vw / DOOR_ASPECT) * 1.25);
    const e = smooth(0.74, 1, s);
    const dh = hA * Math.pow(hEnd / hA, e), dw = dh * DOOR_ASPECT;
    const h0 = hA;
    const cy = vh * GROUND + (dh - h0) * 0.02, cx = vw / 2;
    const o = smooth(0.52, 0.78, s);
    const show = p < 1 && s < 0.985;
    const d = door.current;
    if (d) { d.style.opacity = show ? String(smooth(0.02, 0.22, s)) : "0"; d.style.width = `${dw}px`; d.style.height = `${dh}px`; d.style.transform = `translate(${cx - dw / 2}px, ${cy - dh / 2}px)`; }
    if (left.current) left.current.style.transform = `rotateY(${-o * 82}deg)`;
    if (right.current) right.current.style.transform = `rotateY(${o * 82}deg)`;
    if (glow.current) glow.current.style.opacity = String(smooth(0.45, 0.75, s) * (1 - smooth(0.88, 1, s)));
    // The next world shows only through the doorway, and settles from a slightly closer view as you step in.
    const nx = scenes.current[c + 1];
    if (nx && p < 1) {
      const t = Math.max(0, cy - dh / 2), b = Math.max(0, vh - (cy + dh / 2)), l = Math.max(0, cx - dw / 2), r = Math.max(0, vw - (cx + dw / 2));
      nx.style.clipPath = s < 0.03 ? "inset(50%)" : `inset(${t}px ${r}px ${b}px ${l}px)`;
      const a = inner.current[c + 1]; if (a) a.style.transform = `scale(${1.3 - smooth(0.4, 0.74, s) * 0.1 - e * 0.2})`;
    }
    if (p >= 1) { const a = scenes.current[N - 1]; if (a) a.style.clipPath = "none"; }
    if (cue.current) cue.current.style.opacity = String(1 - smooth(0.02, 0.1, p));
    if (cta.current) cta.current.style.opacity = String(1 - smooth(N - 1.4 - 0, N - 1.05, pos) * 1);
    if (cta.current) cta.current.style.pointerEvents = pos > N - 1.5 ? "none" : "auto";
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
    <section ref={outer} aria-label="A walk through our places" className="th relative" style={{ height: `${100 + (N - 1) * 230}svh` }}>
      <div ref={stage} className="sticky top-0 h-[100svh] w-full dark-surface overflow-hidden bg-charcoal text-ivory [perspective:1400px]">
        {SCENES.map((x, i) => (
          <div key={x.id} ref={(n) => { scenes.current[i] = n; }} className="absolute inset-0 overflow-hidden" style={{ visibility: i < 2 ? "visible" : "hidden", clipPath: i === 0 ? "none" : undefined }}>
            <div ref={(n) => { inner.current[i] = n; }} className="absolute inset-0 will-change-transform [transform-origin:50%_62%]"><Art id={x.id} /></div>
            {i === 0 && <h1 className={`pointer-events-none absolute inset-x-0 top-[13%] px-6 text-center font-serif text-[clamp(2.1rem,5.2vw,4.6rem)] leading-[1.04] text-charcoal`}>A sense of place.<br />A lasting impression.</h1>}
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
            <div ref={(n) => { caps.current[i] = n; }} className={`pointer-events-none absolute inset-x-0 px-6 text-center font-serif text-lg italic sm:text-xl ${i === N - 1 ? "bottom-[calc(env(safe-area-inset-bottom)+2.5rem)] text-ivory/80" : "bottom-[calc(env(safe-area-inset-bottom)+7.2rem)]"} ${i === 0 ? "text-charcoal/80" : "text-ivory/90"}`} style={{ opacity: i === 0 ? 1 : 0 }}>{x.caption ? `${x.caption}.` : ""}</div>
          </div>
        ))}

        {/* The door */}
        <div ref={door} aria-hidden className="pointer-events-none absolute left-0 top-0 z-[3] opacity-0 will-change-transform">
          <div className="th-frame absolute" style={{ inset: "-8px" }} />
          <div ref={glow} className="th-glow absolute -inset-[8%] opacity-0" />
          <div className="absolute inset-0 flex">
            <div ref={left} className="th-leaf th-leaf-l" ><i className="th-knob" /></div>
            <div ref={right} className="th-leaf th-leaf-r"><i className="th-knob" /></div>
          </div>
        </div>

        <div ref={cue} aria-hidden className="pointer-events-none absolute inset-x-0 bottom-[calc(env(safe-area-inset-bottom)+6.8rem)] z-[4] flex flex-col items-center gap-2 text-charcoal/70"><span className="font-serif text-sm italic">Scroll to walk in</span><span className="th-cue block h-9 w-px bg-brass" /></div>

        <div ref={cta} className="absolute inset-x-0 bottom-[calc(env(safe-area-inset-bottom)+2.2rem)] z-[4] flex justify-center px-6">
          <ShopLink className="btn-light shadow-lg" fallback={<Link href="/society" className="btn-light shadow-lg">Join the Society</Link>}>Shop the collection</ShopLink>
        </div>

        {/* Where you are */}
        <nav aria-label="Places" className="absolute right-1 top-1/2 z-[5] flex -translate-y-1/2 flex-col">
          {SCENES.map((x, i) => (
            <button key={x.id} type="button" onClick={() => go(i)} aria-label={x.name} aria-current={active === i ? "step" : undefined} className="group grid h-11 w-9 place-items-center" data-cursor={x.name}>
              <span className={`block w-[3px] rounded-full transition-all duration-500 ${active === i ? "h-7 bg-brass" : "h-1.5 bg-brass/55 group-hover:h-3"}`} />
            </button>
          ))}
        </nav>
        <p className="sr-only">Scroll down to move through Keralam and Japan to the Society.</p>
      </div>
    </section>
  );
}
