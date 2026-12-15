import { PRINCIPLES, STACK } from "../data";
import Reveal from "./Reveal";

export default function Approach() {
  return (
    <section id="approach" aria-labelledby="approach-title" className="scroll-mt-20 bg-console pt-20 pb-28 text-console-ink md:pt-28 md:pb-36">
      <div className="wrap">
        <Reveal className="mb-14 grid gap-6 border-t border-console-rule pt-6 md:mb-20 md:grid-cols-12">
          <p className="label text-console-dim md:col-span-3">
            <span className="text-signal">03</span> / Approach
          </p>
          <h2 id="approach-title" className="font-serif text-title tracking-[-0.01em] text-balance md:col-span-9">
            The interesting part of AI is rarely the model. <em className="text-console-dim">It&apos;s everything that has to be true for it to matter.</em>
          </h2>
        </Reveal>

        <ol className="grid gap-px overflow-hidden rounded-md bg-console-rule sm:grid-cols-2 lg:grid-cols-3">
          {PRINCIPLES.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 0.05} className="bg-console p-7 md:p-9">
              <p className="font-mono text-xs text-signal">0{i + 1}</p>
              <h3 className="mt-4 font-serif text-2xl leading-snug md:text-[1.75rem]">{p.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-console-dim">{p.body}</p>
            </Reveal>
          ))}
          <Reveal as="li" delay={0.25} className="bg-console-2 p-7 md:p-9">
            <p className="font-mono text-xs text-console-dim">Toolbox</p>
            <dl className="mt-4 space-y-4">
              {STACK.map((g) => (
                <div key={g.group}>
                  <dt className="label text-console-dim">{g.group}</dt>
                  <dd className="mt-1 text-[14px] leading-relaxed">{g.items.join(" · ")}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </ol>
      </div>
    </section>
  );
}
