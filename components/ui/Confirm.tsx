"use client";
import { useEffect, useRef, useState } from "react";

type Ask = { message: string; yes: string; no: string; resolve: (ok: boolean) => void };
const EVENT = "mc:confirm";
/** Our own "are you sure?" (replaces the browser's confirm box): await confirmAction("Delete this image?") */
export const confirmAction = (message: string, yes = "Confirm", no = "Cancel") =>
  new Promise<boolean>((resolve) => window.dispatchEvent(new CustomEvent<Ask>(EVENT, { detail: { message, yes, no, resolve } })));

export function ConfirmHost() {
  const [ask, setAsk] = useState<Ask | null>(null);
  const ok = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const on = (e: Event) => setAsk((e as CustomEvent<Ask>).detail);
    window.addEventListener(EVENT, on); return () => window.removeEventListener(EVENT, on);
  }, []);
  const close = (v: boolean) => { ask?.resolve(v); setAsk(null); };
  useEffect(() => {
    if (!ask) return; ok.current?.focus();
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") close(false); };
    document.addEventListener("keydown", k); return () => document.removeEventListener("keydown", k);
  }); // eslint-disable-line react-hooks/exhaustive-deps
  if (!ask) return null;
  return (
    <div className="cs-scrim" onClick={() => close(false)}>
      <div role="alertdialog" aria-modal="true" aria-label={ask.message} className="surface-flat w-[min(26rem,calc(100vw-2rem))] p-6" onClick={(e) => e.stopPropagation()}>
        <p className="font-serif text-2xl">{ask.message}</p>
        <div className="mt-6 flex flex-wrap justify-end gap-3">
          <button type="button" className="btn-ghost" onClick={() => close(false)}>{ask.no}</button>
          <button type="button" ref={ok} className="btn" onClick={() => close(true)}>{ask.yes}</button>
        </div>
      </div>
    </div>
  );
}
