"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

type M = { big: string; unit?: string; title: string; body: string; meta: string; accent?: boolean };

const ITEMS: M[] = [
  {
    big: "Top 4",
    title: "Model Kombat, NaSCon'26",
    body: "Trained a Street Fighter II agent that fights with all 12 characters from either side, and took it to the final four.",
    meta: "Oct 2026 · FAST-NUCES Islamabad",
    accent: true,
  },
  {
    big: "5",
    unit: "people",
    title: "People I led as a founder",
    body: "Started Servemind and ran a five-person team building a platform that hosts AI models without DevOps.",
    meta: "May to Aug 2026 · Servemind",
  },
  {
    big: "2",
    unit: "products",
    title: "Products shipped in Europe",
    body: "Placefy and Updater.sk, built for a Slovak client as lead and sole engineer. One in beta on iOS, one live.",
    meta: "2026 · BitPot s.r.o.",
  },
  {
    big: "10",
    unit: "languages",
    title: "Languages in my safety study",
    body: "Measured how quantization weakens a model's resistance to jailbreaks, from English to Swahili and Javanese.",
    meta: "2026 · Research with Inshal Adil",
  },
];

/** One row: an outlined numeral that fills with light as it scrolls into place. */
function Row({ m, i }: { m: M; i: number }) {
  const ref = useRef<HTMLLIElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 90%", "center 55%"] });
  const clip = useTransform(scrollYProgress, [0, 1], ["inset(0 100% 0 0)", "inset(0 0% 0 0)"]);
  const x = useTransform(scrollYProgress, [0, 1], [40, 0]);

  const numeral = "block text-[clamp(6rem,17vw,16rem)] leading-[0.8] font-light tracking-[-0.06em] whitespace-nowrap";

  return (
    <li ref={ref} className="grid gap-6 border-t border-rule py-10 md:grid-cols-12 md:items-end md:gap-10 md:py-14">
      <div className="relative flex items-end gap-4 md:col-span-7" aria-hidden>
        <motion.div className="relative" style={reduce ? undefined : { x }}>
          <span className={`${numeral} text-transparent [-webkit-text-stroke:1px_rgba(238,243,251,0.22)]`}>{m.big}</span>
          <motion.span
            className={`${numeral} absolute inset-0 ${m.accent ? "text-accent" : "text-ink"}`}
            style={reduce ? undefined : { clipPath: clip }}
          >
            {m.big}
          </motion.span>
        </motion.div>
        {m.unit ? <span className="serif-i mb-2 text-3xl md:mb-4 md:text-5xl">{m.unit}</span> : null}
      </div>
      <div className="md:col-span-5 md:pb-3">
        <p className="font-mono text-xs text-ink-3">
          0{i + 1} <span className="text-ink-3/60">/ 0{ITEMS.length}</span>
        </p>
        <h3 className="mt-3 text-2xl tracking-tight md:text-[1.75rem]">
          <span className="sr-only">{m.big}: </span>
          {m.title}
        </h3>
        <p className="mt-3 max-w-md text-[15px] leading-relaxed text-ink-2">{m.body}</p>
        <p className="mt-5 text-[13px] text-ink-3">{m.meta}</p>
      </div>
    </li>
  );
}

export default function Milestones() {
  return (
    <div className="mt-28 md:mt-40">
      <h2 className="display mb-4 text-title">
        2026, <span className="serif-i">in four numbers.</span>
      </h2>
      <ol className="border-b border-rule">
        {ITEMS.map((m, i) => (
          <Row key={m.title} m={m} i={i} />
        ))}
      </ol>
    </div>
  );
}
