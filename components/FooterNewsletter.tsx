"use client";
import { usePathname } from "next/navigation";
import { NewsletterForm } from "./NewsletterForm";

/** The home page has its own newsletter section, so the footer's copy is skipped there. */
export function FooterNewsletter() {
  return usePathname() === "/" ? null : <div className="wrap mb-8"><NewsletterForm /></div>;
}
