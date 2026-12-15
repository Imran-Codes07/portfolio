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
        <p className="label text-accent">{eyebrow}</p>
        <h1 className="display mt-5 max-w-5xl text-mega text-balance [&_em]:serif-i">{title}</h1>
        {intro ? <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-2 text-pretty">{intro}</p> : null}
      </Reveal>
    </header>
  );
}
