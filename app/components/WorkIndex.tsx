import { INDEX, STATUS_LABEL } from "../data";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import StatusDot from "./StatusDot";

export default function WorkIndex() {
  return (
    <section id="index" aria-labelledby="index-title" className="wrap scroll-mt-20 pb-28 md:pb-40">
      <SectionHead
        id="index-title"
        index="02"
        label="Index"
        title={
          <>
            Everything else, <em>from agents to research.</em>
          </>
        }
        intro="Client automations, a startup, a research study, a competition and the projects where I learned the fundamentals."
      />
      <ul className="border-t border-ink">
        {INDEX.map((item, i) => (
          <Reveal as="li" key={item.name} delay={Math.min(i, 4) * 0.04} className="group border-b border-rule">
            <div className="grid gap-x-8 gap-y-3 py-7 transition-colors md:grid-cols-12 md:py-8 md:group-hover:bg-paper-2/70">
              <div className="md:col-span-4">
                <p className="label flex items-center gap-2 text-ink-3">
                  <StatusDot status={item.status} className="text-ink-3" />
                  {STATUS_LABEL[item.status]}
                  <span aria-hidden>·</span>
                  {item.kind}
                </p>
                <h3 className="mt-2 font-serif text-3xl leading-tight tracking-tight md:text-[2.1rem]">
                  {item.name}
                  {item.badge ? (
                    <span className="ml-3 inline-block -translate-y-1.5 rounded-full bg-signal px-2.5 py-0.5 align-middle font-mono text-[11px] tracking-wide text-paper">
                      {item.badge}
                    </span>
                  ) : null}
                </h3>
              </div>
              <p className="leading-relaxed text-ink-2 md:col-span-5">{item.body}</p>
              <ul className="flex flex-wrap content-start gap-1.5 md:col-span-3 md:justify-end" aria-label="Tools">
                {item.tags.map((t) => (
                  <li key={t} className="rounded-full border border-rule px-2.5 py-0.5 font-mono text-[11px] text-ink-2">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
