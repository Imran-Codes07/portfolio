"use client";

import { motion, useReducedMotion } from "motion/react";

const MIGRATIONS = Array.from({ length: 21 }, (_, i) => String(i + 8).padStart(4, "0"));

/** 21 migrations, 0008 to 0028, each ticking over to "merged" when the tab opens. */
export default function MigrationLedger() {
  const reduce = useReducedMotion();

  return (
    <div className="mt-7">
      <div className="flex items-baseline justify-between gap-4">
        <p className="font-mono text-xs text-ink-2">RLS migrations</p>
        <p className="font-mono text-xs">
          <span className="text-signal">21 / 21 merged</span>
          <span className="text-ink-3"> · 30+ tables</span>
        </p>
      </div>
      <ol className="mt-3 grid grid-cols-7 gap-1 sm:grid-cols-[repeat(21,minmax(0,1fr))]" aria-label="21 migrations, all merged">
        {MIGRATIONS.map((m, i) => (
          <li key={m} className="relative h-7 overflow-hidden rounded-[2px] bg-rule" title={`migration ${m}`}>
            <motion.span
              aria-hidden
              className="absolute inset-0 origin-bottom bg-signal"
              initial={reduce ? false : { scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ delay: 0.3 + i * 0.05, duration: 0.35, ease: "easeOut" }}
            />
          </li>
        ))}
      </ol>
      <div className="mt-2 flex justify-between font-mono text-[10px] text-ink-3" aria-hidden>
        <span>0008</span>
        <span>0028</span>
      </div>
    </div>
  );
}
