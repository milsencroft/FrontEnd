"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

type Mood = "rain" | "mist";
/** Soft sound made in the browser (no files): rain for Keralam, a low wind for Japan. Off until someone turns it on. */
export function AmbientSound() {
  const path = usePathname();
  const mood: Mood = /japan|reimei|JAP/i.test(path) ? "mist" : "rain";
  const [on, setOn] = useState(false);
  const [atFoot, setAtFoot] = useState(false);
  const ctx = useRef<AudioContext | null>(null);
  const gain = useRef<GainNode | null>(null);
  const filt = useRef<BiquadFilterNode | null>(null);
  const hp = useRef<BiquadFilterNode | null>(null);
  const lfo = useRef<GainNode | null>(null);

  const build = useCallback(() => {
    const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AC) return false;
    const c = new AC(); ctx.current = c;
    const len = c.sampleRate * 4, buf = c.createBuffer(1, len, c.sampleRate), d = buf.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; b0 = 0.99765 * b0 + w * 0.099046; b1 = 0.963 * b1 + w * 0.2965164; b2 = 0.57 * b2 + w * 1.0526913; d[i] = (b0 + b1 + b2 + w * 0.1848) * 0.2; }
    const src = c.createBufferSource(); src.buffer = buf; src.loop = true;
    const f = c.createBiquadFilter(), h = c.createBiquadFilter(), g = c.createGain(), l = c.createOscillator(), lg = c.createGain();
    f.type = "lowpass"; h.type = "highpass"; g.gain.value = 0;
    l.frequency.value = 0.12; l.connect(lg); lg.connect(g.gain); l.start();
    src.connect(h); h.connect(f); f.connect(g); g.connect(c.destination); src.start();
    gain.current = g; filt.current = f; hp.current = h; lfo.current = lg; return true;
  }, []);

  // Shape the sound to the place and fade it in or out.
  useEffect(() => {
    const c = ctx.current, g = gain.current, f = filt.current, h = hp.current, l = lfo.current; if (!c || !g || !f || !h || !l) return;
    const t = c.currentTime;
    f.frequency.setTargetAtTime(mood === "rain" ? 7000 : 700, t, 0.6); h.frequency.setTargetAtTime(mood === "rain" ? 900 : 60, t, 0.6);
    l.gain.setTargetAtTime(mood === "rain" ? 0.012 : 0.05, t, 0.6);
    g.gain.setTargetAtTime(on ? (mood === "rain" ? 0.16 : 0.28) : 0, t, on ? 1.2 : 0.4);
  }, [on, mood]);
  useEffect(() => () => { void ctx.current?.close(); }, []);
  // Step aside over the footer so it never covers a form field.
  useEffect(() => {
    const f = document.querySelector("footer"); if (!f) return;
    const io = new IntersectionObserver(([e]) => setAtFoot(e.isIntersecting)); io.observe(f); return () => io.disconnect();
  }, [path]);

  const toggle = async () => {
    if (!ctx.current && !build()) return;
    await ctx.current?.resume().catch(() => {});
    setOn((v) => !v);
  };
  return (
    <button type="button" onClick={toggle} aria-pressed={on} aria-label={on ? "Turn ambient sound off" : "Turn ambient sound on"} className="snd" data-on={on} data-hide={atFoot}>
      <svg aria-hidden width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.3"><path d="M3 8v4h3l4 3V5L6 8H3z" />{on ? <path d="M13 7c1.4 1.6 1.4 4.4 0 6M15.5 5c2.6 3 2.6 7 0 10" /> : <path d="M13 8l4 4m0-4l-4 4" />}</svg>
    </button>
  );
}
