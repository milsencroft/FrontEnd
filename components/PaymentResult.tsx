"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";

type Kind = "success" | "failed" | "waiting";
const SPARKS = Array.from({ length: 20 }, (_, i) => {
  const a = (i / 20) * Math.PI * 2 + (i % 2) * 0.2, r = 90 + (i % 5) * 28;
  return { "--x": `${Math.round(Math.cos(a) * r)}px`, "--y": `${Math.round(Math.sin(a) * r - 30)}px`, "--d": `${(1.15 + (i % 7) * 0.09).toFixed(2)}s` } as React.CSSProperties;
});

/**
 * Full-screen moment after payment. `theme` is a class from skuTheme so the colours follow the fragrance or region bought.
 * Success is only ever shown after the backend has confirmed the payment; failure keeps the cart exactly as it was.
 */
export function PaymentResult({ kind, theme = "", orderNo, message, onRetry, onBack, backLabel = "Back to cart" }: {
  kind: Kind; theme?: string; orderNo?: string | null; message?: string | null; onRetry?: () => void; onBack?: () => void; backLabel?: string;
}) {
  const primary = useRef<HTMLElement>(null);
  useEffect(() => { primary.current?.focus(); const prev = document.body.style.overflow; document.body.style.overflow = "hidden"; return () => { document.body.style.overflow = prev; }; }, []);
  const ok = kind === "success", bad = kind === "failed";
  return (
    <div className={`pr ${theme} ${bad ? "pr-fail" : ""} ${kind === "waiting" ? "pr-wait" : ""}`} role="dialog" aria-modal="true" aria-labelledby="pr-title">
      <div className="pr-card" role={bad ? "alert" : "status"}>
        {ok && <div aria-hidden className="pr-sparks">{SPARKS.map((s, i) => <i key={i} style={s} />)}</div>}
        <svg aria-hidden viewBox="-6 -6 112 112" className="pr-ring">
          {ok && <circle className="pr-halo" cx="50" cy="50" r="54" />}
          <circle cx="50" cy="50" r="48" />
          {ok && <path d="M33 52 L46 65 L69 38" />}
          {bad && <path d="M38 38 L62 62 M62 38 L38 62" style={{ animation: "pr-draw .6s ease 1.2s forwards" }} />}
        </svg>
        {orderNo && ok && <p className="pr-no">Order {orderNo}</p>}
        <h2 id="pr-title" className="pr-title">{ok ? "Thank you" : bad ? "Payment did not go through" : "Confirming your payment"}</h2>
        <span aria-hidden className="pr-rule" />
        <p className="pr-sub">
          {ok ? "Your order is confirmed and your fragrance is being prepared. A confirmation will follow, and you can watch every step in your account."
            : bad ? (message ?? "Nothing has been charged for this attempt. Your cart is exactly as you left it, so you can try again.")
            : (message ?? "This is taking a little longer than usual. Please do not pay again: you will not be charged twice. Your order will appear in your account.")}
        </p>
        <div className="pr-actions">
          {ok && <><Link ref={primary as React.Ref<HTMLAnchorElement>} href="/account" className="btn-light">View my order</Link><Link href="/shop" className="btn-ghost">Continue exploring</Link></>}
          {bad && <>{onRetry && <button ref={primary as React.Ref<HTMLButtonElement>} type="button" className="btn-light" onClick={onRetry}>Try again</button>}{onBack && <button type="button" className="btn-ghost" onClick={onBack}>{backLabel}</button>}</>}
          {kind === "waiting" && <Link ref={primary as React.Ref<HTMLAnchorElement>} href="/account" className="btn-light">Check my orders</Link>}
        </div>
      </div>
    </div>
  );
}
