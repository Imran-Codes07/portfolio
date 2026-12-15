import Reveal from "./Reveal";

export default function PageHeader({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
}) {
  return (
    <header className="wrap pt-32 pb-12 md:pt-40 md:pb-16">
      <Reveal>
        <p className="label text-signal">{eyebrow}</p>
        <h1 className="mt-5 max-w-4xl font-serif text-mega tracking-[-0.02em] text-balance">{title}</h1>
        {intro ? <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-2 text-pretty">{intro}</p> : null}
      </Reveal>
    </header>
  );
}
