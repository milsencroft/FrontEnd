import { pageMetadata } from "@/lib/seo/metadata";
import { FindClient } from "./FindClient";

export const metadata = pageMetadata({
  title: "Find your fragrance", path: "/find",
  description: "Three questions to find the Milsen & Croft fragrance that suits the place you want to be.",
});
export default function Find() { return <FindClient />; }
