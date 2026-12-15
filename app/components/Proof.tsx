import { PROOF } from "../data";
import Reveal from "./Reveal";

export default function Proof() {
  return (
    <section aria-label="Results in numbers" className="wrap pb-24 md:pb-32">
      <ul className="grid grid-cols-2 border-t border-l border-rule lg:grid-cols-4">
        {PROOF.map((p, i) => (
          <Reveal as="li" key={p.label} delay={i * 0.06} className="border-r border-b border-rule bg-paper-2/60 p-5 md:p-7">
            <p className="font-serif text-5xl tracking-tight md:text-6xl">{p.value}</p>
            <p className="mt-3 max-w-[16rem] text-sm leading-snug text-ink-2">{p.label}</p>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
