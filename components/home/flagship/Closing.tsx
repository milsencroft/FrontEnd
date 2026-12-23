import Link from "next/link";
import { NewsletterForm } from "@/components/NewsletterForm";
import { ShopLink } from "@/components/ShopLink";

/** The close: one sentence about the house, the newsletter, and where to go next. */
export function Closing() {
  return (
    <section aria-labelledby="close" className="dark-surface relative isolate overflow-hidden bg-kerala text-ivory">
      <div aria-hidden className="absolute inset-0 -z-[1] tone-kerala" />
      <div className="wrap grid grid-cols-1 gap-12 py-20 sm:py-28 lg:grid-cols-12 lg:items-end">
        <div className="min-w-0 lg:col-span-6">
          <h2 id="close" className="text-3xl sm:text-5xl">Milsen &amp; Croft is a fragrance house in Keralam.</h2>
          <p className="mt-5 max-w-md text-ivory/85">Each release begins with a place and is made in a limited run.</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <ShopLink className="btn-light" fallback={<Link href="/society" className="btn-light">Join the Society</Link>}>Shop the collection</ShopLink>
            <Link href="/contact" className="inline-flex min-h-[48px] items-center border-b border-ivory/70 pb-1 text-xs font-medium uppercase tracking-[0.22em] hover:border-ivory">Contact</Link>
          </div>
        </div>
        <div className="min-w-0 lg:col-span-5 lg:col-start-8"><NewsletterForm onDark /></div>
      </div>
    </section>
  );
}
