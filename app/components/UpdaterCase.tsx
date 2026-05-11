"use client";

import { useRef } from "react";
import { motion, useScroll } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import UpdaterMockup from "./UpdaterMockup";

const TECH_PILLS = ["NEXT.JS", "SUPABASE", "N8N", "CLAUDE API", "VERCEL"];

const CLOSING_PILLS = [
  "Next.js 16",
  "TypeScript",
  "Tailwind v4",
  "Supabase",
  "n8n",
  "Claude API",
  "Vercel",
  "Antigravity",
];

const BEATS = [
  {
    eyebrow: "BEAT 01 / INTRO",
    title: "A publication that writes itself.",
    body: "Updater is a Slovak-language media brand built for the 18-34 crowd. The challenge: ship daily content across money, tech, and future-of-work without a daily editorial team. The answer: a pipeline that does the heavy lifting, with humans in the loop only where judgment is needed.",
  },
  {
    eyebrow: "BEAT 02 / THE PIPELINE",
    title: "Four RSS feeds in, finished Slovak articles out.",
    body: "Built end to end in n8n: ingest four curated RSS feeds, deduplicate against what is already published, generate a finished article via the Anthropic Claude API in Slovak, then write it back to Supabase as a draft. The whole thing runs on a cron and handles retries per-item.",
  },
  {
    eyebrow: "BEAT 03 / SCHEMA & AUTH",
    title: "Row Level Security, JWT auth, a service-role twist.",
    body: "Supabase schema modeled for articles, authors, ad slots, and editorial state. RLS locks down public reads cleanly, but server-side inserts needed a JWT pattern with a service-role bearer token to get past a PostgREST role-resolution quirk. Once that clicked, every other table fell into place.",
  },
  {
    eyebrow: "BEAT 04 / HUMAN IN THE LOOP",
    title: "A review UI for the things AI gets wrong.",
    body: "An internal /admin route where the editor previews each AI-generated draft, edits inline, and publishes. Prompt-tuning iterations happen here: read the AI's output, note what feels off in Slovak word order or punctuation, update the system prompt, ship the next batch.",
  },
  {
    eyebrow: "BEAT 05 / UNIT ECONOMICS",
    title: "$0.026 per published article.",
    body: "End-to-end cost per AI-generated article, including ~1,857 input tokens and ~1,358 output tokens against Claude Sonnet 4.6. The pipeline pays for itself before the first cup of coffee.",
  },
];

export default function UpdaterCase() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start start", "end end"],
  });

  return (
    <section
      id="updater"
      aria-labelledby="updater-heading"
      className="relative w-full"
    >
      <div className="section-pad mx-auto w-full max-w-7xl px-6">
        <div className="flex flex-col gap-6">
          <span className="font-mono text-eyebrow uppercase tracking-wide text-text-muted">
            04 / FEATURED WORK
          </span>
          <h2
            id="updater-heading"
            className="font-sans text-section font-medium tracking-tighter text-text-primary"
          >
            Updater.sk
            <span className="font-display-italic text-accent">.</span>
          </h2>
          <p className="max-w-xl font-sans text-lg text-text-muted">
            Slovak Gen Z media platform combining money, tech, and future-of-work.
            AI-automated, video-first, live at updater.sk.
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

            <div className="lg:col-span-7 lg:sticky lg:top-32 lg:flex lg:h-screen lg:items-center lg:self-start">
              <UpdaterMockup scrollYProgress={scrollYProgress} />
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
                  <UpdaterMockup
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
          <a
            href="https://updater.sk"
            target="_blank"
            rel="noopener noreferrer"
            className="glass-strong inline-flex items-center gap-2 rounded-full px-5 py-2 font-sans text-sm font-medium text-text-primary"
          >
            Visit updater.sk
            <ArrowUpRight size={14} aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}
