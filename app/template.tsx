"use client";

import { motion, useReducedMotion } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

// The first page a visitor lands on appears at once; only later
// navigations get the curtain, which names the page being opened.
let hasNavigated = false;

const NAMES: Record<string, string> = {
  "/": "Home",
  "/work": "Work",
  "/work/placefy": "Placefy",
  "/work/updater": "Updater.sk",
  "/about": "About",
  "/contact": "Contact",
};

export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  const path = usePathname();
  const curtain = hasNavigated && !reduce;

  useEffect(() => {
    hasNavigated = true;
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, []);

  return (
    <>
      {curtain ? (
        <motion.div
          aria-hidden
          className="pointer-events-none fixed inset-0 z-[70] grid origin-top place-items-center bg-console"
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          animate={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.7, delay: 0.25, ease: [0.76, 0, 0.24, 1] }}
        >
          <motion.span
            className="font-serif text-6xl text-console-ink italic md:text-8xl"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: [0, 1, 1], y: [16, 0, -8] }}
            transition={{ duration: 0.75, times: [0, 0.4, 1], ease: "easeOut" }}
          >
            {NAMES[path] ?? ""}
          </motion.span>
        </motion.div>
      ) : null}
      <motion.div
        initial={reduce ? false : { opacity: 0, y: curtain ? 32 : 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: curtain ? 0.45 : 0, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </>
  );
}
