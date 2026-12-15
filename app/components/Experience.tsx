import { EDUCATION, EXPERIENCE } from "../data";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="wrap scroll-mt-20 pt-28 pb-28 md:pt-40 md:pb-40">
      <SectionHead
        id="experience-title"
        index="04"
        label="Experience"
        title={
          <>
            Where I&apos;ve <em>shipped from.</em>
          </>
        }
      />
      <div className="grid gap-16 lg:grid-cols-12">
        <ol className="lg:col-span-8">
          {EXPERIENCE.map((e, i) => (
            <Reveal as="li" key={e.role + e.when} delay={i * 0.05} className="grid gap-2 border-b border-rule py-6 sm:grid-cols-[9.5rem_1fr] sm:gap-8">
              <p className="font-mono text-sm text-ink-3 sm:pt-1">{e.when}</p>
              <div>
                <h3 className="text-xl font-medium tracking-tight">{e.role}</h3>
                <p className="mt-1 text-ink-2">{e.org}</p>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{e.body}</p>
              </div>
            </Reveal>
          ))}
        </ol>

        <Reveal className="lg:col-span-4" delay={0.1}>
          <h3 className="label text-ink-3">Education</h3>
          <ol className="mt-4 space-y-6">
            {EDUCATION.map((ed) => (
              <li key={ed.title} className="border-t border-rule pt-4">
                <p className="font-mono text-sm text-ink-3">{ed.when}</p>
                <p className="mt-1.5 font-serif text-2xl leading-tight">{ed.title}</p>
                <p className="mt-1 text-sm text-ink-2">{ed.org}</p>
              </li>
            ))}
          </ol>
          <h3 className="label mt-10 text-ink-3">Also</h3>
          <ul className="mt-4 space-y-2 border-t border-rule pt-4 text-sm leading-relaxed text-ink-2">
            <li>Building Agents with Generative AI, OpenAI Academy</li>
            <li>Python Data Visualization, Udemy</li>
            <li>Security Lead, NUTECH Community Service Club</li>
            <li>Winner, University Painting Competition 2024</li>
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
