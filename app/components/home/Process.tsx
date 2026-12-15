"use client";

import { motion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import clsx from "clsx";
import Reveal from "../Reveal";

const S = { fill: "none", stroke: "currentColor", strokeWidth: 1.3, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

const ICONS = [
  // audit: magnifier over rows
  <g key="a" {...S}><path d="M8 14h34M8 24h24M8 34h28" /><circle cx="52" cy="34" r="12" /><path d="M61 43l10 10" /></g>,
  // data rules: shield with lock
  <g key="b" {...S}><path d="M40 6l26 9v16c0 16-11 26-26 31C25 57 14 47 14 31V15z" /><rect x="31" y="28" width="18" height="14" rx="2" /><path d="M35 28v-5a5 5 0 0 1 10 0v5" /></g>,
  // build: brackets and blocks
  <g key="c" {...S}><path d="M18 14l-12 18 12 18M62 14l12 18-12 18" /><path d="M30 22h20v8H30zM26 36h28v8H26z" /></g>,
  // dry run: loop arrow
  <g key="d" {...S}><path d="M60 26a22 22 0 1 0 4 14" /><path d="M66 14v14H52" /><path d="M34 30l12 8-12 8z" /></g>,
  // device: phone with tick
  <g key="e" {...S}><rect x="26" y="4" width="28" height="52" rx="5" /><path d="M36 10h8" /><path d="M33 32l5 5 10-11" /></g>,
  // ship: arrow up out of box
  <g key="f" {...S}><path d="M14 34l26-14 26 14-26 14z" /><path d="M14 34v14l26 14 26-14V34" /><path d="M40 4v22M32 12l8-8 8 8" /></g>,
  // watch: eye
  <g key="g" {...S}><path d="M6 32s12-18 34-18 34 18 34 18-12 18-34 18S6 32 6 32z" /><circle cx="40" cy="32" r="8" /></g>,
];

const STEPS = [
  { t: "Audit", d: "Read the system as it is: data, policies, edge cases. Nothing changes yet." },
  { t: "Data rules", d: "Decide who can read and write what, per role, before building on top." },
  { t: "Build", d: "Small pieces, each behind review, lint and test gates. AI agents included." },
  { t: "Dry run", d: "Run risky changes inside a transaction, check, roll back, then decide." },
  { t: "Device check", d: "Done means it works in the real app, on a real phone, for every role." },
  { t: "Ship", d: "Preview URL per change, then production through CI. No manual uploads." },
  { t: "Watch", d: "Real users find new edges. Fixes feed back into the rules and the prompts." },
];

function Step({ i, p, n }: { i: number; p: MotionValue<number>; n: number }) {
  const at = (i + 0.5) / n;
  const o = useTransform(p, [at - 0.12, at - 0.02], [0.25, 1]);
  const left = i % 2 === 0;
  const s = STEPS[i];
  return (
    <motion.li style={{ opacity: o }} className="relative grid grid-cols-[1.5rem_1fr] gap-x-5 md:grid-cols-[1fr_3rem_1fr] md:gap-x-0">
      <span className="relative row-span-2 flex justify-center pt-2 md:col-start-2 md:row-span-1">
        <span className="relative z-10 grid h-3 w-3 place-items-center rounded-full bg-paper ring-1 ring-accent">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
        </span>
      </span>
      <div className={clsx("pb-16 md:pb-24", left ? "md:col-start-1 md:row-start-1 md:pr-12 md:text-right" : "md:col-start-3 md:pl-12")}>
        <p className="font-mono text-[11px] text-accent">0{i + 1}</p>
        <h3 className="mt-1 text-2xl tracking-tight md:text-3xl">{s.t}</h3>
        <p className={clsx("mt-2 max-w-xs text-sm leading-relaxed text-ink-2", left && "md:ml-auto")}>{s.d}</p>
      </div>
      <div className={clsx("hidden items-start md:flex", left ? "md:col-start-3 md:row-start-1 md:pl-16" : "md:col-start-1 md:row-start-1 md:justify-end md:pr-16")}>
        <svg viewBox="0 0 80 64" className="h-20 w-24 text-ink-2" aria-hidden>
          {ICONS[i]}
        </svg>
      </div>
    </motion.li>
  );
}

export default function Process() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const h = useTransform(p, [0, 1], ["0%", "100%"]);

  return (
    <section aria-labelledby="proc-title" className="wrap py-28 md:py-40">
      <Reveal className="text-center">
        <p className="label text-ink-3">How I work</p>
        <h2 id="proc-title" className="display mt-4 text-mega">
          From idea <span className="serif-i">to production.</span>
        </h2>
        <p className="mx-auto mt-4 max-w-sm text-sm text-ink-2">Seven steps I follow on every build. Same discipline, every change.</p>
      </Reveal>

      <div className="relative mt-20">
        <div aria-hidden className="absolute top-0 bottom-0 left-[0.75rem] w-px bg-rule md:left-1/2">
          <motion.div style={{ height: h }} className="w-px bg-accent" />
        </div>
        <ol ref={ref}>
          {STEPS.map((_, i) => (
            <Step key={i} i={i} p={p} n={STEPS.length} />
          ))}
        </ol>
      </div>
    </section>
  );
}
