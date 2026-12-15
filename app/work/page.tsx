import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "../components/PageHeader";
import Reveal from "../components/Reveal";
import StatusDot from "../components/StatusDot";
import WorkList from "../components/WorkList";
import { CASES, STATUS_LABEL } from "../data";

export const metadata: Metadata = {
  title: "Work",
  description: "Case studies of Placefy and Updater.sk, plus agents, research and ML projects by Muhammad Imran.",
};

export default function WorkPage() {
  return (
    <>
      <PageHeader
        eyebrow="Work"
        title={
          <>
            Things I&apos;ve shipped, <em className="text-accent">and how.</em>
          </>
        }
        intro="Two case studies first. Open them for the details; the rest is below."
      />

      <section aria-label="Case studies" className="wrap pb-24 md:pb-32">
        <ul className="grid gap-5 md:grid-cols-2">
          {CASES.map((c, i) => (
            <Reveal as="li" key={c.slug} delay={i * 0.08}>
              <Link
                href={`/work/${c.slug}`}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-rule bg-paper-2 p-7 text-console-ink transition-transform duration-500 hover:-translate-y-1 md:p-10"
              >
                <span
                  aria-hidden
                  className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100"
                />
                <div className="on-dark flex items-center justify-between gap-4">
                  <p className="label flex items-center gap-2 text-console-dim">
                    <StatusDot status={c.status} />
                    {STATUS_LABEL[c.status]} · {c.statusText}
                  </p>
                  <span className="font-mono text-xs text-console-dim">Case 0{i + 1}</span>
                </div>
                <h2 className="display mt-14 text-5xl md:text-6xl">{c.title}</h2>
                <p className="mt-2 font-mono text-xs text-accent">{c.kicker}</p>
                <p className="mt-5 max-w-md leading-relaxed text-console-dim">{c.line}</p>
                <div className="mt-12 flex items-end justify-between gap-6 border-t border-console-rule pt-6">
                  <p>
                    <span className="text-5xl font-light tracking-tight">{c.metric}</span>
                    <span className="mt-1 block text-sm text-console-dim">{c.metricLabel}</span>
                  </p>
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-ink text-paper transition-all duration-300 group-hover:rotate-[-45deg] group-hover:bg-accent">
                    <span aria-hidden>→</span>
                    <span className="sr-only">Read the {c.title} case study</span>
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </ul>
      </section>

      <section aria-labelledby="more-title" className="wrap pb-28 md:pb-36">
        <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <h2 id="more-title" className="display text-title">More <span className="serif-i">work.</span></h2>
          <p className="text-sm text-ink-3">Tap a row to open it.</p>
        </Reveal>
        <WorkList />
      </section>
    </>
  );
}
