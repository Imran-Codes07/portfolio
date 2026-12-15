"use client";

import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";

const BUILDS = [
  {
    word: "LLM pipelines",
    chip: "LLM pipelines",
    text: "Content and data pipelines that run on a schedule, cost cents per run, and keep a human where the model is weakest.",
  },
  {
    word: "AI-powered apps",
    chip: "Flutter + Supabase apps",
    text: "Mobile and web apps on Supabase, with the security rules done properly from the first migration.",
  },
  {
    word: "voice agents",
    chip: "Voice & inbox agents",
    text: "Agents that answer real calls and real inboxes, and hand off to people when they should.",
  },
  {
    word: "model serving",
    chip: "MLOps",
    text: "Models behind FastAPI in Docker, tracked in MLflow, with health checks that catch the cold start.",
  },
  {
    word: "safety evals",
    chip: "LLM safety research",
    text: "Evaluations of what shortcuts like quantization do to a model's safety, in more than one language.",
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

function Line({ children, delay, className }: { children: React.ReactNode; delay: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <span className={clsx("block overflow-hidden pb-[0.06em]", className)}>
      <motion.span
        className="block"
        initial={reduce ? false : { y: "105%" }}
        animate={{ y: 0 }}
        transition={{ duration: 1.1, delay, ease }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export default function Hero() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const photoScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);

  useEffect(() => {
    if (paused || reduce) return;
    const t = setInterval(() => setI((x) => (x + 1) % BUILDS.length), 3200);
    return () => clearInterval(t);
  }, [paused, reduce]);

  // A soft light that follows the pointer across the hero.
  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  const b = BUILDS[i];

  return (
    <section
      ref={ref}
      onPointerMove={onMove}
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-deep pt-24 pb-8"
    >
      {/* light */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="glow-a absolute top-[8%] left-[38%] h-[70vh] w-[34vw] rounded-full bg-[#1d4fbf]/45 blur-[110px]" />
        <div className="glow-b absolute -bottom-[25%] -left-[10%] h-[60vh] w-[60vw] rounded-full bg-signal/25 blur-[140px]" />
        <div className="absolute -right-[10%] -bottom-[30%] h-[70vh] w-[50vw] rounded-full bg-accent/15 blur-[140px]" />
        <div
          className="absolute inset-0 opacity-70"
          style={{
            background:
              "radial-gradient(420px circle at var(--mx, 50%) var(--my, 40%), rgba(102,178,255,0.10), transparent 70%)",
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-paper" />
      </div>

      {/* Muhammad, standing between the two halves of the headline */}
      <motion.div
        aria-hidden
        style={reduce ? undefined : { y: photoY, scale: photoScale }}
        initial={reduce ? false : { opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.4, delay: 0.3, ease }}
        className="pointer-events-none absolute bottom-0 left-1/2 z-0 hidden h-[74vh] max-h-[760px] w-auto -translate-x-1/2 origin-bottom md:block"
      >
        <Image
          src="/portrait-cutout.webp"
          alt=""
          width={682}
          height={913}
          priority
          className="h-full w-auto object-contain [filter:saturate(0.9)_contrast(1.05)] [mask-image:linear-gradient(to_bottom,black_70%,transparent)]"
        />
      </motion.div>

      <div className="wrap relative z-10 flex flex-1 flex-col">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease }}
          className="mt-6 flex items-center gap-3"
        >
          <span className="relative">
            <Image src="/portrait.webp" alt="" width={36} height={36} priority className="h-9 w-9 rounded-full ring-2 ring-paper" />
            <span className="absolute -right-0.5 -bottom-0.5 h-3 w-3 rounded-full border-2 border-deep bg-live" />
          </span>
          <span className="leading-tight">
            <span className="block text-[13px]">Open to AI roles &amp; freelance</span>
            <span className="label block text-ink-3">Islamabad · PKT, UTC+5</span>
          </span>
        </motion.div>

        <h1 id="hero-title" className="display mt-10 grid gap-y-4 text-giga md:mt-14 md:grid-cols-2 md:whitespace-nowrap">
          <span>
            <Line delay={0.15}>AI engineering</Line>
            <Line delay={0.25}>&amp; automation</Line>
          </span>
          <span className="md:text-right">
            <Line delay={0.35}>that makes it</Line>
            <Line delay={0.45}>
              <span className="serif-i text-[1.08em] text-ink">to production.</span>
            </Line>
          </span>
        </h1>

        <div className="mt-auto grid gap-10 pt-16 md:grid-cols-12 md:items-end">
          <div
            className="md:col-span-7"
            onPointerEnter={() => setPaused(true)}
            onPointerLeave={() => setPaused(false)}
          >
            <p className="label text-ink-3">What I build</p>
            <p className="display mt-3 flex flex-wrap items-baseline gap-x-3 text-3xl md:text-5xl">
              I build
              <span className="relative inline-block h-[1.15em] min-w-[6ch] overflow-hidden align-bottom">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={b.word}
                    className="serif-i block whitespace-nowrap"
                    initial={{ y: "100%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: "-100%", opacity: 0 }}
                    transition={{ duration: 0.35, ease }}
                  >
                    {b.word}
                  </motion.span>
                </AnimatePresence>
              </span>
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {BUILDS.map((x, k) => (
                <li key={x.chip}>
                  <button
                    type="button"
                    onClick={() => setI(k)}
                    aria-pressed={k === i}
                    className={clsx(
                      "rounded-full border px-3 py-1.5 text-xs transition-all duration-300",
                      k === i
                        ? "border-ink bg-ink text-paper"
                        : "border-rule-strong bg-paper-2/40 text-ink-2 backdrop-blur hover:border-ink-2 hover:text-ink",
                    )}
                  >
                    <span className="mr-1.5 font-mono text-[10px] opacity-60">0{k + 1}</span>
                    {x.chip}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-5 md:justify-self-end">
            <div className="relative h-20 max-w-sm overflow-hidden md:h-16">
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={b.text}
                  className="text-sm leading-relaxed text-ink-2"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4 }}
                >
                  {b.text}
                </motion.p>
              </AnimatePresence>
            </div>
            <div className="mt-5 flex gap-2">
              <Link
                href="/work"
                className="inline-flex items-center rounded-md bg-ink px-5 py-3 text-sm font-medium text-paper transition-colors hover:bg-white"
              >
                View my work
              </Link>
              <Link
                href="/work"
                aria-label="View my work"
                className="group grid w-12 place-items-center rounded-md border border-rule-strong transition-colors hover:border-ink"
              >
                <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-0.5">→</span>
              </Link>
            </div>
          </div>
        </div>

        <div aria-hidden className="mt-10 hidden justify-center md:flex">
          <span className="relative block h-8 w-5 rounded-full border border-rule-strong">
            <motion.span
              className="absolute top-1.5 left-1/2 h-1.5 w-1 -translate-x-1/2 rounded-full bg-ink-2"
              animate={reduce ? undefined : { y: [0, 8, 0], opacity: [1, 0.2, 1] }}
              transition={{ duration: 1.8, repeat: Infinity }}
            />
          </span>
        </div>
      </div>
    </section>
  );
}
