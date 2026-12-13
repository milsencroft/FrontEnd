"use client";
import Link from "next/link";
import { Batch } from "@/components/launch/Batch";
import { useLaunch } from "@/lib/useLaunch";

/** Availability is shown only when the backend reports a live launch. Otherwise the section states the idea and shows no numbers. */
export function Limited() {
  const { state } = useLaunch();
  const live = !!state && ["preorder_active", "paused", "closed"].includes(state.status);
  const full = !!state && state.remaining <= 0 && state.held === 0 && state.allocated >= state.capacity;
  return (
    <section aria-labelledby="small-numbers" className="bg-bone/60">
      <div className="wrap grid gap-12 py-20 sm:py-28 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 id="small-numbers" className="text-3xl sm:text-5xl">Made in small numbers.</h2>
          <p className="mt-6 max-w-md text-charcoal/80">Every release is a limited run. A launch opens one pool of places, one place for each customer, and closes when the pool is allocated.</p>
          {live && <Link href="/launch" className="btn mt-8">{state!.status === "preorder_active" && !full ? "Reserve your place" : "View the launch"}</Link>}
        </div>
        {live && state && <div className="lg:col-span-6 lg:col-start-7"><p className="mb-3 font-serif text-xl">{state.name}</p><Batch capacity={state.capacity} allocated={state.allocated} held={state.held} /></div>}
      </div>
    </section>
  );
}
