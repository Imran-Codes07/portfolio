"use client";

import { useMemo, useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";

const PARAGRAPH =
  "A self-driven AI/ML developer with strong foundations in Deep Learning, Artificial Neural Networks, Natural Language Processing, and Reinforcement Learning. Currently pursuing a Bachelor's in Artificial Intelligence at NUTECH. Combines this AI core with backend engineering, cloud deployment, workflow automation, and AI-driven development tooling to ship production-grade platforms end to end. Comfortable owning features from schema design through deployment, debugging live issues under deadline, and collaborating across editorial, design, and engineering.";

const EMPHASIZE_PHRASES: string[][] = [
  ["Deep", "Learning,"],
  ["Artificial", "Neural", "Networks,"],
  ["Natural", "Language", "Processing,"],
  ["Reinforcement", "Learning."],
  ["production-grade"],
  ["end", "to", "end."],
];

const STATS = [
  "2 PRODUCTION PLATFORMS, LIVE",
  "AI/ML BACHELOR'S, IN PROGRESS",
  "AVAILABLE FOR COLLABORATION",
];

const META_ROWS = [
  { label: "ROLE", value: "AI/ML Developer" },
  { label: "STUDYING AT", value: "National University of Technology" },
  { label: "BASED IN", value: "Islamabad, Pakistan" },
];

function computeItalicIndices(words: string[]): Set<number> {
  const set = new Set<number>();
  for (const phrase of EMPHASIZE_PHRASES) {
    for (let i = 0; i <= words.length - phrase.length; i++) {
      let match = true;
      for (let j = 0; j < phrase.length; j++) {
        if (words[i + j] !== phrase[j]) {
          match = false;
          break;
        }
      }
      if (match) {
        for (let j = 0; j < phrase.length; j++) {
          set.add(i + j);
        }
      }
    }
  }
  return set;
}

function Word({
  word,
  index,
  total,
  progress,
  italic,
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
  italic: boolean;
}) {
  const start = index / total;
  const end = (index + 1) / total;
  const opacity = useTransform(progress, [start, end], [0.15, 1]);

  return (
    <motion.span
      style={{ opacity }}
      className={`inline-block pr-2 font-sans text-2xl leading-snug md:text-3xl lg:text-[2.25rem] ${
        italic ? "font-display-italic text-accent" : "text-text-primary"
      }`}
    >
      {word}
    </motion.span>
  );
}

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "start 0.15"],
  });

  const words = useMemo(() => PARAGRAPH.split(" "), []);
  const italicIndices = useMemo(() => computeItalicIndices(words), [words]);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="section-pad relative w-full"
    >
      <h2 id="about-heading" className="sr-only">
        About
      </h2>
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-12 px-6 lg:grid-cols-12">
        <aside className="lg:col-span-3">
          <div className="sticky top-32 flex flex-col gap-6">
            <span className="font-mono text-eyebrow uppercase tracking-wide text-text-muted">
              02 / ABOUT
            </span>
            <p className="font-display-italic text-2xl text-accent">
              in brief,
            </p>
            <div className="flex flex-col gap-5">
              {META_ROWS.map((row) => (
                <div key={row.label} className="flex flex-col gap-1">
                  <span className="font-mono text-eyebrow uppercase text-text-muted">
                    {row.label}
                  </span>
                  <span className="font-sans text-sm text-text-primary">
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </aside>

        <div className="lg:col-span-9">
          <div ref={ref}>
            {words.map((word, i) => (
              <Word
                key={i}
                word={word}
                index={i}
                total={words.length}
                progress={scrollYProgress}
                italic={italicIndices.has(i)}
              />
            ))}
          </div>

          <div className="mt-12 flex flex-wrap gap-3">
            {STATS.map((label, i) => (
              <motion.span
                key={label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{
                  duration: 0.6,
                  ease: "easeOut",
                  delay: i * 0.1,
                }}
                className="glass rounded-full px-4 py-2 font-mono text-eyebrow uppercase text-text-primary"
              >
                {label}
              </motion.span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
