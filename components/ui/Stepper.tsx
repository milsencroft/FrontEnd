"use client";
/** Quantity control: minus, number, plus. Nothing to open, nothing from the browser. */
export function Stepper({ value, min = 1, max, onChange, label = "Quantity", disabled = false }: { value: number; min?: number; max: number; onChange: (n: number) => void; label?: string; disabled?: boolean }) {
  const btn = "grid h-11 w-11 place-items-center text-xl leading-none transition-colors hover:bg-stone/20 disabled:opacity-35 disabled:hover:bg-transparent";
  return (
    <div role="group" aria-label={label} className="inline-flex items-center rounded-full border border-stone/70">
      <button type="button" className={`${btn} rounded-l-full`} aria-label="Decrease quantity" disabled={disabled || value <= min} onClick={() => onChange(Math.max(min, value - 1))}>−</button>
      <output aria-live="polite" className="min-w-8 text-center font-serif text-xl">{value}</output>
      <button type="button" className={`${btn} rounded-r-full`} aria-label="Increase quantity" disabled={disabled || value >= max} onClick={() => onChange(Math.min(max, value + 1))}>+</button>
    </div>
  );
}
