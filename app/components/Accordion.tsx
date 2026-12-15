"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useId } from "react";
import clsx from "clsx";

export function AccordionItem({
  open,
  onToggle,
  header,
  children,
  dark = false,
}: {
  open: boolean;
  onToggle: () => void;
  header: React.ReactNode;
  children: React.ReactNode;
  dark?: boolean;
}) {
  const id = useId();
  const reduce = useReducedMotion();
  return (
    <div className={clsx("border-b", dark ? "border-console-rule" : "border-rule")}>
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          id={`${id}-button`}
          onClick={onToggle}
          className="group flex w-full items-center gap-4 py-5 text-left md:py-6"
        >
          <span className="min-w-0 flex-1">{header}</span>
          <span
            aria-hidden
            className={clsx(
              "relative grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-colors duration-300",
              open
                ? "border-signal bg-signal text-white"
                : dark
                  ? "border-console-rule text-console-ink group-hover:border-console-ink"
                  : "border-rule-strong group-hover:border-ink",
            )}
          >
            <span className="absolute h-px w-3 bg-current" />
            <span className={clsx("absolute h-3 w-px bg-current transition-transform duration-300", open && "scale-y-0")} />
          </span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            key="panel"
            id={`${id}-panel`}
            role="region"
            aria-labelledby={`${id}-button`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={reduce ? { duration: 0 } : { duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="pb-7">{children}</div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
