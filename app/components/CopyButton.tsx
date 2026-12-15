"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import clsx from "clsx";

export default function CopyButton({ value, dark = false }: { value: string; dark?: boolean }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        } catch {
          window.location.href = `mailto:${value}`;
        }
      }}
      className={clsx(
        "relative inline-flex h-8 w-20 items-center justify-center overflow-hidden rounded-full border font-mono text-xs transition-colors",
        copied
          ? "border-signal bg-signal text-white"
          : dark
            ? "border-console-rule text-console-dim hover:border-console-ink hover:text-console-ink"
            : "border-rule-strong text-ink-2 hover:border-ink hover:text-ink",
      )}
      aria-label={`Copy ${value}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={copied ? "y" : "n"}
          aria-live="polite"
          initial={{ y: 12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -12, opacity: 0 }}
          transition={{ duration: 0.18 }}
        >
          {copied ? "copied ✓" : "copy"}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
