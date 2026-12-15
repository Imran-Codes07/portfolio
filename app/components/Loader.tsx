"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

/**
 * First-visit boot screen: a weights-loading counter that runs to 100, then
 * lifts away. Shown once per browser session and never with reduced motion.
 * An inline script in the layout adds `booting` to <html> before paint so the
 * page never flashes underneath.
 */
export default function Loader() {
  const [show, setShow] = useState(false);
  const [n, setN] = useState(0);

  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("booting")) return;
    try {
      sessionStorage.setItem("mi-boot", "1");
    } catch {}
    const start = performance.now();
    const dur = 1500;
    let id = 0;
    const tick = (t: number) => {
      setShow(true);
      const p = Math.min(1, (t - start) / dur);
      setN(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) id = requestAnimationFrame(tick);
      else
        setTimeout(() => {
          setShow(false);
          root.classList.remove("booting");
        }, 250);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <AnimatePresence>
      {show ? (
        <motion.div
          key="boot"
          aria-hidden
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-8 overflow-hidden bg-deep"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="pointer-events-none absolute -bottom-1/3 left-1/2 h-[70vh] w-[90vw] -translate-x-1/2 rounded-full bg-signal/30 blur-[120px]" />
          <p className="display relative text-5xl md:text-7xl">
            Imran <span className="serif-i">is loading</span>
          </p>
          <div className="relative w-56">
            <div className="h-px w-full bg-rule-strong">
              <div className="h-px bg-accent" style={{ width: `${n}%` }} />
            </div>
            <div className="label mt-3 flex justify-between text-ink-2">
              <span>loading weights</span>
              <span className="tabular-nums">{String(n).padStart(3, "0")}%</span>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
