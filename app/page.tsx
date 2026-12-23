import { ShopLink } from "@/components/ShopLink";
import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { organizationLd, websiteLd } from "@/lib/seo/jsonld";
import { pageMetadata } from "@/lib/seo/metadata";
import { SITE_NAME, TAGLINE } from "@/lib/site";
import { Hero } from "@/components/home/flagship/Hero";
import { JapanPanel } from "@/components/home/flagship/JapanPanel";
import { Places } from "@/components/home/flagship/Places";
import { Limited } from "@/components/home/flagship/Limited";
import { Circles } from "@/components/home/flagship/Circles";
import { Stories } from "@/components/home/flagship/Stories";
import { Closing } from "@/components/home/flagship/Closing";
import Link from "next/link";

export const metadata: Metadata = pageMetadata({
  title: `${SITE_NAME} | ${TAGLINE}`, absoluteTitle: true, path: "/",
  description: "An independent fragrance house in Keralam, India. Each fragrance begins with a place and is made in a limited run. Our first two: Pulari, from Keralam, and Reimei, from Japan.",
});

export default function Home() {
  return (
    <>
      <JsonLd data={[organizationLd(), websiteLd()]} />
      <Hero />
      <JapanPanel />
      <section id="begins" aria-labelledby="begins-h" className="wrap scroll-mt-20 py-20 sm:py-28">
        <span aria-hidden className="mb-8 block h-px w-16 bg-bronze" />
        <div className="grid gap-10 lg:grid-cols-12">
          <h2 id="begins-h" className="text-4xl leading-[1.08] sm:text-6xl lg:col-span-6">Every fragrance begins somewhere.</h2>
          <div className="grid max-w-md gap-5 text-charcoal/85 lg:col-span-4 lg:col-start-9">
            <p>Milsen &amp; Croft is an independent fragrance house based in Keralam. We explore the character, atmosphere and identity of extraordinary places, and give each one a fragrance.</p>
            <p>Our first collection pairs two places: Keralam and Japan. Pulari is from Keralam. Reimei is from Japan.</p>
          </div>
        </div>
      </section>
      <Places />
      <section aria-labelledby="begins-place" className="wrap py-20 sm:py-32">
        <span aria-hidden className="mb-8 block h-px w-16 bg-bronze" />
        <h2 id="begins-place" className="max-w-4xl font-serif text-4xl leading-[1.08] sm:text-6xl">It begins with a place.</h2>
        <div className="mt-10 grid max-w-md gap-5 text-charcoal/85 lg:ml-[50%]">
          <p>Pulari is the first monsoon rain of Keralam. Reimei is the dawn mist over the tea gardens of Kyoto. Each fragrance starts with a place, not a formula.</p>
          <p>Fresh means the freshness of a real place, not detergent, soap or laundry.</p>
          <Link href="/philosophy" className="mt-2 inline-flex min-h-[48px] items-center border-b border-charcoal/60 pb-1 text-xs font-medium uppercase tracking-[0.22em] hover:border-charcoal">Our philosophy</Link>
        </div>
      </section>
      <Limited />
      <Circles />
      <Stories />
      <Closing />
    </>
  );
}
