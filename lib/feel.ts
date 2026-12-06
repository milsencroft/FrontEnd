/** A short buzz on phones that support it. Silent elsewhere. */
export const haptic = (ms = 12) => { try { if (matchMedia("(prefers-reduced-motion: no-preference)").matches) navigator.vibrate?.(ms); } catch { /* not supported */ } };

/** A small glowing drop leaves `from`, flies to the Cart link in the header and makes it pulse. */
export function flyToCart(from: Element | null, colour = "var(--s-spark, 200 180 120)") {
  try {
    if (!from || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const to = Array.from(document.querySelectorAll<HTMLElement>('a[href="/cart"]')).find((a) => a.offsetParent !== null);
    if (!to) return;
    const a = from.getBoundingClientRect(), b = to.getBoundingClientRect();
    const orb = document.createElement("span");
    Object.assign(orb.style, { position: "fixed", left: `${a.left + a.width / 2 - 9}px`, top: `${a.top + a.height / 2 - 9}px`, width: "18px", height: "18px", borderRadius: "50%", zIndex: "95", pointerEvents: "none",
      background: `rgb(${colour})`, boxShadow: `0 0 18px 6px rgb(${colour} / .55)` });
    document.body.appendChild(orb);
    const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
    const fly = orb.animate([
      { transform: "translate(0,0) scale(1)", opacity: 1 },
      { transform: `translate(${dx * 0.5}px, ${dy * 0.5 - 90}px) scale(1.25)`, opacity: 1, offset: 0.45 },
      { transform: `translate(${dx}px, ${dy}px) scale(.3)`, opacity: 0.4 },
    ], { duration: 780, easing: "cubic-bezier(.5,0,.3,1)" });
    fly.onfinish = () => {
      orb.remove();
      to.animate([{ transform: "scale(1)" }, { transform: "scale(1.25)" }, { transform: "scale(1)" }], { duration: 420, easing: "ease-out" });
    };
  } catch { /* decoration only */ }
}
