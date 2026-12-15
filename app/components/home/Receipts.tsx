import GlowCard from "../GlowCard";
import Reveal from "../Reveal";

type R = { k: string; v: string; d: string };

const A: R[] = [
  { k: "Placefy", v: "21 / 21", d: "Security migrations merged, each through four gates before it touched production." },
  { k: "Updater.sk", v: "$0.026", d: "To research, write and file one Slovak news article with the Claude API." },
  { k: "NaSCon'26", v: "Top 4", d: "Model Kombat: a Street Fighter II agent that plays all 12 characters." },
  { k: "Placefy", v: "6 roles", d: "Six kinds of user, from guests to admins, sharing one secured database." },
  { k: "Research", v: "10 languages", d: "Jailbreak resistance measured after quantization, judged by Llama Guard 3." },
];
const B: R[] = [
  { k: "Voice agent", v: "+60%", d: "Operational throughput for a real-estate client within two weeks of going live." },
  { k: "Placefy", v: "~30 screens", d: "Rebuilt from Figma to Flutter without touching the logic underneath." },
  { k: "Servemind", v: "Team of 5", d: "Led as founder, with technical sign-off on every deliverable." },
  { k: "Placefy", v: "5 bugs", d: "Production bugs caught by audit, including a festival ownership takeover." },
  { k: "Inbox agent", v: "0 triage", d: "Manual email sorting removed: spam, HR routing, replies and archiving automated." },
];

function Row({ items, reverse }: { items: R[]; reverse?: boolean }) {
  const all = [...items, ...items];
  return (
    <div className="marquee-host overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
      <ul className={`marquee gap-5 py-2 ${reverse ? "marquee-reverse" : ""}`} style={{ ["--marquee-speed" as string]: "70s" }}>
        {all.map((r, i) => (
          <GlowCard as="li" key={i} className="w-[22rem] shrink-0 p-7 md:w-[26rem]">
            <div aria-hidden={i >= items.length} className="flex h-full flex-col">
              <div className="flex items-center justify-between">
                <span className="label text-accent">{r.k}</span>
                <span className="flex gap-1" aria-hidden>
                  {[0, 1, 2].map((j) => (
                    <span key={j} className="h-1 w-1 rounded-full bg-signal" />
                  ))}
                </span>
              </div>
              <p className="mt-6 text-4xl font-light tracking-tight md:text-5xl">{r.v}</p>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-2">{r.d}</p>
            </div>
          </GlowCard>
        ))}
      </ul>
    </div>
  );
}

export default function Receipts() {
  return (
    <section aria-labelledby="rc-title" className="py-24 md:py-36">
      <Reveal className="wrap text-center">
        <p className="label text-ink-3">Receipts · 2026</p>
        <h2 id="rc-title" className="display mt-4 text-mega">
          Proof, <span className="serif-i">not adjectives.</span>
        </h2>
        <p className="mx-auto mt-4 max-w-md text-[15px] text-ink-2">Every number here comes from shipped work. Ask me about any of them.</p>
      </Reveal>
      <div className="mt-16 space-y-5">
        <Row items={A} />
        <Row items={B} reverse />
      </div>
    </section>
  );
}
