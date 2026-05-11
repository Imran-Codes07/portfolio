"use client";

import { motion } from "motion/react";
import {
  BarChart3,
  Palette,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

const NUTECH_COURSES = [
  "Deep Learning",
  "Neural Networks",
  "NLP",
  "Reinforcement Learning",
  "AI Systems Deployment",
  "MLOps",
];

const PUNJAB_COURSES = [
  "Programming",
  "Discrete Math",
  "Computer Systems",
  "Algorithms",
];

const CERTS: {
  Icon: LucideIcon;
  provider: string;
  title: string;
  tags: string;
}[] = [
  {
    Icon: BarChart3,
    provider: "UDEMY",
    title: "Python-Based Data Visualization",
    tags: "STATISTICS, MATPLOTLIB, SEABORN",
  },
  {
    Icon: Palette,
    provider: "NUTECH",
    title: "Graphic Design",
    tags: "ADOBE SUITE, FIGMA, CANVA",
  },
  {
    Icon: Sparkles,
    provider: "OPENAI ACADEMY",
    title: "Building Agents with GenAI",
    tags: "AGENTS, TOOL USE, EVALUATION",
  },
];

function CoursePill({ label }: { label: string }) {
  return (
    <span className="rounded-md border border-border-subtle bg-bg-base/40 px-2 py-1 font-mono text-xs text-text-primary">
      {label}
    </span>
  );
}

export default function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="section-pad relative w-full"
    >
      <div className="mx-auto w-full max-w-7xl px-6">
        <span className="font-mono text-eyebrow uppercase tracking-wide text-text-muted">
          07 / FOUNDATION
        </span>
        <h2
          id="education-heading"
          className="mt-4 font-sans text-section font-medium tracking-tighter text-text-primary"
        >
          Education{" "}
          <span className="font-display-italic text-accent">&</span> training.
        </h2>
        <p className="mt-3 max-w-xl font-sans text-lg text-text-muted">
          Where the foundations were laid, and the short-form learning that
          filled the gaps.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="glass flex flex-col gap-4 rounded-2xl p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <span className="font-sans text-5xl font-medium tracking-tighter text-text-primary">
                2023
              </span>
              <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-eyebrow uppercase tracking-wide text-emerald-700">
                IN PROGRESS
              </span>
            </div>
            <span className="font-mono text-eyebrow uppercase tracking-wide text-text-muted">
              PRESENT
            </span>
            <div className="my-2 border-t border-border-subtle" />
            <div className="flex flex-col gap-2">
              <h3 className="font-sans text-xl font-medium text-text-primary">
                National University of Technology
              </h3>
              <p className="font-sans text-base text-text-muted">
                Bachelor&apos;s in Artificial Intelligence
              </p>
            </div>
            <div className="mt-2 flex flex-col gap-2">
              <span className="font-mono text-eyebrow uppercase tracking-wide text-text-muted">
                COURSEWORK
              </span>
              <div className="flex flex-wrap gap-1.5">
                {NUTECH_COURSES.map((c) => (
                  <CoursePill key={c} label={c} />
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
            className="glass flex flex-col gap-4 rounded-2xl p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <span className="font-sans text-5xl font-medium tracking-tighter text-text-primary">
                2020
              </span>
              <span className="rounded-full border border-border-subtle bg-bg-base/40 px-3 py-1 font-mono text-eyebrow uppercase tracking-wide text-text-muted">
                COMPLETED
              </span>
            </div>
            <span className="font-mono text-eyebrow uppercase tracking-wide text-text-muted">
              TO 2022
            </span>
            <div className="my-2 border-t border-border-subtle" />
            <div className="flex flex-col gap-2">
              <h3 className="font-sans text-xl font-medium text-text-primary">
                Punjab Group of Colleges
              </h3>
              <p className="font-sans text-base text-text-muted">
                Intermediate in Computer Science
              </p>
            </div>
            <div className="mt-2 flex flex-col gap-2">
              <span className="font-mono text-eyebrow uppercase tracking-wide text-text-muted">
                COURSEWORK
              </span>
              <div className="flex flex-wrap gap-1.5">
                {PUNJAB_COURSES.map((c) => (
                  <CoursePill key={c} label={c} />
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-12 flex items-center gap-4">
          <span className="whitespace-nowrap font-mono text-eyebrow uppercase tracking-wide text-text-muted">
            CERTIFICATIONS &amp; COURSES
          </span>
          <div className="h-px flex-1 bg-border-subtle" />
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          {CERTS.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.5,
                ease: "easeOut",
                delay: i * 0.08,
              }}
              className="glass flex flex-col gap-3 rounded-xl p-5"
            >
              <c.Icon size={24} aria-hidden className="text-accent" />
              <span className="font-mono text-eyebrow uppercase tracking-wide text-text-muted">
                {c.provider}
              </span>
              <h4 className="font-sans text-base font-medium text-text-primary">
                {c.title}
              </h4>
              <span className="mt-auto font-mono text-xs uppercase text-text-muted">
                {c.tags}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
