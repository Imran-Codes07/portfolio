import { PROFILE } from "../data";
import CopyButton from "./CopyButton";
import Reveal from "./Reveal";

const LINKS = [
  { label: "LinkedIn", href: PROFILE.linkedin, note: "muhammad-imran-02515b323" },
  { label: "GitHub", href: PROFILE.github, note: "Imran-Codes07" },
  { label: "Resume", href: PROFILE.resume, note: "PDF, 2 pages" },
];

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-20 bg-console text-console-ink">
      <div className="wrap pt-24 pb-16 md:pt-32">
        <Reveal>
          <p className="label text-console-dim">
            <span className="text-signal">05</span> / Contact
          </p>
          <h2 id="contact-title" className="mt-8 max-w-5xl font-serif text-mega tracking-[-0.02em] text-balance">
            Building AI that has to work in the real world? <em className="text-signal">Let&apos;s talk.</em>
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-7" delay={0.05}>
            <p className="label text-console-dim">Email</p>
            <ul className="mt-3 divide-y divide-console-rule border-y border-console-rule">
              {PROFILE.emails.map((e) => (
                <li key={e} className="flex flex-wrap items-center justify-between gap-3 py-4">
                  <a href={`mailto:${e}`} className="link-u text-lg break-all md:text-2xl">
                    {e}
                  </a>
                  <CopyButton value={e} />
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-console-dim">
              Based in {PROFILE.location} ({PROFILE.timezone}). Happy to work remotely across time zones.
            </p>
          </Reveal>

          <Reveal className="lg:col-span-5" delay={0.1}>
            <p className="label text-console-dim">Elsewhere</p>
            <ul className="mt-3 divide-y divide-console-rule border-y border-console-rule">
              {LINKS.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noopener"
                    className="group flex items-center justify-between gap-4 py-4"
                  >
                    <span className="text-lg md:text-2xl">{l.label}</span>
                    <span className="flex items-center gap-3 font-mono text-xs text-console-dim">
                      <span className="hidden sm:inline">{l.note}</span>
                      <span aria-hidden className="text-base text-console-ink transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">
                        ↗
                      </span>
                    </span>
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <footer className="mt-24 flex flex-wrap items-center justify-between gap-4 border-t border-console-rule pt-6 font-mono text-xs text-console-dim">
          <p>© {new Date().getFullYear()} Muhammad Imran</p>
          <p>Next.js · Tailwind · Motion · Vercel</p>
          <a href="#top" className="link-u">
            Back to top ↑
          </a>
        </footer>
      </div>
    </section>
  );
}
