"use client";
import { useState } from "react";
import { db } from "@/lib/api";

const ERR: Record<string, string> = {
  invalid_email: "Enter a valid email address.",
  rate_limited: "Too many attempts. Please try again later.",
};

export function NewsletterForm({ onDark = false }: { onDark?: boolean }) {
  const [email, setEmail] = useState(""); const [busy, setBusy] = useState(false); const [msg, setMsg] = useState<string | null>(null); const [done, setDone] = useState(false);
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setMsg(null);
    const { error } = await db.rpc("newsletter_subscribe", { p_email: email, p_source: "footer" });
    setBusy(false);
    if (error) { setMsg(ERR[error.message] ?? "Could not subscribe. Please try again."); return; }
    setDone(true); setEmail("");
  }
  if (done) return <p role="status" className={`text-sm ${onDark ? "text-ivory" : ""}`}>Thank you. You are on the list.</p>;
  return (
    <form onSubmit={submit} className="grid max-w-md grid-cols-[minmax(0,1fr)] gap-2" aria-label="Newsletter">
      <label htmlFor="nl-email" className="text-sm">News from the house, now and then</label>
      <div className="flex gap-2">
        <input id="nl-email" type="email" required autoComplete="email" className={onDark ? "min-h-[48px] min-w-0 flex-1 border border-ivory/50 bg-transparent px-4 text-ivory placeholder:text-ivory/50 focus:border-ivory" : "field min-w-0 flex-1"} value={email} onChange={(e) => setEmail(e.target.value)} />
        <button className={onDark ? "btn-light" : "btn"} disabled={busy}>Subscribe</button>
      </div>
      <p className={`text-xs ${onDark ? "text-ivory/70" : "text-charcoal/70"}`}>By subscribing you agree to receive occasional news from Milsen &amp; Croft. You can unsubscribe at any time.</p>
      {msg && <p role="alert" className={`text-sm ${onDark ? "text-ivory" : ""}`}>{msg}</p>}
    </form>
  );
}
