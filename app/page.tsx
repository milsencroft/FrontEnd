import { ShopLink } from "@/components/ShopLink";
import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { organizationLd, websiteLd } from "@/lib/seo/jsonld";
import { pageMetadata } from "@/lib/seo/metadata";
import { SITE_NAME, TAGLINE } from "@/lib/site";
import { PlaceHero } from "@/components/PlaceHero";
import { LaunchBand } from "@/components/LaunchBand";
import Link from "next/link";
import { Split } from "@/components/Split";
import { Marquee } from "@/components/Marquee";
import { Chapters } from "@/components/home/Chapters";
import { Lantern } from "@/components/home/Lantern";
import { PlaceTide } from "@/components/home/PlaceTide";
import { Journey } from "@/components/home/Journey";
import { WordReveal } from "@/components/home/WordReveal";
import { SocietyTrack } from "@/components/home/SocietyTrack";

export const metadata: Metadata = pageMetadata({
  title: `${SITE_NAME} | ${TAGLINE}`, absoluteTitle: true, path: "/",
  description: "An independent fragrance house in Keralam, India. Each fragrance begins with a place and is made in a limited run. Our first two: Pulari, from Keralam, and Reimei, from Japan.",
});

export default function Home() {
  return (
    <>
      <JsonLd data={[organizationLd(), websiteLd()]} />
      <PlaceHero />
      <WordReveal text="Two places. Two fragrances. Made in small numbers." />
      <Marquee items={["Keralam", "Japan", "Pulari", "Reimei", "Monsoon", "Dawn mist"]} />
      <Journey />
      <PlaceTide />
      <Lantern />
      <Chapters />
      <LaunchBand />
      <SocietyTrack />
      <section className="dark-surface relative isolate overflow-hidden text-ivory"><div aria-hidden className="absolute inset-0 -z-[1] tone-kerala" /><div aria-hidden className="grain" /><div className="wrap py-24 text-center sm:py-32"><span aria-hidden className="mx-auto mb-8 block h-px w-16 bg-bronze" />
        <Split className="mx-auto max-w-3xl text-4xl sm:text-6xl" text="Milsen & Croft is a fragrance house in Keralam." />
        <p className="mx-auto mt-6 text-lg text-ivory/80">Each release begins with a place and is made in a limited run.</p>
        <ShopLink className="btn-light mt-10" fallback={<Link href="/society" className="btn-light mt-10">Join the Society</Link>}>Shop the collection</ShopLink>
      </div></section>
    </>
  );
}
