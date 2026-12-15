"use client";

import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import { useState } from "react";
import clsx from "clsx";
import Reveal from "../Reveal";
import { AutoSenseThumb, KombatThumb, QuantThumb } from "./Thumbs";

type Row = {
  n: string;
  title: string;
  sub: string;
  tag: string;
  year: string;
  href: string;
  img?: string;
  Thumb?: () => React.ReactElement;
};

const ROWS: Row[] = [
  { n: "01", title: "Placefy", sub: "Lead developer · Flutter + Supabase", tag: "AI-powered app", year: "2026", href: "/work/placefy", img: "/work/placefy.jpg" },
  { n: "02", title: "Updater.sk", sub: "Sole engineer · n8n + Claude API", tag: "LLM pipeline", year: "2026", href: "/work/updater", img: "/work/updater.jpg" },
  { n: "03", title: "AutoSense PK", sub: "Final year project · team of four", tag: "OBD-II + RAG", year: "2026-27", href: "/work", Thumb: AutoSenseThumb },
  { n: "04", title: "Quantization safety", sub: "Research with Inshal Adil", tag: "LLM safety", year: "2026", href: "/work", Thumb: QuantThumb },
  { n: "05", title: "Model Kombat", sub: "Street Fighter II agent · NaSCon'26", tag: "Game AI", year: "2026", href: "/work", Thumb: KombatThumb },
];

function Media({ r, sizes }: { r: Row; sizes: string }) {
  if (r.img) {
    return (
      <Image src={r.img} alt={`${r.title} screens`} fill sizes={sizes} className="object-cover" />
    );
  }
  const T = r.Thumb!;
  return <T />;
}

export default function SelectedWork() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState<number | null>(null);

  // Floating preview that trails the pointer and tilts with its speed.
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 28, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 260, damping: 28, mass: 0.6 });
  const vx = useVelocity(sx);
  const rotate = useSpring(useTransform(vx, [-2500, 0, 2500], [-14, -4, 8], { clamp: true }), { stiffness: 200, damping: 20 });

  return (
    <section aria-labelledby="sw-title" className="wrap pb-28 md:pb-40">
      <Reveal className="text-center">
        <p className="label flex items-center justify-center gap-2 text-ink-3">
          <span className="h-1.5 w-1.5 rounded-full bg-signal" /> Selected work
        </p>
        <h2 id="sw-title" className="display mt-4 text-mega">
          Where models <span className="serif-i">meet users.</span>
        </h2>
        <p className="mx-auto mt-5 max-w-md text-[15px] leading-relaxed text-ink-2">
          Shipped products, research and competitions, each built around one question: does it hold up for real people?
        </p>
      </Reveal>

      <ul
        className="relative mt-16 border-t border-rule md:mt-20"
        onPointerMove={(e) => {
          x.set(e.clientX);
          y.set(e.clientY);
        }}
        onPointerLeave={() => setActive(null)}
      >
        {ROWS.map((r, i) => {
          const on = active === i;
          return (
            <li key={r.n} className="border-b border-rule">
              <Link
                href={r.href}
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") setActive(i);
                }}
                className="group relative grid grid-cols-[2.5rem_1fr] items-center gap-x-4 gap-y-5 py-8 md:grid-cols-[3rem_1.4fr_1fr_20rem_4rem] md:gap-x-8 md:py-9"
              >
                <span
                  aria-hidden
                  className={clsx(
                    "pointer-events-none absolute inset-y-0 -left-[var(--gutter)] -right-[var(--gutter)] -z-0 bg-gradient-to-r from-signal/25 via-signal/[0.08] to-transparent transition-opacity duration-500",
                    on ? "opacity-100" : "opacity-0",
                  )}
                />
                <span className="relative font-mono text-xs text-ink-3">{r.n}.</span>
                <span className="relative">
                  <span
                    className={clsx(
                      "display block text-3xl transition-all duration-500 md:text-[2.6rem]",
                      on ? "translate-x-3 text-ink" : "text-ink/90",
                    )}
                  >
                    {r.title}
                  </span>
                  <span className={clsx("mt-1 block text-[13px] text-ink-3 transition-transform duration-500", on && "translate-x-3")}>
                    {r.sub}
                  </span>
                  <span
                    className={clsx(
                      "mt-3 hidden items-center gap-1 text-[13px] text-accent transition-all duration-500 md:inline-flex",
                      on ? "translate-x-3 opacity-100" : "opacity-0",
                    )}
                  >
                    View project ↗
                  </span>
                </span>
                <span className="relative col-start-2 md:col-start-auto">
                  <span className="inline-block rounded-full border border-rule-strong bg-paper/40 px-3 py-1 text-xs text-ink-2">{r.tag}</span>
                </span>
                <span
                  className={clsx(
                    "relative col-span-2 aspect-[16/10] w-full overflow-hidden rounded-xl ring-1 ring-white/10 transition-all duration-700 md:col-span-1",
                    on ? "opacity-40 saturate-50" : "opacity-100",
                  )}
                >
                  <Media r={r} sizes="(max-width: 768px) 90vw, 320px" />
                </span>
                <span className="relative hidden text-right font-mono text-xs text-ink-3 md:block">© {r.year}</span>
              </Link>
            </li>
          );
        })}
      </ul>

      {/* the floating preview */}
      {!reduce ? (
        <motion.div
          aria-hidden
          className="pointer-events-none fixed top-0 left-0 z-40 hidden md:block"
          style={{ x: sx, y: sy, rotate }}
        >
          <AnimatePresence>
            {active !== null ? (
              <motion.div
                key="card"
                initial={{ scale: 0.4, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.4, opacity: 0 }}
                transition={{ type: "spring", stiffness: 320, damping: 26 }}
                className="relative -mt-[150px] -ml-[230px] h-[300px] w-[460px] overflow-hidden rounded-2xl shadow-[0_40px_80px_-20px_rgba(0,0,0,0.7)] ring-1 ring-white/15"
              >
                <AnimatePresence initial={false}>
                  <motion.div
                    key={active}
                    className="absolute inset-0"
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "-100%" }}
                    transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
                  >
                    <Media r={ROWS[active]} sizes="460px" />
                  </motion.div>
                </AnimatePresence>
                <span className="absolute top-1/2 left-1/2 grid h-24 w-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-signal text-xs font-medium tracking-[0.14em] text-white shadow-[0_10px_40px_rgba(0,85,255,0.55)]">
                  VIEW
                </span>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </motion.div>
      ) : null}

      <Reveal className="mt-12 flex justify-center">
        <Link
          href="/work"
          className="group inline-flex items-center gap-2 rounded-md bg-signal px-5 py-3 text-sm text-white shadow-[0_10px_30px_-10px_rgba(0,85,255,0.8)] transition-colors hover:bg-signal-hover"
        >
          See all work
          <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
        </Link>
      </Reveal>
    </section>
  );
}
