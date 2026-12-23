"use client";
import { ShopLink } from "@/components/ShopLink";
import { Stepper } from "@/components/ui/Stepper";
import { PassHead } from "@/components/journey/PassHead";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/lib/cart";
import { useSession } from "@/lib/session";
import { signInWithGoogle } from "@/lib/supabase";
import { checkoutRetail } from "@/lib/api";
import { rupees } from "@/lib/money";
import { CheckoutPanel } from "@/components/CheckoutPanel";
import { PaymentResult } from "@/components/PaymentResult";
import { productCodeOf, themeOf } from "@/lib/skuTheme";

export default function Cart() {
  const { cart, loading, setQty, remove, clear, error, notice } = useCart();
  const { session } = useSession();
  const [coupon, setCoupon] = useState(""); const [paying, setPaying] = useState(false);
  const [done, setDone] = useState<{ no: string | null; theme: string } | null>(null);
  const lines = cart.lines;
  // Success is shown here, not inside the payment panel: paying empties the cart, which removes the panel.
  if (done) return <PaymentResult kind="success" theme={done.theme} orderNo={done.no} />;
  if (loading) return <><PassHead title="Cart" /><section className="wrap py-16"><p>Loading your cart…</p></section></>;
  if (lines.length === 0) return <><PassHead title="Cart" /><section className="wrap py-16"><p className="text-lg">Your cart is empty.</p><ShopLink className="btn mt-8" fallback={<Link className="btn mt-8" href="/">Back home</Link>}>Shop</ShopLink></section></>;
  const unavailable = lines.some((l) => !l.ok);
  const ref = (l: (typeof lines)[number]) => (l.sku ? { sku: l.sku } : { bundle: l.bundle! });

  return (
    <>
    <PassHead title="Cart" />
    <section className="wrap -mt-8 pb-20 sm:-mt-10"><div className="dark-surface paper ticket relative bg-ivory p-5 text-charcoal sm:p-10">
      <ul className="divide-y divide-stone/60 border-y border-stone/60">
        {lines.map((l) => { const key = `${l.sku ?? ""}${l.bundle ?? ""}`; return (
          <li key={key} className={`sku-row flex flex-wrap items-center justify-between gap-4 py-5 ${themeOf({ sku: l.sku })}`}>
            <div><p className="font-serif text-2xl">{l.sku ? <Link className="hover:underline underline-offset-4" href={`/shop/${productCodeOf(l.sku)}`}>{l.name ?? "Item"}</Link> : (l.name ?? "Item no longer available")}</p>{l.unit_paise != null && <p className="text-sm text-charcoal/70">{rupees(l.unit_paise)} each{l.ok ? "" : " · out of stock"}</p>}</div>
            <div className="flex items-center gap-3">
              <Stepper value={l.qty} max={Math.max(l.qty, Math.min(5, l.max_qty))} onChange={(n) => void setQty(ref(l), n)} />
              <button className="min-h-[44px] px-2 text-sm underline underline-offset-4" onClick={() => void remove(ref(l))}>Remove</button>
            </div>
          </li>); })}
      </ul>
      {error && <p role="alert" className="mt-4 text-danger">{error}</p>}
      {notice && <p role="status" className="mt-4 text-sm">{notice}</p>}
      <div className="mt-6 flex items-baseline justify-between gap-4 border-b border-stone/60 pb-4"><p className="text-lg">Subtotal ({cart.count} {cart.count === 1 ? "item" : "items"})</p><p className="font-serif text-3xl">{rupees(cart.subtotal_paise)}</p></div>
      {(cart.offer_discount_paise ?? 0) > 0 && <>
        <div className="mt-3 flex items-baseline justify-between gap-4"><p className="text-sm">Offer applied: {(cart.offer_labels ?? []).join(", ")}</p><p className="text-lg text-sage">−{rupees(cart.offer_discount_paise!)}</p></div>
        <div className="mt-2 flex items-baseline justify-between gap-4 border-b border-stone/60 pb-4"><p className="text-lg">After offers</p><p className="font-serif text-3xl">{rupees(cart.after_offers_paise ?? cart.subtotal_paise)}</p></div>
        {cart.offers_block_coupon && <p className="mt-2 text-sm text-charcoal/70">Discount codes cannot be added to this offer.</p>}</>}
      <p className="mt-4 text-sm text-charcoal/70">Discounts, shipping, tax and the final total are calculated securely when you continue to payment.</p>
      {!paying && (
        <div className="mt-8 flex flex-wrap items-end gap-4">
          <div><label className="label" htmlFor="cp">Coupon code</label><input id="cp" className="field w-56" value={coupon} onChange={(e) => setCoupon(e.target.value)} /></div>
          {session ? <button className="btn" disabled={unavailable} onClick={() => setPaying(true)}>Continue to payment</button> : <button className="btn" onClick={() => signInWithGoogle()}>Sign in to continue</button>}
          <button className="btn-ghost" onClick={() => void clear()}>Clear cart</button>
        </div>
      )}
      {unavailable && <p role="alert" className="mt-4 text-danger">Remove unavailable items to continue.</p>}
      {paying && <div className="mt-10"><CheckoutPanel theme={themeOf({ sku: lines[0]?.sku })} backLabel="Back to cart" start={(a) => checkoutRetail(a, coupon.trim() || undefined)} onCancel={() => setPaying(false)} onPaid={(no) => { setDone({ no, theme: themeOf({ sku: lines[0]?.sku }) }); void clear(); }} /></div>}
    </div></section>
    </>
  );
}
