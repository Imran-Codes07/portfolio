"use client";

import { useRef } from "react";
import { motion, useScroll } from "motion/react";
import PlacefyMockup from "./PlacefyMockup";

const TECH_PILLS = [
  "SUPABASE",
  "POSTGRESQL",
  "EDGE FUNCTIONS",
  "LOVABLE",
  "SWIFTUI",
];

const CLOSING_PILLS = [
  "Supabase",
  "PostgreSQL",
  "Edge Functions",
  "RPCs",
  "RLS",
  "Lovable",
  "SwiftUI",
];

const BEATS = [
  {
    eyebrow: "BEAT 01 / OVERVIEW",
    title: "Five user roles, one event platform.",
    body: "Placefy is a local event discovery and reservation platform serving consumers, business owners, quiz masters, festival organizers, and admins. Each role lives in the same database, sees a different surface of the product, and operates under the same rules.",
  },
  {
    eyebrow: "BEAT 02 / WRITE DISCIPLINE",
    title: "Zero direct table writes from the frontend.",
    body: "Every mutation goes through a Postgres RPC, no exceptions. The frontend reads tables freely, but state changes flow through a server-validated function layer where auth, business rules, and counters are enforced together. The result: every write is auditable, replayable, and impossible to bypass.",
  },
  {
    eyebrow: "BEAT 03 / RACE-SAFE STATE",
    title: "Atomic status guards on every transition.",
    body: "Reservations move through four statuses: pending, confirmed, cancelled, rejected. Every transition uses an equality check on the current status inside the RPC, so two concurrent requests cannot both flip the same row. The losing request fails cleanly, the winning one commits, and there is no state corruption to clean up.",
  },
  {
    eyebrow: "BEAT 04 / COUNTER SAFETY",
    title: "GREATEST(count - 1, 0).",
    body: "Denormalized counters power the listing pages, but concurrent reservation cancellations can race to decrement the same value. A GREATEST(count - 1, 0) guard keeps the count consistent under load and refuses to let it go negative, even when the world is misbehaving.",
  },
  {
    eyebrow: "BEAT 05 / SHARED API",
    title: "One Supabase API. Web and iOS clients.",
    body: "The Lovable-built web client and a SwiftUI iOS client coexist against the same Supabase backend. Because mutations are RPC-only and reads obey RLS, adding a new client surface meant documenting the API contract, not rewriting the rules. Working alongside an iOS collaborator on the SwiftUI app is the second proof point that the architecture holds.",
  },
];

export default function PlacefyCase() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start start", "end end"],
  });

  return (
    <section
      id="placefy"
      aria-labelledby="placefy-heading"
      className="relative w-full"
    >
      <div className="section-pad mx-auto w-full max-w-7xl px-6">
        <div className="flex flex-col gap-6">
          <span className="font-mono text-eyebrow uppercase tracking-wide text-text-muted">
            05 / FEATURED WORK
          </span>
          <h2
            id="placefy-heading"
            className="font-sans text-section font-medium tracking-tighter text-text-primary"
          >
            Placefy
            <span className="font-display-italic text-accent">.</span>
          </h2>
          <p className="max-w-2xl font-sans text-lg text-text-muted">
            Multi-tenant local event discovery, venue management, and reservation
            platform serving consumers, business owners, quiz masters, festival
            organizers, and admins.
          </p>
          <div className="flex flex-wrap gap-2">
            {TECH_PILLS.map((p) => (
              <span
                key={p}
                className="glass rounded-full px-3 py-1 font-mono text-eyebrow uppercase text-text-primary"
              >
                {p}
              </span>
            ))}
          </div>
        </div>

        <div
          ref={wrapperRef}
          className="relative mt-16 w-full lg:min-h-[500vh]"
        >
          <div className="relative hidden grid-cols-12 gap-12 lg:grid">
            <div className="flex flex-col lg:col-span-5">
              {BEATS.map((b) => (
                <motion.div
                  key={b.eyebrow}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, margin: "-30% 0px" }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className="flex min-h-screen flex-col justify-center gap-4 py-12"
                >
                  <span className="font-mono text-eyebrow uppercase tracking-wide text-text-muted">
                    {b.eyebrow}
                  </span>
                  <h3 className="font-sans text-3xl font-medium tracking-tight text-text-primary lg:text-4xl">
                    {b.title}
                  </h3>
                  <p className="font-sans text-base text-text-muted lg:text-lg">
                    {b.body}
                  </p>
                </motion.div>
              ))}
            </div>

            <div className="lg:sticky lg:top-32 lg:col-span-7 lg:flex lg:h-screen lg:items-center lg:self-start">
              <PlacefyMockup scrollYProgress={scrollYProgress} />
            </div>
          </div>

          <div className="flex flex-col gap-12 lg:hidden">
            {BEATS.map((b, i) => (
              <motion.div
                key={b.eyebrow}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="flex flex-col gap-6"
              >
                <div className="flex flex-col gap-3">
                  <span className="font-mono text-eyebrow uppercase tracking-wide text-text-muted">
                    {b.eyebrow}
                  </span>
                  <h3 className="font-sans text-2xl font-medium tracking-tight text-text-primary">
                    {b.title}
                  </h3>
                  <p className="font-sans text-base text-text-muted">
                    {b.body}
                  </p>
                </div>
                <div className="mx-auto w-full max-w-md">
                  <PlacefyMockup
                    scrollYProgress={scrollYProgress}
                    staticBeat={i + 1}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle pt-12">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-eyebrow uppercase tracking-wide text-text-muted">
              WHAT WAS USED
            </span>
            <div className="flex flex-wrap gap-2">
              {CLOSING_PILLS.map((p) => (
                <span
                  key={p}
                  className="glass rounded-full px-3 py-1 font-mono text-[0.7rem] text-text-primary"
                >
                  {p}
                </span>
              ))}
            </div>
          </div>
          <span className="glass rounded-full px-4 py-2 font-mono text-eyebrow uppercase tracking-wide text-text-muted">
            STATUS: PRIVATE BETA
          </span>
        </div>
      </div>
    </section>
  );
}
