"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

/** Counts up the numeric part of a value like "30+", "$0.026" or "Top 4" once it scrolls into view. */
export default function CountUp({ value }: { value: string }) {
  const m = value.match(/^(\D*)([\d.]+)(.*)$/);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(m && !reduce ? `${m[1]}${(0).toFixed((m[2].split(".")[1] ?? "").length)}${m[3]}` : value);

  useEffect(() => {
    if (!m || !inView || reduce) return;
    const [, pre, num, post] = m;
    const decimals = (num.split(".")[1] ?? "").length;
    const c = animate(0, parseFloat(num), {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setShown(`${pre}${v.toFixed(decimals)}${post}`),
    });
    return () => c.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);

  return (
    <span ref={ref} className="tabular-nums" aria-label={value}>
      {shown}
    </span>
  );
}
