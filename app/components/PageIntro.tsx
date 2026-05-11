"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

export default function PageIntro() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const id = setTimeout(() => setDone(true), 1400);
    return () => clearTimeout(id);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="page-intro"
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="page-intro fixed inset-0 z-[100] flex flex-col items-center justify-center gap-6 bg-bg-base"
        >
          <span className="font-mono text-6xl font-medium text-accent">MI</span>
          <div className="relative h-px w-[200px] bg-border-subtle">
            <motion.div
              className="absolute inset-0 origin-left bg-accent"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1, ease: "easeInOut" }}
            />
          </div>
          <p className="font-mono text-eyebrow uppercase tracking-wide text-text-muted">
            LOADING
            {[0, 0.15, 0.3].map((delay, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3, delay: 0.4 + delay }}
              >
                .
              </motion.span>
            ))}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
