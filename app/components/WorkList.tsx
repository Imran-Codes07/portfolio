"use client";

import { LayoutGroup, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import clsx from "clsx";
import { INDEX, STATUS_LABEL, type Category } from "../data";
import { AccordionItem } from "./Accordion";
import StatusDot from "./StatusDot";

const FILTERS: ("All" | Category)[] = ["All", "Client work", "Research", "Projects"];

export default function WorkList() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [open, setOpen] = useState<string | null>(null);
  const reduce = useReducedMotion();
  const items = INDEX.filter((i) => filter === "All" || i.category === filter);

  return (
    <div>
      <LayoutGroup id="filters">
        <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
          {FILTERS.map((f) => {
            const on = f === filter;
            const count = f === "All" ? INDEX.length : INDEX.filter((i) => i.category === f).length;
            return (
              <button
                key={f}
                type="button"
                aria-pressed={on}
                onClick={() => {
                  setFilter(f);
                  setOpen(null);
                }}
                className={clsx(
                  "relative rounded-full border px-4 py-2 text-sm transition-colors",
                  on ? "border-ink text-paper" : "border-rule-strong text-ink-2 hover:border-ink hover:text-ink",
                )}
              >
                {on ? (
                  <motion.span
                    layoutId="filter-pill"
                    className="absolute inset-0 rounded-full bg-ink"
                    transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 450, damping: 36 }}
                  />
                ) : null}
                <span className="relative">
                  {f} <span className="font-mono text-[11px] opacity-60">{count}</span>
                </span>
              </button>
            );
          })}
        </div>
      </LayoutGroup>

      <motion.div layout={!reduce} className="mt-8 border-t border-ink">
        {items.map((item) => (
          <motion.div
            key={item.name}
            layout={!reduce}
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <AccordionItem
              open={open === item.name}
              onToggle={() => setOpen(open === item.name ? null : item.name)}
              header={
                <span className="grid gap-1 md:grid-cols-[1fr_auto] md:items-baseline md:gap-6">
                  <span className="text-2xl leading-tight tracking-tight md:text-3xl">
                    {item.name}
                    {item.badge ? (
                      <span className="ml-3 inline-block -translate-y-1 rounded-full bg-signal px-2.5 py-0.5 align-middle font-mono text-[11px] text-white">
                        {item.badge}
                      </span>
                    ) : null}
                  </span>
                  <span className="label flex items-center gap-2 text-ink-3">
                    <StatusDot status={item.status} />
                    {STATUS_LABEL[item.status]} · {item.kind}
                  </span>
                </span>
              }
            >
              <div className="grid gap-5 md:grid-cols-12">
                <p className="max-w-2xl leading-relaxed text-ink-2 md:col-span-8">{item.body}</p>
                <ul className="flex flex-wrap content-start gap-1.5 md:col-span-4 md:justify-end" aria-label="Tools">
                  {item.tags.map((t) => (
                    <li key={t} className="rounded-full bg-accent-soft px-2.5 py-1 font-mono text-[11px] text-accent">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </AccordionItem>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
