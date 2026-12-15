"use client";

import { motion, useReducedMotion } from "motion/react";
import { STATUS_LABEL, SYSTEMS } from "../data";
import StatusDot from "./StatusDot";

const STATUS_TEXT: Record<string, string> = {
  live: "text-live-bright",
  beta: "text-live-bright/80",
  building: "text-build-bright",
  done: "text-console-ink",
  archived: "text-console-dim",
};

export default function StatusBoard() {
  const reduce = useReducedMotion();
  return (
    <figure
      aria-label="Status of the systems Muhammad has built"
      className="overflow-hidden rounded-md bg-console text-console-ink shadow-[0_30px_60px_-30px_rgba(22,21,15,0.55)] ring-1 ring-black/40"
    >
      <div className="flex items-center justify-between border-b border-console-rule px-4 py-2.5">
        <div className="flex gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-console-ink/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-console-ink/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-console-ink/15" />
        </div>
        <p className="font-mono text-[11px] text-console-dim">imran@prod: ~/systems</p>
        <p className="font-mono text-[11px] text-console-dim">Dec 2026</p>
      </div>

      <div className="px-4 pt-4 pb-5 font-mono text-[13px] leading-relaxed sm:px-5">
        <p className="text-console-dim">
          <span className="text-signal">$</span> systems --status
        </p>
        <ul className="mt-3 divide-y divide-console-rule">
          {SYSTEMS.map((s, i) => (
            <motion.li
              key={s.id}
              initial={reduce ? false : { opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.35 + i * 0.12, duration: 0.4, ease: "easeOut" }}
            >
              <a
                href={s.href}
                className="grid grid-cols-[1fr_auto] items-baseline gap-x-4 gap-y-0.5 py-2 transition-colors hover:bg-console-2 sm:grid-cols-[8.5rem_6rem_1fr]"
              >
                <span className="text-console-ink">{s.id}</span>
                <span className={`flex items-center gap-2 ${STATUS_TEXT[s.status]}`}>
                  <StatusDot status={s.status} />
                  {STATUS_LABEL[s.status]}
                </span>
                <span className="col-span-2 text-console-dim sm:col-span-1">{s.note}</span>
              </a>
            </motion.li>
          ))}
        </ul>
        <motion.p
          className="mt-3 text-console-dim"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35 + SYSTEMS.length * 0.12 + 0.1 }}
        >
          <span className="text-signal">$</span> <span aria-hidden className="caret text-console-ink" />
        </motion.p>
      </div>
      <figcaption className="sr-only">
        A terminal-style list of systems: Placefy in beta, Updater.sk live, a voice agent delivered,
        AutoSense PK in progress, quantization safety research done, and Servemind archived.
      </figcaption>
    </figure>
  );
}
