import Reveal from "../Reveal";

const A = [
  ["Placefy", "21 / 21 security migrations merged"],
  ["Updater.sk", "$0.026 per published article"],
  ["NaSCon'26", "Top 4 in Model Kombat"],
  ["Placefy", "6 user roles on one database"],
  ["Research", "10 languages evaluated"],
  ["Placefy", "~30 screens, Figma to Flutter"],
];
const B = [
  ["Voice agent", "+60% throughput in two weeks"],
  ["Servemind", "Led a team of five"],
  ["Research", "Judge checked with Cohen's kappa"],
  ["Placefy", "A preview URL for every pull request"],
  ["Inbox agent", "Manual email triage removed"],
  ["Placefy", "5 production bugs caught by audit"],
];

function Row({ items, reverse }: { items: string[][]; reverse?: boolean }) {
  const all = [...items, ...items];
  return (
    <div className="marquee-host overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
      <ul className={`marquee gap-4 py-2 ${reverse ? "marquee-reverse" : ""}`} style={{ ["--marquee-speed" as string]: "60s" }}>
        {all.map(([k, v], i) => (
          <li
            key={i}
            aria-hidden={i >= items.length}
            className="w-72 shrink-0 rounded-xl border border-rule bg-paper-2/70 p-5 md:w-80"
          >
            <p className="label text-accent">{k}</p>
            <p className="mt-3 text-lg leading-snug">{v}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Receipts() {
  return (
    <section aria-labelledby="rc-title" className="py-24 md:py-32">
      <Reveal className="wrap text-center">
        <p className="label text-ink-3">Receipts · 2026</p>
        <h2 id="rc-title" className="display mt-4 text-mega">
          Proof, <span className="serif-i">not adjectives.</span>
        </h2>
        <p className="mx-auto mt-4 max-w-md text-sm text-ink-2">Every number here comes from shipped work. Ask me about any of them.</p>
      </Reveal>
      <div className="mt-14 space-y-4">
        <Row items={A} />
        <Row items={B} reverse />
      </div>
    </section>
  );
}
