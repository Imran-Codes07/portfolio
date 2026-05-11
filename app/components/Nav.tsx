"use client";

import { useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";

export default function Nav() {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (current) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(current > 100);
    if (current > prev && current > 100) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  return (
    <motion.nav
      initial={{ y: 0, scale: 1, x: "-50%" }}
      animate={{
        y: hidden ? "-120%" : 0,
        scale: scrolled ? 0.96 : 1,
        x: "-50%",
      }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      style={{
        boxShadow: scrolled
          ? "var(--glass-shadow-deep), var(--glass-highlight)"
          : undefined,
      }}
      className="glass fixed top-4 left-1/2 z-50 flex w-fit items-center rounded-full px-2 py-2"
    >
      <a
        href="#top"
        className="font-mono text-sm font-medium tracking-wider text-accent px-3"
      >
        MI
      </a>

      <span
        aria-hidden
        className="mx-2 h-4 w-px bg-border-subtle"
        style={{ backgroundColor: "rgba(10, 25, 41, 0.12)" }}
      />

      <a
        href="mailto:muhammadimranf23@nutech.edu.pk"
        className="glass-strong group relative overflow-hidden rounded-full px-4 py-1.5 font-mono text-eyebrow uppercase tracking-wide text-text-primary transition-colors hover:text-accent"
      >
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/60 to-transparent transition-transform duration-500 ease-out group-hover:translate-x-full"
        />
        <span className="relative">Get in touch</span>
      </a>
    </motion.nav>
  );
}
