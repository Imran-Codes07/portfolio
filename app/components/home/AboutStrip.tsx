"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { PROFILE } from "../../data";
import Reveal from "../Reveal";

const TIMELINE = [
  { y: "2023", t: "Started BS AI", s: "NUTECH, Islamabad" },
  { y: "2024", t: "First client automations", s: "Voice and inbox agents" },
  { y: "2026", t: "Founded Servemind", s: "MLOps platform, team of five" },
  { y: "2026", t: "Joined BitPot", s: "Placefy and Updater.sk" },
  { y: "2026", t: "Top 4, Model Kombat", s: "NaSCon'26" },
  { y: "Now", t: "AutoSense PK", s: "Final year project" },
];

function Item({ i, p }: { i: number; p: MotionValue<number> }) {
  const at = i / TIMELINE.length;
  const o = useTransform(p, [at - 0.05, at + 0.1], [0.3, 1]);
  const x = TIMELINE[i];
  return (
    <motion.li style={{ opacity: o }} className="relative pb-8 pl-8">
      <span className="absolute top-1.5 left-0 h-2.5 w-2.5 -translate-x-1/2 rounded-full border border-accent bg-paper" />
      <p className="font-mono text-[11px] text-accent">{x.y}</p>
      <p className="mt-1 text-xl tracking-tight">{x.t}</p>
      <p className="text-xs text-ink-3">{x.s}</p>
    </motion.li>
  );
}

export default function AboutStrip() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 55%"] });
  return (
    <section aria-labelledby="ab-title" className="wrap py-28 md:py-40">
      <Reveal>
        <p className="label text-ink-3">Who I am</p>
        <h2 id="ab-title" className="display mt-4 text-mega">
          Building since <span className="serif-i">2023.</span>
        </h2>
      </Reveal>
      <div className="mt-14 grid gap-14 md:grid-cols-12">
        <Reveal className="md:col-span-7">
          <div className="grid gap-8 sm:grid-cols-[12rem_1fr]">
            <div className="relative aspect-square w-40 sm:w-full">
              <Image src="/portrait.webp" alt="Muhammad Imran" fill sizes="200px" className="rounded-full object-cover" />
              <span aria-hidden className="absolute inset-0 translate-x-2 translate-y-2 rounded-full border border-accent/40" />
            </div>
            <div>
              <p className="text-xl leading-snug">
                AI engineer and final-year BS AI student at NUTECH. Clean systems, honest numbers.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-ink-2">
                I lead development on Placefy for a client in Slovakia, built Updater.sk and its writing pipeline, and
                take freelance work in automation and agents. I care about the unglamorous parts: security rules, dry
                runs, and testing on a real device.
              </p>
              <div className="mt-6 border-t border-rule pt-4">
                <p className="label text-ink-3">Muhammad Imran</p>
                <div className="mt-2 flex gap-4 text-sm">
                  <a href={PROFILE.linkedin} target="_blank" rel="noopener" className="link-u">LinkedIn ↗</a>
                  <a href={PROFILE.github} target="_blank" rel="noopener" className="link-u">GitHub ↗</a>
                  <Link href="/about" className="link-u text-accent">More about me →</Link>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
        <ol ref={ref} className="border-l border-rule md:col-span-4 md:col-start-9">
          {TIMELINE.map((_, i) => (
            <Item key={i} i={i} p={scrollYProgress} />
          ))}
        </ol>
      </div>
    </section>
  );
}
