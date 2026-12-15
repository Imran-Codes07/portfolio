"use client";

import Image from "next/image";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { PROOF } from "../../data";
import CountUp from "../CountUp";

const TEXT =
  "I take AI from notebook to production. The app, the data rules, the pipeline and the checks that keep it honest, for teams who care whether it still works next month.";

function Word({ w, i, n, p }: { w: string; i: number; n: number; p: MotionValue<number> }) {
  const start = i / n;
  const opacity = useTransform(p, [start, start + 1.5 / n], [0.18, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block whitespace-pre">
      {w}{" "}
    </motion.span>
  );
}

export default function Statement() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const words = TEXT.split(" ");

  return (
    <section aria-label="Introduction" className="wrap py-28 md:py-40">
      <p className="label flex items-center justify-center gap-2 text-ink-3">
        <Image src="/portrait.webp" alt="" width={20} height={20} className="h-5 w-5 rounded-full" />
        Hello, I&apos;m Imran
      </p>
      <p ref={ref} className="mx-auto mt-8 max-w-5xl text-center text-3xl leading-[1.15] tracking-[-0.02em] md:text-[3.25rem]">
        {words.map((w, i) => (
          <Word key={i} w={w} i={i} n={words.length} p={scrollYProgress} />
        ))}
      </p>

      <ul className="mt-24 grid grid-cols-2 border-t border-rule md:mt-32 lg:grid-cols-4">
        {PROOF.map((s, i) => (
          <li key={s.label} className={`py-8 pr-6 ${i > 0 ? "lg:border-l lg:border-rule lg:pl-8" : ""} ${i % 2 ? "border-l border-rule pl-6 lg:pl-8" : ""}`}>
            <p className="text-5xl font-light tracking-tight md:text-7xl">
              <CountUp value={s.value} />
            </p>
            <p className="mt-4 text-sm text-ink">{s.title}</p>
            <p className="label mt-1 text-ink-3">{s.sub}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
