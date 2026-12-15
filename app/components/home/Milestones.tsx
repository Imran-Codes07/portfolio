"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";
import CountUp from "../CountUp";
import GlowCard from "../GlowCard";

const LANGS = ["EN", "ZH", "IT", "VI", "AR", "KO", "TH", "BN", "SW", "JV"];
const TEAM = ["MI", "", "", "", ""];

const ease = [0.22, 1, 0.36, 1] as const;

function Kicker({ children }: { children: React.ReactNode }) {
  return <p className="label flex items-center gap-2 text-accent">{children}</p>;
}

export default function Milestones() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const reduce = useReducedMotion();
  const on = inView || !!reduce;

  return (
    <div ref={ref} className="mt-24 md:mt-32">
      <div className="mb-8 flex items-end justify-between gap-6 border-b border-rule pb-5">
        <p className="label text-ink-3">Milestones · 2026</p>
        <p className="hidden text-sm text-ink-3 md:block">Four things I&apos;m proud of this year.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-12">
        {/* NaSCon: the hero card */}
        <GlowCard className="p-7 md:p-9 lg:col-span-7 lg:row-span-2">
          <div className="flex h-full flex-col">
            <Kicker>
              <span className="h-1.5 w-1.5 rounded-full bg-signal" /> NaSCon&apos;26 · FAST-NUCES Islamabad
            </Kicker>
            <div className="mt-8 mb-10 flex flex-wrap items-end justify-between gap-8">
              <div>
                <p className="text-[clamp(4.5rem,9vw,8rem)] leading-[0.85] font-light tracking-[-0.04em]">
                  <CountUp value="Top 4" />
                </p>
                <p className="mt-5 text-xl tracking-tight">Model Kombat</p>
                <p className="mt-2 max-w-sm text-[15px] leading-relaxed text-ink-2">
                  Trained a Street Fighter II agent that fights with all 12 characters from either side, and took it to
                  the final four.
                </p>
              </div>
              {/* standings: four bars, ours lit */}
              <div className="flex h-40 items-end gap-2.5" aria-hidden>
                {[0.95, 0.8, 0.68, 0.56].map((h, i) => (
                  <div key={i} className="flex flex-col items-center gap-2">
                    <motion.div
                      className={`w-9 origin-bottom rounded-t-md md:w-11 ${i === 3 ? "bg-signal shadow-[0_0_30px_rgba(0,85,255,0.6)]" : "bg-white/[0.07] ring-1 ring-white/10 ring-inset"}`}
                      style={{ height: `${h * 8.5}rem` }}
                      initial={{ scaleY: 0 }}
                      animate={on ? { scaleY: 1 } : { scaleY: 0 }}
                      transition={{ delay: 0.2 + i * 0.12, duration: 0.9, ease }}
                    />
                    <span className={`font-mono text-[10px] ${i === 3 ? "text-accent" : "text-ink-3"}`}>0{i + 1}</span>
                  </div>
                ))}
              </div>
            </div>
            <dl className="mt-auto grid grid-cols-3 gap-4 border-t border-rule pt-6 [@media(min-width:1024px)]:mt-auto">
              {[
                ["12", "characters"],
                ["2", "sides of the screen"],
                ["Keras", "agent trained on play data"],
              ].map(([k, v]) => (
                <div key={v}>
                  <dt className="text-2xl font-light tracking-tight md:text-3xl">{k}</dt>
                  <dd className="mt-1 text-xs text-ink-3">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </GlowCard>

        {/* Founder */}
        <GlowCard className="p-7 md:p-8 lg:col-span-5">
          <Kicker>Servemind · Felix AI</Kicker>
          <div className="mt-6 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <p className="text-5xl font-light tracking-tight md:text-6xl">Founder</p>
              <p className="mt-2 text-[15px] text-ink-2">Led a team of five on an MLOps platform, May to Aug 2026.</p>
            </div>
            <div className="flex shrink-0 -space-x-3" aria-hidden>
              {TEAM.map((t, i) => (
                <motion.span
                  key={i}
                  className={`grid h-11 w-11 place-items-center rounded-full border-2 border-paper text-[11px] font-medium ${i === 0 ? "bg-signal text-white" : "bg-paper-3 text-ink-3"}`}
                  initial={{ opacity: 0, x: -10 }}
                  animate={on ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.08, duration: 0.5, ease }}
                >
                  {t || (
                    <svg viewBox="0 0 16 16" className="h-4 w-4" fill="currentColor">
                      <circle cx="8" cy="5.5" r="2.8" />
                      <path d="M2.5 14c.6-3 2.8-4.5 5.5-4.5s4.9 1.5 5.5 4.5z" />
                    </svg>
                  )}
                </motion.span>
              ))}
            </div>
          </div>
        </GlowCard>

        {/* Products live */}
        <GlowCard className="p-7 md:p-8 lg:col-span-5">
          <Kicker>BitPot s.r.o. · Slovakia</Kicker>
          <div className="mt-6 grid grid-cols-[auto_1fr] items-end gap-6">
            <p className="text-6xl leading-none font-light tracking-tight md:text-7xl">
              <CountUp value="2" />
            </p>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center justify-between rounded-lg bg-white/[0.04] px-3 py-2 ring-1 ring-white/[0.06]">
                <span>Placefy</span>
                <span className="flex items-center gap-2 text-xs text-ink-2">
                  <span className="dot dot-beta" /> iOS beta
                </span>
              </li>
              <li className="flex items-center justify-between rounded-lg bg-white/[0.04] px-3 py-2 ring-1 ring-white/[0.06]">
                <span>Updater.sk</span>
                <span className="flex items-center gap-2 text-xs text-ink-2">
                  <span className="dot dot-live" /> live
                </span>
              </li>
            </ul>
          </div>
          <p className="mt-4 text-[15px] text-ink-2">Products shipped for a European client, as lead and sole engineer.</p>
        </GlowCard>

        {/* Research */}
        <GlowCard className="p-7 md:p-8 md:col-span-2 lg:col-span-12">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Kicker>LLM safety research</Kicker>
              <p className="mt-6 text-6xl leading-none font-light tracking-tight md:text-7xl">
                <CountUp value="10" /> <span className="text-3xl text-ink-2 md:text-4xl">languages</span>
              </p>
              <p className="mt-3 max-w-md text-[15px] text-ink-2">
                Measured how quantization changes a model&apos;s jailbreak resistance, from English to Swahili and Javanese.
              </p>
            </div>
            <ul className="grid grid-cols-5 gap-2 lg:col-span-7" aria-label="Languages evaluated">
              {LANGS.map((l, i) => (
                <motion.li
                  key={l}
                  className="grid h-14 place-items-center rounded-xl bg-white/[0.04] font-mono text-sm ring-1 ring-white/[0.07] md:h-16"
                  initial={{ opacity: 0, y: 12 }}
                  animate={on ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.15 + i * 0.05, duration: 0.5, ease }}
                  style={{ background: `rgba(0,85,255,${0.05 + (i % 5) * 0.05 + (i >= 5 ? 0.06 : 0)})` }}
                >
                  {l}
                </motion.li>
              ))}
            </ul>
          </div>
        </GlowCard>
      </div>
    </div>
  );
}
