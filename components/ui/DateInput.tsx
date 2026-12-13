"use client";
import { useEffect, useId, useRef, useState } from "react";
import { Float } from "./Float";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const pad = (n: number) => String(n).padStart(2, "0");
type Props = { id?: string; className?: string; type?: "date" | "datetime-local"; value?: string; disabled?: boolean; required?: boolean; onChange?: (e: { target: { value: string } }) => void };

/** Our own date (and date and time) picker, a drop-in for <input type="date | datetime-local">. */
export function DateInput({ id, className = "", type = "date", value = "", disabled, onChange }: Props) {
  const auto = useId(); const uid = id ?? auto; const withTime = type === "datetime-local";
  const [open, setOpen] = useState(false);
  const [box, setBox] = useState<{ left: number; top: number } | null>(null);
  const parsed = /^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2}))?/.exec(value);
  const sel = parsed ? { y: +parsed[1], m: +parsed[2] - 1, d: +parsed[3], h: +(parsed[4] ?? 0), mi: +(parsed[5] ?? 0) } : null;
  const today = new Date();
  const [view, setView] = useState({ y: sel?.y ?? today.getFullYear(), m: sel?.m ?? today.getMonth() });
  const btn = useRef<HTMLButtonElement>(null); const pop = useRef<HTMLDivElement>(null);

  const emit = (y: number, m: number, d: number, h = sel?.h ?? 0, mi = sel?.mi ?? 0) => {
    const day = `${y}-${pad(m + 1)}-${pad(d)}`;
    onChange?.({ target: { value: withTime ? `${day}T${pad(h)}:${pad(mi)}` : day } });
  };
  const show = () => {
    if (disabled || !btn.current) return;
    const r = btn.current.getBoundingClientRect();
    const left = Math.max(8, Math.min(r.left, window.innerWidth - 304));
    const top = r.bottom + 330 > window.innerHeight ? Math.max(8, r.top - 330) : r.bottom + 4;
    setBox({ left, top }); if (sel) setView({ y: sel.y, m: sel.m }); setOpen(true);
  };
  useEffect(() => {
    if (!open) return;
    const away = (e: Event) => { if (!pop.current?.contains(e.target as Node) && !btn.current?.contains(e.target as Node)) setOpen(false); };
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); btn.current?.focus(); } };
    const close = () => setOpen(false);
    document.addEventListener("pointerdown", away, true); document.addEventListener("keydown", key); window.addEventListener("resize", close);
    return () => { document.removeEventListener("pointerdown", away, true); document.removeEventListener("keydown", key); window.removeEventListener("resize", close); };
  }, [open]);

  const first = new Date(view.y, view.m, 1).getDay(); const days = new Date(view.y, view.m + 1, 0).getDate();
  const cells = [...Array(first).fill(0), ...Array.from({ length: days }, (_, i) => i + 1)];
  const nav = (n: number) => setView((v) => { const d = new Date(v.y, v.m + n, 1); return { y: d.getFullYear(), m: d.getMonth() }; });
  const text = sel ? `${pad(sel.d)} ${MONTHS[sel.m].slice(0, 3)} ${sel.y}${withTime ? `, ${pad(sel.h)}:${pad(sel.mi)}` : ""}` : (withTime ? "Choose date and time" : "Choose date");
  const step = "grid h-9 w-9 place-items-center rounded-full border border-stone/60 hover:bg-stone/20";

  return (
    <>
      <button type="button" id={uid} ref={btn} disabled={disabled} aria-haspopup="dialog" aria-expanded={open} onClick={() => (open ? setOpen(false) : show())}
        className={`field cs-trigger flex items-center justify-between gap-3 text-left ${sel ? "" : "text-charcoal/60"} ${className}`}>
        <span className="truncate">{text}</span>
        <svg aria-hidden width="14" height="14" viewBox="0 0 14 14" className="shrink-0"><rect x="1.5" y="2.5" width="11" height="10" rx="1.5" fill="none" stroke="currentColor" /><path d="M1.5 5.5h11M4.5 1v3M9.5 1v3" stroke="currentColor" fill="none" /></svg>
      </button>
      {open && box && (
        <Float anchor={btn}><div ref={pop} role="dialog" aria-label="Choose date" className="cs-cal" style={{ left: box.left, top: box.top }}>
          <div className="flex items-center justify-between gap-2">
            <button type="button" className={step} aria-label="Previous month" onClick={() => nav(-1)}>‹</button>
            <p className="font-serif text-lg">{MONTHS[view.m]} {view.y}</p>
            <button type="button" className={step} aria-label="Next month" onClick={() => nav(1)}>›</button>
          </div>
          <div className="mt-3 grid grid-cols-7 gap-1 text-center text-xs text-charcoal/60">{["S", "M", "T", "W", "T", "F", "S"].map((d, i) => <span key={i}>{d}</span>)}</div>
          <div className="mt-1 grid grid-cols-7 gap-1">
            {cells.map((d, i) => d === 0 ? <span key={i} /> : (
              <button key={i} type="button" onClick={() => { emit(view.y, view.m, d); if (!withTime) setOpen(false); }}
                className={`grid h-9 place-items-center rounded-full text-sm hover:bg-stone/25 ${sel && sel.y === view.y && sel.m === view.m && sel.d === d ? "bg-sage text-ivory hover:bg-sage" : ""} ${today.getFullYear() === view.y && today.getMonth() === view.m && today.getDate() === d ? "ring-1 ring-bronze" : ""}`}>{d}</button>
            ))}
          </div>
          {withTime && (
            <div className="mt-3 flex items-center justify-center gap-3 border-t border-stone/50 pt-3">
              <button type="button" className={step} aria-label="Earlier hour" onClick={() => sel && emit(sel.y, sel.m, sel.d, (sel.h + 23) % 24)}>−</button>
              <span className="font-serif text-xl">{pad(sel?.h ?? 0)}</span>
              <button type="button" className={step} aria-label="Later hour" onClick={() => sel && emit(sel.y, sel.m, sel.d, (sel.h + 1) % 24)}>+</button>
              <span>:</span>
              <button type="button" className={step} aria-label="Earlier minutes" onClick={() => sel && emit(sel.y, sel.m, sel.d, sel.h, (sel.mi + 55) % 60)}>−</button>
              <span className="font-serif text-xl">{pad(sel?.mi ?? 0)}</span>
              <button type="button" className={step} aria-label="Later minutes" onClick={() => sel && emit(sel.y, sel.m, sel.d, sel.h, (sel.mi + 5) % 60)}>+</button>
            </div>
          )}
          <div className="mt-3 flex justify-between">
            <button type="button" className="min-h-[36px] px-2 text-sm underline underline-offset-4" onClick={() => { onChange?.({ target: { value: "" } }); setOpen(false); }}>Clear</button>
            <button type="button" className="min-h-[36px] px-2 text-sm underline underline-offset-4" onClick={() => withTime ? setOpen(false) : (emit(today.getFullYear(), today.getMonth(), today.getDate()), setOpen(false))}>{withTime ? "Done" : "Today"}</button>
          </div>
        </div></Float>
      )}
    </>
  );
}
