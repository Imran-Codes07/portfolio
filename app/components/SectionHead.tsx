import Reveal from "./Reveal";

export default function SectionHead({
  index,
  label,
  title,
  intro,
  id,
}: {
  index: string;
  label: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  id: string;
}) {
  return (
    <Reveal className="mb-12 grid gap-6 border-t border-rule-strong pt-6 md:mb-16 md:grid-cols-12">
      <p className="label text-ink-3 md:col-span-3">
        <span className="text-signal">{index}</span> / {label}
      </p>
      <div className="md:col-span-9">
        <h2 id={id} className="font-serif text-title tracking-[-0.01em] text-balance">
          {title}
        </h2>
        {intro ? <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-2 text-pretty">{intro}</p> : null}
      </div>
    </Reveal>
  );
}
