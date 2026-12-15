import { PROFILE } from "../data";
import StatusBoard from "./StatusBoard";
import Reveal from "./Reveal";

export default function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="wrap pt-28 pb-16 md:pt-36 md:pb-24">
      <div className="grid items-end gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <Reveal>
            <p className="label flex flex-wrap items-center gap-x-3 gap-y-2 text-ink-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-rule-strong bg-paper-2 px-2.5 py-1 text-ink">
                <span aria-hidden className="dot dot-live" />
                Open to AI roles & freelance
              </span>
              <span>{PROFILE.role}</span>
              <span aria-hidden className="text-ink-3">/</span>
              <span>{PROFILE.location}</span>
            </p>
          </Reveal>

          <Reveal delay={0.05}>
            <h1 id="hero-title" className="mt-8 font-serif text-mega tracking-[-0.02em] text-balance">
              I build AI that survives contact with <em className="text-signal">real users.</em>
            </h1>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink-2 text-pretty md:text-xl">
              I&apos;m Muhammad Imran, an AI engineer and final-year AI student at NUTECH. A model in a
              notebook isn&apos;t a product, so I build the rest: the app, the data rules, the pipeline,
              and the checks that keep it honest once people use it.
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="group inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-paper transition-transform hover:-translate-y-0.5"
              >
                See the work
                <span aria-hidden className="transition-transform group-hover:translate-y-0.5">↓</span>
              </a>
              <a
                href={`mailto:${PROFILE.emails[0]}`}
                className="inline-flex items-center gap-2 rounded-full border border-rule-strong px-5 py-3 transition-colors hover:border-ink"
              >
                {PROFILE.emails[0]}
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="lg:col-span-5">
          <StatusBoard />
        </Reveal>
      </div>
    </section>
  );
}
