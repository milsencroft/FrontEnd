"use client";
import { useEffect } from "react";
import { Loader } from "@/components/Loader";

/** A page that fails to render never says so: the loading screen shows, the page is retried, and if it still fails the visitor goes back. */
export default function Error({ reset }: { error: Error; reset: () => void }) {
  useEffect(() => {
    const retry = window.setTimeout(reset, 2500);
    const back = window.setTimeout(() => { if (window.history.length > 1) window.history.back(); else window.location.assign("/"); }, 7000);
    return () => { window.clearTimeout(retry); window.clearTimeout(back); };
  }, [reset]);
  return <div className="grid min-h-[70vh] place-items-center"><Loader /></div>;
}
