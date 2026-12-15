"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import clsx from "clsx";
import { PROFILE } from "../data";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const isActive = (path: string, href: string) => (href === "/" ? path === "/" : path.startsWith(href));

export default function Nav() {
  const path = usePathname();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu on Escape and lock page scroll while it is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={clsx(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled && !open ? "border-b border-rule bg-paper/90 backdrop-blur-md" : "border-b border-transparent",
      )}
    >
      <nav aria-label="Main" className="wrap flex h-16 items-center justify-between gap-6">
        <Link href="/" className="relative z-[60] flex items-center gap-2.5 font-mono text-sm" onClick={() => setOpen(false)}>
          <span className="grid h-7 w-7 place-items-center rounded-md bg-signal font-serif text-base text-white italic">
            i
          </span>
          <span>
            muhammad<span className="text-signal">.</span>imran
          </span>
        </Link>

        <ul className="hidden items-center gap-1 rounded-full border border-rule bg-paper-2 p-1 md:flex">
          {LINKS.map((l) => {
            const on = isActive(path, l.href);
            return (
              <li key={l.href} className="relative">
                {on ? (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-ink"
                    transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 34 }}
                  />
                ) : null}
                <Link
                  href={l.href}
                  aria-current={on ? "page" : undefined}
                  className={clsx(
                    "relative z-10 block rounded-full px-4 py-1.5 text-sm transition-colors",
                    on ? "text-white" : "text-ink-2 hover:text-ink",
                  )}
                >
                  {l.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={PROFILE.resume}
            target="_blank"
            rel="noopener"
            className="hidden items-center gap-2 rounded-full bg-signal px-4 py-2 text-sm text-white transition-colors hover:bg-signal-hover sm:inline-flex"
          >
            Resume <span aria-hidden>↓</span>
            <span className="sr-only">(PDF, opens in a new tab)</span>
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="relative z-[60] flex h-10 items-center gap-2 rounded-full border border-rule-strong bg-paper-2 px-4 text-sm md:hidden"
          >
            <span>{open ? "Close" : "Menu"}</span>
            <span aria-hidden className="relative block h-2.5 w-3.5">
              <span
                className={clsx(
                  "absolute left-0 h-px w-full bg-ink transition-all duration-300",
                  open ? "top-1/2 rotate-45" : "top-0",
                )}
              />
              <span
                className={clsx(
                  "absolute left-0 h-px w-full bg-ink transition-all duration-300",
                  open ? "top-1/2 -rotate-45" : "top-full",
                )}
              />
            </span>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            key="menu"
            className="fixed inset-0 z-50 flex flex-col bg-paper px-[var(--gutter)] pt-24 pb-10 md:hidden"
            initial={reduce ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
            animate={reduce ? { opacity: 1 } : { clipPath: "inset(0 0 0% 0)" }}
            exit={reduce ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
          >
            <ul className="flex-1">
              {LINKS.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={reduce ? false : { opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12, transition: { duration: 0.15 } }}
                  transition={{ delay: 0.18 + i * 0.06, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="border-b border-rule"
                >
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    aria-current={isActive(path, l.href) ? "page" : undefined}
                    className="flex items-baseline justify-between py-4"
                  >
                    <span className={clsx("font-serif text-5xl", isActive(path, l.href) && "text-signal italic")}>
                      {l.label}
                    </span>
                    <span className="font-mono text-xs text-ink-3">0{i + 1}</span>
                  </Link>
                </motion.li>
              ))}
            </ul>
            <motion.a
              href={PROFILE.resume}
              target="_blank"
              rel="noopener"
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45 }}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-signal px-5 py-3.5 text-white"
            >
              Download resume ↓
            </motion.a>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
