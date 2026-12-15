"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useId, useRef, useState } from "react";
import clsx from "clsx";

export type Tab = { id: string; label: string; content: React.ReactNode };

/** Accessible tabs: arrow keys move between tabs, the panel slides in on change. */
export default function Tabs({ tabs, dark = false }: { tabs: Tab[]; dark?: boolean }) {
  const [active, setActive] = useState(0);
  const [dir, setDir] = useState(1);
  const reduce = useReducedMotion();
  const base = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const go = (i: number) => {
    const next = (i + tabs.length) % tabs.length;
    setDir(next > active ? 1 : -1);
    setActive(next);
    refs.current[next]?.focus();
  };

  return (
    <div>
      <div
        role="tablist"
        aria-orientation="horizontal"
        className={clsx(
          "-mx-[var(--gutter)] flex gap-1 overflow-x-auto px-[var(--gutter)] pb-px [scrollbar-width:none] md:mx-0 md:px-0",
          dark ? "border-b border-console-rule" : "border-b border-rule",
        )}
      >
        {tabs.map((t, i) => {
          const on = i === active;
          return (
            <button
              key={t.id}
              ref={(el) => {
                refs.current[i] = el;
              }}
              role="tab"
              id={`${base}-tab-${t.id}`}
              aria-selected={on}
              aria-controls={`${base}-panel-${t.id}`}
              tabIndex={on ? 0 : -1}
              onClick={() => {
                setDir(i > active ? 1 : -1);
                setActive(i);
              }}
              onKeyDown={(e) => {
                if (e.key === "ArrowRight") go(i + 1);
                if (e.key === "ArrowLeft") go(i - 1);
              }}
              className={clsx(
                "relative shrink-0 px-4 py-3 text-sm whitespace-nowrap transition-colors",
                on ? (dark ? "text-console-ink" : "text-ink") : dark ? "text-console-dim hover:text-console-ink" : "text-ink-3 hover:text-ink",
              )}
            >
              <span className="font-mono text-[11px] opacity-60">0{i + 1}</span> {t.label}
              {on ? (
                <motion.span
                  layoutId={`${base}-underline`}
                  className={clsx("absolute inset-x-2 -bottom-px h-0.5 rounded-full", dark ? "bg-accent" : "bg-signal")}
                  transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 500, damping: 40 }}
                />
              ) : null}
            </button>
          );
        })}
      </div>

      <div className="relative pt-8 md:pt-10">
        <AnimatePresence mode="wait" initial={false} custom={dir}>
          <motion.div
            key={tabs[active].id}
            role="tabpanel"
            id={`${base}-panel-${tabs[active].id}`}
            aria-labelledby={`${base}-tab-${tabs[active].id}`}
            tabIndex={0}
            custom={dir}
            initial={reduce ? { opacity: 0 } : { opacity: 0, x: 24 * dir }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, x: -24 * dir }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="outline-none"
          >
            {tabs[active].content}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
