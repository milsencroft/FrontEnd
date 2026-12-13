/**
 * The launch batch drawn as numbered places on a printed card, the way a small house numbers its bottles.
 * It only displays what the backend reports (allocated, held, capacity); it never decides anything.
 */
export function Batch({ capacity, allocated, held }: { capacity: number; allocated: number; held: number }) {
  const cells = Math.min(Math.max(capacity, 0), 300);
  const a = Math.min(allocated, cells), h = Math.min(held, Math.max(0, cells - a));
  return (
    <figure className="max-w-3xl border border-stone/70 bg-white p-4 sm:p-7" aria-live="polite">
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
        <p className="font-serif text-5xl leading-none tabular-nums sm:text-6xl">{allocated}<span className="text-charcoal/40"> / {capacity}</span></p>
        <figcaption className="text-sm text-charcoal/75">places taken, {Math.max(0, capacity - allocated)} remaining</figcaption>
      </div>
      <ol aria-hidden className="mt-6 grid gap-1 sm:gap-1.5" style={{ gridTemplateColumns: "repeat(10, minmax(0, 1fr))" }}>
        {Array.from({ length: cells }, (_, i) => {
          const taken = i < a, holding = !taken && i < a + h;
          return (
            <li key={i} className={`grid aspect-square place-items-center font-serif text-[10px] tabular-nums transition-colors duration-700 sm:text-xs ${taken ? "bg-charcoal text-ivory" : holding ? "border border-dashed border-bronze text-charcoal/70" : "border border-stone/70 text-charcoal/40"}`}>{String(i + 1).padStart(2, "0")}</li>
          );
        })}
      </ol>
      <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-xs text-charcoal/75">
        <li className="flex items-center gap-2"><i className="block size-3 bg-charcoal" />Taken</li>
        <li className="flex items-center gap-2"><i className="block size-3 border border-dashed border-bronze" />Held while someone pays</li>
        <li className="flex items-center gap-2"><i className="block size-3 border border-stone/70" />Open</li>
      </ul>
    </figure>
  );
}
