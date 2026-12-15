import type { Metadata } from "next";
import CopyButton from "../components/CopyButton";
import Reveal from "../components/Reveal";
import GlowCard from "../components/GlowCard";
import { PROFILE } from "../data";

export const metadata: Metadata = {
  title: "Contact",
  description: "Email Muhammad Imran, or find him on LinkedIn and GitHub.",
};

const LINKS = [
  { label: "LinkedIn", href: PROFILE.linkedin, note: "muhammad-imran-02515b323" },
  { label: "GitHub", href: PROFILE.github, note: "Imran-Codes07" },
  { label: "Resume", href: PROFILE.resume, note: "PDF · 2 pages" },
];

export default function ContactPage() {
  return (
    <section className="wrap pt-32 pb-28 md:pt-40 md:pb-36">
      <Reveal>
        <p className="label text-accent">Contact</p>
        <h1 className="display mt-5 max-w-5xl text-mega text-balance [&_em]:serif-i">
          Building AI that has to work in the real world? <em className="text-accent">Let&apos;s talk.</em>
        </h1>
      </Reveal>

      <div className="mt-16 grid gap-5 lg:grid-cols-12">
        <Reveal delay={0.06} className="rounded-2xl border border-white/[0.08] bg-gradient-to-b from-white/[0.055] to-white/[0.015] p-7 md:p-10 lg:col-span-7">
          <p className="label text-console-dim">Email</p>
          <ul className="mt-4 divide-y divide-console-rule border-y border-console-rule">
            {PROFILE.emails.map((e) => (
              <li key={e} className="flex flex-wrap items-center justify-between gap-3 py-5">
                <a href={`mailto:${e}`} className="link-u text-lg break-all md:text-2xl">
                  {e}
                </a>
                <CopyButton value={e} dark />
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-console-dim">
            {PROFILE.location} · {PROFILE.timezone}. Happy to work remotely across time zones.
          </p>
        </Reveal>

        <Reveal delay={0.12} className="lg:col-span-5">
          <ul className="grid h-full gap-3">
            {LINKS.map((l) => (
              <GlowCard as="li" key={l.label}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener"
                  className="group flex h-full items-center justify-between gap-4 px-6 py-5"
                >
                  <span>
                    <span className="display block text-3xl transition-colors group-hover:text-accent">{l.label}</span>
                    <span className="font-mono text-xs text-ink-3">{l.note}</span>
                  </span>
                  <span
                    aria-hidden
                    className="grid h-10 w-10 place-items-center rounded-full border border-rule-strong transition-all duration-300 group-hover:rotate-45 group-hover:border-signal group-hover:bg-signal group-hover:text-white"
                  >
                    ↑
                  </span>
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </GlowCard>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
