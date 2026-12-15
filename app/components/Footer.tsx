"use client";

import Link from "next/link";
import { useReducedMotion } from "motion/react";
import { PROFILE } from "../data";

const LETTERS = "IMRAN".split("");

export default function Footer() {
  const reduce = useReducedMotion();
  return (
    <footer className="overflow-hidden border-t border-rule bg-deep">
      <div className="wrap grid gap-12 pt-16 pb-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="label text-ink-3">Get in touch</p>
          <a href={`mailto:${PROFILE.emails[0]}`} className="link-u mt-3 inline-block text-2xl tracking-tight uppercase md:text-3xl">
            {PROFILE.emails[0]}
          </a>
          <p className="mt-3 text-sm text-ink-2">Working worldwide from Islamabad, PKT (UTC+5).</p>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-3 gap-6 text-sm md:col-span-6 md:col-start-7">
          <div>
            <p className="label text-ink-3">Site</p>
            <ul className="mt-3 space-y-2">
              {[["/", "Home"], ["/work", "Work"], ["/about", "About"], ["/contact", "Contact"]].map(([h, l]) => (
                <li key={h}><Link href={h} className="link-u text-ink-2 hover:text-ink">{l}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="label text-ink-3">Contact</p>
            <ul className="mt-3 space-y-2">
              {PROFILE.emails.map((e) => (
                <li key={e} className="truncate"><a href={`mailto:${e}`} className="link-u text-ink-2 hover:text-ink">{e.split("@")[0]}@…</a></li>
              ))}
              <li><a href={PROFILE.resume} target="_blank" rel="noopener" className="link-u text-ink-2 hover:text-ink">Resume ↗</a></li>
            </ul>
          </div>
          <div>
            <p className="label text-ink-3">Elsewhere</p>
            <ul className="mt-3 space-y-2">
              <li><a href={PROFILE.linkedin} target="_blank" rel="noopener" className="link-u text-ink-2 hover:text-ink">LinkedIn ↗</a></li>
              <li><a href={PROFILE.github} target="_blank" rel="noopener" className="link-u text-ink-2 hover:text-ink">GitHub ↗</a></li>
            </ul>
          </div>
        </nav>
      </div>

      <div className="wrap">
        <p className="label text-right text-ink-3">Point at the letters</p>
        <div aria-label="Imran" role="img" className="flex select-none justify-between pb-4 leading-[0.8]">
          {LETTERS.map((l, i) => (
            <span
              key={i}
              aria-hidden
              className={`display inline-block cursor-default text-[24vw] font-light text-transparent transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] [-webkit-text-stroke:1px_rgba(238,243,251,0.28)] hover:text-accent hover:[-webkit-text-stroke:1px_#66b2ff] md:text-[21vw] ${reduce ? "" : "hover:-translate-y-[8%]"}`}
            >
              {l}
            </span>
          ))}
        </div>
        <div className="flex flex-wrap justify-between gap-2 border-t border-rule py-5 font-mono text-[11px] text-ink-3">
          <p>© {new Date().getFullYear()} Muhammad Imran</p>
          <p>Built with Next.js, Tailwind and Motion</p>
        </div>
      </div>
    </footer>
  );
}
