"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import clsx from "clsx";
import Reveal from "../Reveal";

const draw = {
  hidden: { pathLength: 0, opacity: 0 },
  show: (i: number) => ({ pathLength: 1, opacity: 1, transition: { delay: 0.15 + i * 0.12, duration: 0.9, ease: "easeInOut" as const } }),
};

function Art({ kind }: { kind: number }) {
  const s = { fill: "none", stroke: "currentColor", strokeWidth: 1.4, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const paths: Record<number, string[]> = {
    0: ["M20 60h40", "M80 60h40", "M140 60h40", "M60 45h20v30H60z", "M120 45h20v30h-20z", "M5 45h15v30H5z", "M180 45h15v30h-15z", "M130 75v20h-50"],
    1: ["M75 10h50a8 8 0 0 1 8 8v84a8 8 0 0 1-8 8H75a8 8 0 0 1-8-8V18a8 8 0 0 1 8-8z", "M80 30h40", "M80 45h40", "M80 60h28", "M80 85h40v12H80z"],
    2: ["M10 60h20l6-20 8 40 8-55 8 70 8-45 8 25 6-15h18", "M130 40h50v30h-34l-10 10V70h-6z"],
    3: ["M40 25h120v22H40z", "M40 52h120v22H40z", "M40 79h120v22H40z", "M52 36h4", "M52 63h4", "M52 90h4", "M150 36h-30"],
    4: ["M30 100V70", "M60 100V45", "M90 100V58", "M120 100V30", "M150 100V52", "M20 100h160", "M30 70L60 45l30 13 30-28 30 22"],
    5: ["M100 30v60", "M70 60h60", "M60 20h80v80H60z"],
  };
  return (
    <svg viewBox="0 0 200 120" className="h-full w-full text-ink-2" aria-hidden>
      {paths[kind].map((d, i) => (
        <motion.path key={d} d={d} {...s} variants={draw} initial="hidden" animate="show" custom={i} />
      ))}
      <motion.circle cx="0" cy="0" r="3" fill="#66b2ff" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
        <animateMotion dur="3s" repeatCount="indefinite" path={paths[kind][0]} />
      </motion.circle>
    </svg>
  );
}

const SERVICES = [
  { t: "LLM pipelines & automation", tag: "Automation", d: "n8n, Claude and Gemini pipelines that write, score and file content on a schedule, with dedupe, retries and a human review step.", href: "/work/updater" },
  { t: "AI-powered apps", tag: "Product", d: "Flutter and Next.js apps on Supabase: role-based security, Stripe payments, preview deploys and store releases.", href: "/work/placefy" },
  { t: "Voice & agentic workflows", tag: "Agents", d: "Voice agents for inbound calls and agentic inbox triage that classifies, routes, replies and archives.", href: "/work" },
  { t: "MLOps & model serving", tag: "Infra", d: "Models served behind FastAPI in Docker, tracked with MLflow, with health checks and CI so deploys are boring.", href: "/work" },
  { t: "Evaluation & safety research", tag: "Research", d: "Harnesses and judges that measure how a model behaves, including its safety across languages after quantization.", href: "/work" },
  { t: "And more", tag: "Tell me", d: "Something else in mind? If it involves a model and real users, I want to hear about it.", href: "/contact" },
];

export default function Services() {
  const [open, setOpen] = useState(0);
  const reduce = useReducedMotion();
  return (
    <section aria-labelledby="svc-title" className="bg-deep py-28 md:py-40">
      <div className="wrap">
        <Reveal>
          <p className="label flex items-center gap-2 text-ink-3">
            <span className="h-1.5 w-1.5 rounded-full bg-signal" /> Services · 2026
          </p>
          <h2 id="svc-title" className="display mt-4 text-mega">
            What I <span className="serif-i">build.</span>
          </h2>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-2">
            From pipelines and apps to agents and research. Pick one to see how I approach it.
          </p>
        </Reveal>

        <ul className="mt-14 border-t border-rule">
          {SERVICES.map((s, i) => {
            const on = open === i;
            return (
              <li key={s.t} className={clsx("border-b border-rule transition-colors duration-500", on && "bg-paper-2/60")}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={on}
                    onClick={() => setOpen(on ? -1 : i)}
                    className="group flex w-full items-center gap-4 px-2 py-6 text-left md:gap-8 md:px-4"
                  >
                    <span className="font-mono text-xs text-ink-3">[0{i + 1}]</span>
                    <span className={clsx("flex-1 text-2xl tracking-tight transition-colors md:text-4xl", i === SERVICES.length - 1 ? "text-accent" : on ? "text-ink" : "text-ink group-hover:text-accent")}>
                      {s.t}
                    </span>
                    <span className="label hidden text-ink-3 sm:block">{s.tag}</span>
                    <span aria-hidden className="relative grid h-6 w-6 place-items-center text-ink">
                      <span className="absolute h-px w-4 bg-current" />
                      <span className={clsx("absolute h-4 w-px bg-current transition-transform duration-300", on && "scale-y-0")} />
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {on ? (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={reduce ? { duration: 0 } : { duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="grid gap-8 px-2 pb-8 md:grid-cols-12 md:px-4 md:pl-[5.5rem]">
                        <div className="md:col-span-5">
                          <p className="leading-relaxed text-ink-2">{s.d}</p>
                          <Link href={s.href} className="link-u mt-5 inline-block text-sm text-ink">
                            See this work →
                          </Link>
                        </div>
                        <div className="h-36 rounded-lg border border-rule bg-deep/60 p-4 md:col-span-6 md:col-start-7 md:h-44">
                          <Art kind={i} />
                        </div>
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
