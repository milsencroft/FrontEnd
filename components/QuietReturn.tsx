"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { ThemedLoader } from "@/components/ThemedLoader";
import { Loader } from "@/components/Loader";

/** Instead of telling a visitor something is missing or broken: keep the loading screen up, then take them back. */
export function QuietReturn({ to = "/shop", code }: { to?: string; code?: string }) {
  const router = useRouter();
  useEffect(() => { const t = window.setTimeout(() => router.replace(to), 2500); return () => window.clearTimeout(t); }, [router, to]);
  return code ? <ThemedLoader code={code} /> : <div className="min-h-[70vh] grid place-items-center"><Loader /></div>;
}
