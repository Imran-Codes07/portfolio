import type { Metadata } from "next";
import Portrait from "../components/Portrait";
import Principles from "../components/Principles";
import Reveal from "../components/Reveal";
import Tabs from "../components/Tabs";
import { EDUCATION, EXPERIENCE, PROFILE, STACK } from "../data";

export const metadata: Metadata = {
  title: "About",
  description: "How Muhammad Imran works, where he has worked, and the tools he uses.",
};

const FACTS = [
  ["Based in", `${PROFILE.location} · ${PROFILE.timezone}`],
  ["Studying", "BS Artificial Intelligence, NUTECH, class of 2027"],
  ["Working on", "Placefy, Updater.sk and my final year project"],
];

export default function AboutPage() {
  return (
    <>
      <section className="wrap pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="grid items-center gap-12 md:grid-cols-12 md:gap-16">
          <Reveal className="flex justify-center md:col-span-4 md:justify-start">
            <Portrait size={320} className="w-[60%] md:w-full" />
          </Reveal>
          <Reveal delay={0.08} className="md:col-span-8">
            <p className="label text-accent">About</p>
            <h1 className="display mt-5 text-title text-balance [&_em]:serif-i">
              A model in a notebook isn&apos;t a product. <em className="text-accent">I build the rest.</em>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-2">
              I started with training and tuning models, then learned the half that makes them useful: apps, data
              rules, pipelines and the checks that keep them honest once real people use them.
            </p>
            <dl className="mt-10 grid gap-5 sm:grid-cols-3">
              {FACTS.map(([k, v]) => (
                <div key={k} className="border-t border-rule pt-3">
                  <dt className="label text-ink-3">{k}</dt>
                  <dd className="mt-1.5 text-sm leading-snug">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      <section aria-label="More about Muhammad" className="wrap pb-28 md:pb-36">
        <Reveal>
          <Tabs
            tabs={[
              {
                id: "approach",
                label: "Approach",
                content: <Principles />,
              },
              {
                id: "experience",
                label: "Experience",
                content: (
                  <ol className="border-t border-ink">
                    {EXPERIENCE.map((e) => (
                      <li key={e.role} className="grid gap-2 border-b border-rule py-6 sm:grid-cols-[10rem_1fr] sm:gap-8">
                        <p className="font-mono text-sm text-ink-3 sm:pt-1">{e.when}</p>
                        <div>
                          <h3 className="text-xl font-medium tracking-tight">{e.role}</h3>
                          <p className="mt-1 text-accent">{e.org}</p>
                          <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{e.body}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                ),
              },
              {
                id: "toolbox",
                label: "Toolbox",
                content: (
                  <div className="grid gap-4 sm:grid-cols-2">
                    {STACK.map((g) => (
                      <div key={g.group} className="rounded-2xl border border-rule bg-paper-2 p-6">
                        <h3 className="label text-ink-3">{g.group}</h3>
                        <ul className="mt-4 flex flex-wrap gap-2">
                          {g.items.map((t) => (
                            <li key={t} className="rounded-full bg-accent-soft px-3 py-1 font-mono text-xs text-accent">
                              {t}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                ),
              },
              {
                id: "education",
                label: "Education",
                content: (
                  <div className="grid gap-10 md:grid-cols-2">
                    <ol className="space-y-6">
                      {EDUCATION.map((ed) => (
                        <li key={ed.title} className="border-t border-ink pt-4">
                          <p className="font-mono text-sm text-ink-3">{ed.when}</p>
                          <p className="mt-1.5 font-serif text-3xl leading-tight">{ed.title}</p>
                          <p className="mt-1 text-sm text-ink-2">{ed.org}</p>
                        </li>
                      ))}
                    </ol>
                    <div className="border-t border-ink pt-4">
                      <h3 className="label text-ink-3">Certificates &amp; activities</h3>
                      <ul className="mt-4 space-y-3 leading-relaxed text-ink-2">
                        <li>Building Agents with Generative AI, OpenAI Academy</li>
                        <li>Python Data Visualization, Udemy</li>
                        <li>Security Lead, NUTECH Community Service Club</li>
                        <li>Winner, University Painting Competition 2024</li>
                      </ul>
                    </div>
                  </div>
                ),
              },
            ]}
          />
        </Reveal>
      </section>
    </>
  );
}
