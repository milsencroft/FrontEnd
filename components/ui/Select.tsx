"use client";
import { Children, Fragment, isValidElement, useEffect, useId, useMemo, useRef, useState } from "react";
import type { ReactElement, ReactNode } from "react";
import { Float } from "./Float";

interface Opt { value: string; label: string; disabled?: boolean }

function collect(children: ReactNode, out: Opt[] = []): Opt[] {
  Children.forEach(children, (c) => {
    if (!isValidElement(c)) return;
    const el = c as ReactElement<{ value?: string | number; children?: ReactNode; disabled?: boolean }>;
    if (el.type === Fragment) { collect(el.props.children, out); return; }
    if (el.type === "option") {
      const label = Children.toArray(el.props.children).join("");
      out.push({ value: el.props.value !== undefined ? String(el.props.value) : label, label, disabled: el.props.disabled });
    }
  });
  return out;
}

type Props = {
  id?: string; className?: string; value?: string | number; disabled?: boolean; required?: boolean;
  "aria-label"?: string; onChange?: (e: { target: { value: string }; currentTarget: { value: string } }) => void; children?: ReactNode;
};

/**
 * Our own drop-down, a drop-in for <select>: same props, same <option> children, same onChange(e.target.value).
 * No browser menu is ever shown. Opens as a list under the field, works by touch and keyboard.
 */
export function Select({ id, className = "", value, disabled, onChange, children, ...rest }: Props) {
  const opts = useMemo(() => collect(children), [children]);
  const auto = useId(); const uid = id ?? auto;
  const [open, setOpen] = useState(false); const [active, setActive] = useState(0);
  const [box, setBox] = useState<{ left: number; top: number; width: number; up: boolean } | null>(null);
  const btn = useRef<HTMLButtonElement>(null); const list = useRef<HTMLUListElement>(null);
  const cur = opts.findIndex((o) => o.value === String(value ?? ""));
  const shown = cur >= 0 ? opts[cur].label : (opts[0]?.label ?? "");

  const show = () => {
    if (disabled || !btn.current) return;
    const r = btn.current.getBoundingClientRect();
    const up = window.innerHeight - r.bottom < 260 && r.top > window.innerHeight - r.bottom;
    setBox({ left: r.left, top: up ? r.top : r.bottom, width: r.width, up });
    setActive(Math.max(0, cur)); setOpen(true);
  };
  const pick = (i: number) => {
    const o = opts[i]; if (!o || o.disabled) return;
    setOpen(false); btn.current?.focus();
    if (o.value !== String(value ?? "")) onChange?.({ target: { value: o.value }, currentTarget: { value: o.value } });
  };
  useEffect(() => {
    if (!open) return;
    const away = (e: Event) => { if (!list.current?.contains(e.target as Node) && !btn.current?.contains(e.target as Node)) setOpen(false); };
    const close = () => setOpen(false);
    const onScroll = (e: Event) => { if (!list.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("pointerdown", away, true); window.addEventListener("resize", close); window.addEventListener("scroll", onScroll, true);
    return () => { document.removeEventListener("pointerdown", away, true); window.removeEventListener("resize", close); window.removeEventListener("scroll", onScroll, true); };
  }, [open]);
  useEffect(() => { if (open) list.current?.querySelector<HTMLElement>('[data-active="true"]')?.scrollIntoView({ block: "nearest" }); }, [open, active]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") { if (open) { e.preventDefault(); setOpen(false); } return; }
    if (e.key === "Tab") { setOpen(false); return; }
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault(); if (!open) return show();
      setActive((a) => Math.min(opts.length - 1, Math.max(0, a + (e.key === "ArrowDown" ? 1 : -1))));
    } else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); if (open) pick(active); else show(); }
  };

  return (
    <>
      <button type="button" id={uid} ref={btn} disabled={disabled} role="combobox" aria-haspopup="listbox" aria-expanded={open} aria-controls={`${uid}-list`}
        aria-label={rest["aria-label"]} onClick={() => (open ? setOpen(false) : show())} onKeyDown={onKey}
        className={`field cs-trigger flex items-center justify-between gap-3 text-left ${className}`}>
        <span className="truncate">{shown}</span>
        <svg aria-hidden width="12" height="12" viewBox="0 0 12 12" className={`shrink-0 transition-transform ${open ? "rotate-180" : ""}`}><path d="M2 4.5 6 8.5 10 4.5" fill="none" stroke="currentColor" strokeWidth="1.2" /></svg>
      </button>
      {open && box && (
        <Float anchor={btn}><ul ref={list} id={`${uid}-list`} role="listbox" className="cs-list"
          style={{ left: box.left, minWidth: box.width, ...(box.up ? { bottom: window.innerHeight - box.top + 4 } : { top: box.top + 4 }) }}>
          {opts.map((o, i) => (
            <li key={o.value + i} role="option" aria-selected={i === cur} aria-disabled={o.disabled} data-active={i === active}
              onPointerEnter={() => setActive(i)} onClick={() => pick(i)} className="cs-opt">{o.label}</li>
          ))}
        </ul></Float>
      )}
    </>
  );
}
