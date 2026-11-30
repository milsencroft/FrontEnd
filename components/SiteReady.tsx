"use client";
import { useEffect } from "react";
import { pendingRequests } from "@/lib/readiness";

const MIN_MS = 1400;   // the opening moment is never shorter than this
const MAX_MS = 10000;  // and never longer than this, so a slow file can never trap a visitor

/** What is on screen but still arriving: images in the first screenful and the film behind the page. */
function stillLoading(): boolean {
  const h = window.innerHeight * 1.25;
  for (const img of Array.from(document.images)) {
    const r = img.getBoundingClientRect();
    if (img.closest(".splash") || r.bottom < 0 || r.top > h || r.width === 0) continue;
    if (!img.complete) return true;
  }
  for (const v of Array.from(document.querySelectorAll("video"))) {
    const r = v.getBoundingClientRect();
    if (r.bottom < 0 || r.top > h) continue;
    if (v.readyState < 3 && !v.error) return true;
  }
  return false;
}

/** Keeps the opening screen up until fonts, the first data and the first screen's pictures and film have loaded. */
export function SiteReady() {
  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.splash === "done") return;
    const start = performance.now();
    let calm = 0, timer = 0, stop = false;
    const finish = () => { if (!stop) { stop = true; root.dataset.splash = "done"; } };
    const fonts = (document as Document & { fonts?: { ready: Promise<unknown> } }).fonts?.ready ?? Promise.resolve();
    let fontsReady = false; void Promise.resolve(fonts).then(() => { fontsReady = true; }, () => { fontsReady = true; });
    const poll = () => {
      if (stop) return;
      const t = performance.now() - start;
      // Everything must stay quiet for a moment: new data usually brings new pictures a beat later.
      const busy = !fontsReady || pendingRequests() > 0 || stillLoading();
      calm = busy ? 0 : calm + 100;
      if (t >= MAX_MS || (t >= MIN_MS && calm >= 300)) return finish();
      timer = window.setTimeout(poll, 100);
    };
    poll();
    return () => { stop = true; clearTimeout(timer); };
  }, []);
  return null;
}
