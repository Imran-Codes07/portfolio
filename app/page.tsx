import Link from "next/link";
import Portrait from "./components/Portrait";
import Reveal from "./components/Reveal";
import { PROOF } from "./data";

const DOORS = [
  { href: "/work", n: "01", title: "Work", line: "Placefy, Updater.sk and everything else I've built." },
  { href: "/about", n: "02", title: "About", line: "How I work, where I've worked, what I use." },
  { href: "/contact", n: "03", title: "Contact", line: "Email, LinkedIn, GitHub and my resume." },
];

export default function Home() {
  return (
    <>
      <section aria-labelledby="hero-title" className="wrap flex min-h-[92svh] items-center pt-28 pb-12">
        <div className="grid w-full items-center gap-12 md:grid-cols-12 md:gap-8">
          <div className="order-2 md:order-1 md:col-span-7">
            <Reveal>
              <p className="inline-flex items-center gap-2 rounded-full border border-rule bg-paper-2 px-3 py-1.5 text-sm text-ink-2">
                <span aria-hidden className="dot dot-live" />
                Open to AI roles &amp; freelance
              </p>
            </Reveal>
            <Reveal delay={0.06}>
              <h1 id="hero-title" className="mt-7 font-serif text-mega tracking-[-0.02em] text-balance">
                I build AI that survives contact with <em className="text-signal">real users.</em>
              </h1>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-2">
                Muhammad Imran · AI engineer in Islamabad, final-year BS AI at NUTECH.
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link
                  href="/work"
                  className="group inline-flex items-center gap-2 rounded-full bg-signal px-6 py-3.5 text-white transition-colors hover:bg-signal-hover"
                >
                  See my work
                  <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-rule-strong bg-paper-2 px-6 py-3.5 transition-colors hover:border-ink"
                >
                  Get in touch
                </Link>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="order-1 flex justify-center md:order-2 md:col-span-5 md:justify-end">
            <Portrait priority size={420} className="w-[68%] sm:w-[52%] md:w-full" />
          </Reveal>
        </div>
      </section>

      <section aria-label="Results in numbers" className="wrap pb-20 md:pb-28">
        <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-rule bg-rule lg:grid-cols-4">
          {PROOF.map((p, i) => (
            <Reveal as="li" key={p.label} delay={i * 0.06} className="bg-paper-2 p-6 md:p-8">
              <p className="font-serif text-5xl tracking-tight text-ink md:text-6xl">{p.value}</p>
              <p className="mt-3 max-w-[15rem] text-sm leading-snug text-ink-2">{p.label}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      <nav aria-label="Explore" className="wrap pb-24 md:pb-32">
        <ul className="grid gap-4 md:grid-cols-3">
          {DOORS.map((d, i) => (
            <Reveal as="li" key={d.href} delay={i * 0.06}>
              <Link
                href={d.href}
                className="group flex h-full flex-col justify-between gap-10 rounded-2xl border border-rule bg-paper-2 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-signal md:p-8"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-ink-3">{d.n}</span>
                  <span
                    aria-hidden
                    className="grid h-10 w-10 place-items-center rounded-full border border-rule-strong transition-all duration-300 group-hover:rotate-[-45deg] group-hover:border-signal group-hover:bg-signal group-hover:text-white"
                  >
                    →
                  </span>
                </div>
                <div>
                  <p className="font-serif text-4xl">{d.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-ink-2">{d.line}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </ul>
      </nav>
    </>
  );
}
