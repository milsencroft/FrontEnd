"use client";
import { useEffect, useState } from "react";

/** Replaces the browser's own "please fill out this field" bubble with a message in our style. */
export function FieldNotice() {
  const [msg, setMsg] = useState<string | null>(null);
  useEffect(() => {
    let t = 0;
    const onInvalid = (e: Event) => {
      e.preventDefault();
      const el = e.target as HTMLInputElement;
      const label = (el.id && document.querySelector(`label[for="${CSS.escape(el.id)}"]`)?.textContent) || el.getAttribute("aria-label") || el.name || "this field";
      setMsg(`Please complete: ${label.trim().replace(/\s*\(.*\)$/, "")}`);
      window.clearTimeout(t); t = window.setTimeout(() => setMsg(null), 4000);
      if (document.activeElement !== el) el.focus?.();
    };
    document.addEventListener("invalid", onInvalid, true);
    return () => { document.removeEventListener("invalid", onInvalid, true); window.clearTimeout(t); };
  }, []);
  if (!msg) return null;
  return <div role="alert" className="cs-toast">{msg}</div>;
}
