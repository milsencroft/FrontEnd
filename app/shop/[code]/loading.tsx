"use client";
import { useParams } from "next/navigation";
import { ThemedLoader } from "@/components/ThemedLoader";

/** Shown the moment a fragrance is chosen, in that fragrance's colours, until its page is ready. */
export default function Loading() {
  const params = useParams<{ code: string }>();
  return <ThemedLoader code={params?.code} />;
}
