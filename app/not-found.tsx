import type { Metadata } from "next";
import { NOINDEX } from "@/lib/seo/metadata";
import { QuietReturn } from "@/components/QuietReturn";

export const metadata: Metadata = { title: "Milsen & Croft", robots: NOINDEX };

// A visitor never sees "not found": the loading screen shows and they are taken to the shop.
export default function NotFound() {
  return <QuietReturn to="/shop" />;
}
