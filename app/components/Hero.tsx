"use client";

import { motion } from "motion/react";

const easeOutExpo = [0.22, 1, 0.36, 1] as const;

function ArrowDiagonal({ className = "" }: { className?: string }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      className={className}
      aria-hidden
    >
      <path
        d="M3 11L11 3M11 3H4.5M11 3V9.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="section-pad relative flex min-h-svh w-full flex-col justify-end overflow-hidden pt-32 pb-24"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <motion.div
          className="absolute -top-40 -left-20 h-[600px] w-[600px] rounded-full bg-accent opacity-[0.12]"
          style={{ filter: "blur(100px)" }}
          animate={{ scale: [1, 1.05, 1] }}
          transition={{
            duration: 8,
            ease: "easeInOut",
            repeat: Infinity,
          }}
        />
        <motion.div
          className="absolute bottom-20 right-10 h-[500px] w-[500px] rounded-full bg-accent-soft opacity-10"
          style={{ filter: "blur(100px)" }}
          animate={{ scale: [1, 1.05, 1] }}
          transition={{
            duration: 8,
            ease: "easeInOut",
            repeat: Infinity,
            delay: 4,
          }}
        />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-8 px-6">
        <div className="flex items-center gap-3 mb-48">
          <span className="font-mono text-eyebrow uppercase tracking-wide text-text-muted">
            01 / HELLO
          </span>
          <div className="glass flex items-center gap-2 rounded-full px-3 py-1">
            <span className="relative inline-block h-1.5 w-1.5">
              <motion.span
                className="absolute inset-0 rounded-full bg-emerald-500"
                animate={{ scale: [1, 1.4], opacity: [1, 0] }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "easeOut",
                }}
              />
              <span className="absolute inset-0 rounded-full bg-emerald-500" />
            </span>
            <span className="font-mono text-eyebrow text-accent-deep">
              AVAILABLE FOR WORK
            </span>
          </div>
        </div>

        <h1
          id="hero-heading"
          className="font-sans text-display font-medium leading-none tracking-tighter text-text-primary"
        >
          <motion.span
            className="block"
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: easeOutExpo, delay: 0.1 }}
          >
            Muhammad
          </motion.span>
          <motion.span
            className="font-display-italic block text-accent"
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: easeOutExpo, delay: 0.25 }}
          >
            Imran
          </motion.span>
        </h1>

        <motion.p
          className="max-w-2xl font-sans text-xl leading-relaxed text-text-muted md:text-2xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: easeOutExpo, delay: 0.5 }}
        >
          AI/ML developer building production platforms, automation pipelines,
          and AI-integrated systems from the ground up.
        </motion.p>

        <motion.div
          className="mt-4 flex flex-wrap gap-3"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: easeOutExpo, delay: 0.7 }}
        >
          <a
            href="#projects"
            className="glass-strong group inline-flex items-center gap-2 rounded-full px-6 py-3 font-sans text-sm font-medium text-text-primary"
          >
            See selected work
            <ArrowDiagonal className="transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-1" />
          </a>
          <a
            href="mailto:muhammadimranf23@nutech.edu.pk"
            className="glass inline-flex items-center rounded-full px-6 py-3 font-sans text-sm font-medium text-text-primary"
          >
            Get in touch
          </a>
        </motion.div>
      </div>

      <motion.aside
        className="glass absolute bottom-12 right-12 z-20 hidden max-w-xs rounded-2xl p-5 md:block"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: easeOutExpo, delay: 1.0 }}
      >
        <span className="font-mono text-eyebrow uppercase text-text-muted">
          NOW BUILDING
        </span>
        <ul className="mt-3 flex flex-col gap-2">
          <li className="flex items-center justify-between">
            <span className="font-sans font-medium text-text-primary">
              Updater.sk
            </span>
            <ArrowDiagonal className="text-accent" />
          </li>
          <li className="flex items-center justify-between">
            <span className="font-sans font-medium text-text-primary">
              Placefy
            </span>
            <ArrowDiagonal className="text-accent" />
          </li>
        </ul>
        <div className="mt-4 border-t border-border-subtle pt-3">
          <span className="font-mono text-eyebrow text-text-muted">
            ISLAMABAD, PK
          </span>
        </div>
      </motion.aside>

      <div className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-3">
        <div
          className="relative h-10 w-px overflow-hidden"
          style={{
            background:
              "linear-gradient(to bottom, transparent, var(--color-accent))",
          }}
        >
          <motion.div
            className="absolute left-0 h-2 w-px bg-accent"
            initial={{ top: 0, opacity: 1 }}
            animate={{ top: [0, 32], opacity: [1, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeIn" }}
          />
        </div>
        <span className="font-mono text-eyebrow uppercase tracking-wide text-text-muted">
          SCROLL
        </span>
      </div>
    </section>
  );
}
