"use client";

import { useEffect, useState } from "react";
import clsx from "clsx";
import { PROFILE } from "../data";

const LINKS = [
  { href: "#work", label: "Work" },
  { href: "#index", label: "Index" },
  { href: "#approach", label: "Approach" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [active, setActive] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const first = document.querySelector(LINKS[0].href) as HTMLElement | null;
      if (first && window.scrollY + window.innerHeight * 0.5 < first.offsetTop) setActive("");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const sections = LINKS.map((l) => document.querySelector(l.href)).filter(
      (el): el is Element => el !== null,
    );
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  return (
    <header
      className={clsx(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300",
        scrolled
          ? "border-b border-rule bg-paper/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <nav aria-label="Main" className="wrap flex h-16 items-center justify-between gap-6">
        <a href="#top" className="group flex items-center gap-2.5 font-mono text-sm">
          <span className="grid h-7 w-7 place-items-center rounded-[3px] bg-ink font-serif text-base text-paper italic">
            i
          </span>
          <span className="hidden sm:inline">
            muhammad<span className="text-ink-3">.</span>imran
          </span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                aria-current={active === l.href ? "true" : undefined}
                className={clsx(
                  "rounded-full px-3 py-1.5 text-sm transition-colors",
                  active === l.href ? "bg-ink text-paper" : "text-ink-2 hover:text-ink",
                )}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a href="#contact" className="rounded-full px-3 py-1.5 text-sm text-ink-2 hover:text-ink md:hidden">
            Contact
          </a>
          <a
            href={PROFILE.resume}
            target="_blank"
            rel="noopener"
            className="group inline-flex items-center gap-2 rounded-full border border-ink px-3.5 py-1.5 text-sm transition-colors hover:bg-ink hover:text-paper"
          >
            Resume
            <span aria-hidden className="font-mono text-xs transition-transform group-hover:translate-y-0.5">
              ↓
            </span>
            <span className="sr-only">(PDF, opens in a new tab)</span>
          </a>
        </div>
      </nav>
    </header>
  );
}
