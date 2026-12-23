"use client";
import { Loader } from "@/components/Loader";
import { useCallback, useEffect, useState } from "react";
import { signInWithGoogle } from "@/lib/supabase";
import { db } from "@/lib/api";
import { env } from "@/lib/env";
import { useSession } from "@/lib/session";
import { rupees } from "@/lib/money";
import { checkoutLaunch } from "@/lib/api";
import { CheckoutPanel } from "@/components/CheckoutPanel";
import { Flacon } from "@/components/Flacon";
import { skuTheme, themeOf } from "@/lib/skuTheme";
import { Photo } from "@/components/ProductImage";
import { imagesOf } from "@/lib/media";
import { HeroPicture } from "@/components/home/flagship/HeroPicture";
import { HERO } from "@/lib/hero";
import { PlaceClocks } from "@/components/journey/PlaceClocks";
import { Batch } from "@/components/launch/Batch";

interface State { code: string; name: string; status: string; capacity: number; allocated: number; held: number; remaining: number }
interface Item { sku: string; product_name: string; family: string; region_name: string; story: string | null; size_ml: number; launch_price_paise: number; regular_price_paise: number; in_stock: boolean; images?: unknown }

export default function LaunchPage() {
  const { session } = useSession();
  const code = env.currentLaunch;
  const [st, setSt] = useState<State | null | undefined>(undefined);
  const [items, setItems] = useState<Item[]>([]);
  const [pick, setPick] = useState<string | null>(null);
  const [holdUntil, setHoldUntil] = useState<Date | null>(null);
  const [left, setLeft] = useState(0);
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    const [s, c] = await Promise.all([db.rpc("public_launch_state", { p_code: code }), db.rpc("launch_catalogue", { p_code: code })]);
    setSt(((s.data as State[]) ?? [])[0] ?? null); setItems((c.data as Item[]) ?? []);
  }, [code]);
  useEffect(() => { void load(); const t = setInterval(load, 10000); return () => clearInterval(t); }, [load]);
  useEffect(() => {
    if (!holdUntil) return;
    const t = setInterval(() => { const s = Math.max(0, Math.floor((holdUntil.getTime() - Date.now()) / 1000)); setLeft(s); if (s === 0) { setHoldUntil(null); setPick(null); setErr("Your hold on a place has expired. You can try again if places remain."); void load(); } }, 1000);
    return () => clearInterval(t);
  }, [holdUntil, load]);

  async function reserve(sku: string) {
    setErr(null); setBusy(true);
    const { data, error } = await db.rpc("my_reserve_launch_slot", { p_code: code });
    setBusy(false);
    const r = ((data as { r_result: string; r_expires_at: string }[]) ?? [])[0];
    if (error || !r) return setErr("Could not reserve a place. Please try again.");
    if (r.r_result === "reserved" && r.r_expires_at) { setPick(sku); const d = new Date(r.r_expires_at); setHoldUntil(d); setLeft(Math.max(0, Math.floor((d.getTime() - Date.now()) / 1000))); void load(); return; }
    const text: Record<string, string> = { full: "Fully Allocated", closed: "Fully Allocated", existing: "You already hold a place in this launch.", not_found: "This launch is not open." };
    setErr(text[r.r_result] ?? "This launch is not available right now."); void load();
  }

  if (st === undefined) return <Loader />;
  if (st === null || st.status === "draft") return <section className="wrap py-16"><h1 className="text-4xl">Launch</h1><p className="mt-6 text-charcoal/70">Our first launch opens soon.</p></section>;
  const open = st.status === "preorder_active";
  const STATUS_TEXT: Record<string, string> = {
    pending_approval: "This launch opens soon.", paused: "This launch is paused for a moment. Please check back shortly.",
    post_launch_review: "Pre-orders have ended. Thank you.", published_in_shop: "This launch has ended. Its fragrances are now in the shop.",
    completed: "This launch has ended. Thank you.", postponed: "This launch has been postponed. We will share the new date.",
    cancelled: "This launch has been cancelled.", archived: "This launch has ended.",
  };
  const full = st.remaining <= 0 && st.held === 0 && st.allocated >= st.capacity;
  const mins = String(Math.floor(left / 60)).padStart(2, "0"), secs = String(left % 60).padStart(2, "0");

  return (
    <>
    <header className="dark-surface relative isolate -mt-[66px] flex min-h-[64svh] items-end overflow-hidden text-ivory sm:-mt-[74px] sm:min-h-[72svh]">
      {HERO && <HeroPicture hero={HERO} className="place-drift" />}
      <div aria-hidden className="hero-scrim absolute inset-0 -z-[1]" /><div aria-hidden className="grain" />
      <div className="wrap relative flex w-full flex-wrap items-end justify-between gap-6 pb-24 pt-32 sm:pb-28">
        <div><p className="hero-in font-serif text-xl text-ivory/85">Pre-order launch</p><h1 className="hero-in hero-in-2 mt-2 text-5xl sm:text-8xl">{st.name}</h1></div>
        <PlaceClocks className="hero-in hero-in-3" />
      </div>
    </header>
    <section className="wrap cq -mt-14 pb-20 sm:-mt-16"><div className="dark-surface paper ticket relative bg-ivory p-5 text-charcoal sm:p-10">
      <Batch capacity={st.capacity} allocated={st.allocated} held={st.held} />
      {st.held > 0 && <p className="mt-3 text-sm text-charcoal/70">{st.held} {st.held > 1 ? "places are" : "place is"} held by customers who are paying now. They may open up again.</p>}
      {(full || st.status === "closed") && <p className="mt-8 text-2xl font-serif">Fully Allocated</p>}
      {!open && !full && st.status !== "closed" && <p className="mt-8 text-charcoal/70">{STATUS_TEXT[st.status] ?? "This launch is not open right now."}</p>}
      {err && <p role="alert" className="mt-6 text-danger">{err}</p>}
      {holdUntil && <p className="mt-6 text-lg" role="timer">Your place is held for {mins}:{secs}</p>}

      {open && !full && !pick && (
        <div className="cq-grid mt-10 grid grid-cols-1 gap-6">
          {items.map((i) => (
            <article key={i.sku} className={`overflow-hidden border border-charcoal/15 bg-white ${skuTheme(i.sku.replace(/-\d+ML$/i, ""))}`}>
              <div aria-hidden className="h-2" style={{ background: "rgb(var(--s-wash))" }} />
              <div className="p-6">
              {imagesOf(i.images)[0]
                ? <div className="mb-4 aspect-[4/5] overflow-hidden rounded-2xl bg-stone/20"><Photo image={imagesOf(i.images)[0]} /></div>
                : <Flacon tone={i.region_name === "Japan" ? "bronze" : "sage"} label={i.product_name.split(" ")[0]} className="mb-4" />}
              <p className="flex items-center gap-2 text-sm text-charcoal/75"><i aria-hidden className="block size-2.5 rounded-full" style={{ background: "rgb(var(--s-wash))" }} />{i.region_name}</p>
              <h2 className="mt-1 text-3xl">{i.product_name}</h2>
              <p className="text-sm text-charcoal/70">{i.family} · {i.size_ml} ml</p>
              {i.story && <p className="mt-3 text-sm">{i.story}</p>}
              <p className="mt-4 text-xl">{rupees(i.launch_price_paise)} <span className="text-sm text-charcoal/70 line-through">{rupees(i.regular_price_paise)}</span></p>
              <div className="hinge-safe mt-4">
                {!session ? <button className="btn" onClick={() => signInWithGoogle()}>Sign in to reserve</button>
                  : <button className="btn" disabled={busy || !i.in_stock} onClick={() => reserve(i.sku)}>{i.in_stock ? "Reserve my place" : "Out of stock"}</button>}
              </div>
              </div>
            </article>
          ))}
        </div>
      )}
      {pick && holdUntil && <div className="mt-10"><CheckoutPanel theme={themeOf({ sku: pick })} backLabel="Back" start={(a) => checkoutLaunch(code, pick, a)} onCancel={() => { setPick(null); setHoldUntil(null); }} /></div>}
    </div></section>
    <section className="dark-surface relative isolate flex min-h-[60vh] items-center overflow-hidden text-ivory">
      <div aria-hidden className="absolute inset-0 -z-[1] tone-kerala" /><div aria-hidden className="grain" />
      <div className="wrap relative py-24 text-center">
        <span aria-hidden className="mx-auto mb-8 block h-px w-16 bg-bronze" />
        <p className="mx-auto max-w-3xl font-serif text-4xl sm:text-6xl">Keralam and Japan. Two places, two fragrances.</p>
      </div>
    </section>
    </>
  );
}
