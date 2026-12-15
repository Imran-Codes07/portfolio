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
  const [hover, setHover] = useState<string | null>(null);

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
        scrolled && !open ? "bg-paper/70 backdrop-blur-md" : "",
      )}
    >
      <nav aria-label="Main" className="wrap relative flex h-[72px] items-center justify-between gap-6">
        <Link href="/" className="relative z-[60] flex items-center gap-2.5 font-mono text-sm" onClick={() => setOpen(false)}>
          <span className="flex h-9 items-center rounded-md border border-rule-strong px-2.5 font-sans text-sm font-medium tracking-[0.2em]">
            M<span className="text-accent">·</span>I
          </span>
        </Link>

        <ul
          onPointerLeave={() => setHover(null)}
          className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-0.5 rounded-full border border-rule bg-paper-2/70 p-1 backdrop-blur-md md:flex">
          {LINKS.map((l) => {
            const on = isActive(path, l.href);
            return (
              <li key={l.href} className="relative" onPointerEnter={() => setHover(l.href)}>
                {on ? (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-paper-3 ring-1 ring-rule-strong"
                    transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 34 }}
                  />
                ) : null}
                {hover === l.href ? (
                  <motion.span
                    layoutId="nav-hover"
                    className="absolute inset-x-3 -bottom-[5px] h-[2px] rounded-full bg-signal shadow-[0_0_12px_rgba(0,85,255,0.9)]"
                    transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 500, damping: 38 }}
                  />
                ) : null}
                <Link
                  href={l.href}
                  aria-current={on ? "page" : undefined}
                  className={clsx(
                    "relative z-10 block rounded-full px-4 py-1.5 text-[13px] transition-colors",
                    on ? "text-ink" : "text-ink-2 hover:text-ink",
                  )}
                >
                  {l.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <div className="relative hidden sm:block">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 rounded-xl border border-white/10 bg-gradient-to-b from-white/[0.09] to-white/[0.02] py-1.5 pr-1.5 pl-2 text-[13px] font-medium shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-md transition-colors hover:border-accent/50"
            >
              <span className="grid h-7 w-7 place-items-center rounded-full bg-signal shadow-[0_0_14px_rgba(0,85,255,0.7)]">
                <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="white" strokeWidth="1.4" aria-hidden>
                  <rect x="2" y="3.5" width="12" height="9" rx="1.5" />
                  <path d="M2.5 4.5 8 9l5.5-4.5" />
                </svg>
              </span>
              Start a project
              <span className="grid h-7 w-7 place-items-center rounded-lg border border-white/15 transition-transform duration-300 group-hover:translate-x-0.5">
                →
              </span>
            </Link>
            <LocalTime />
          </div>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="relative z-[60] flex h-10 items-center gap-2 rounded-full border border-rule-strong bg-paper-2/80 px-4 text-sm backdrop-blur-md md:hidden"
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
            className="fixed inset-0 z-50 flex flex-col bg-deep px-[var(--gutter)] pt-24 pb-10 md:hidden"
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
                    <span className={clsx("display text-5xl", isActive(path, l.href) && "serif-i")}>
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

/** Muhammad's local time, so visitors know when he is likely to reply. */
function LocalTime() {
  const [t, setT] = useState("");
  useEffect(() => {
    const f = () =>
      setT(
        new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Karachi" }).format(new Date()),
      );
    const id = setInterval(f, 30_000);
    const first = setTimeout(f, 0);
    return () => {
      clearInterval(id);
      clearTimeout(first);
    };
  }, []);
  return (
    <span className="absolute top-full right-1 mt-1.5 flex items-center gap-1.5 text-[11px] whitespace-nowrap text-ink-3">
      <span className="h-1 w-1 rounded-full bg-live" />
      {t ? `${t} in Islamabad` : "Islamabad, UTC+5"}
    </span>
  );
}
