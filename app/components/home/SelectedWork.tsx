import Link from "next/link";
import Reveal from "../Reveal";
import { AutoSenseThumb, KombatThumb, PlacefyThumb, QuantThumb, UpdaterThumb } from "./Thumbs";

const ROWS = [
  { n: "01", title: "Placefy", sub: "Lead developer · Flutter + Supabase", tag: "AI-powered app", year: "2026", href: "/work/placefy", Thumb: PlacefyThumb },
  { n: "02", title: "Updater.sk", sub: "Sole engineer · n8n + Claude API", tag: "LLM pipeline", year: "2026", href: "/work/updater", Thumb: UpdaterThumb },
  { n: "03", title: "AutoSense PK", sub: "Final year project · team of four", tag: "OBD-II + RAG", year: "2026-27", href: "/work", Thumb: AutoSenseThumb },
  { n: "04", title: "Quantization safety", sub: "Research with Inshal Adil", tag: "LLM safety", year: "2026", href: "/work", Thumb: QuantThumb },
  { n: "05", title: "Model Kombat", sub: "Street Fighter II agent · NaSCon'26", tag: "Game AI", year: "2026", href: "/work", Thumb: KombatThumb },
];

export default function SelectedWork() {
  return (
    <section aria-labelledby="sw-title" className="wrap pb-28 md:pb-40">
      <Reveal className="text-center">
        <p className="label text-ink-3">Selected work</p>
        <h2 id="sw-title" className="display mt-4 text-mega">
          Where models <span className="serif-i">meet users.</span>
        </h2>
        <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-ink-2">
          Shipped products, research and competitions. Each one built around the same question: does it hold up for
          real people?
        </p>
      </Reveal>

      <ul className="mt-16 border-t border-rule md:mt-20">
        {ROWS.map((r) => (
          <Reveal as="li" key={r.n} className="border-b border-rule">
            <Link
              href={r.href}
              className="group grid grid-cols-[2.5rem_1fr] items-center gap-x-4 gap-y-4 py-7 md:grid-cols-[3rem_1.3fr_1fr_15rem_4rem] md:gap-x-8 md:py-8"
            >
              <span className="font-mono text-xs text-ink-3">{r.n}.</span>
              <span>
                <span className="display block text-3xl transition-colors duration-300 group-hover:text-accent md:text-4xl">
                  {r.title}
                </span>
                <span className="mt-1 block text-xs text-ink-3">{r.sub}</span>
              </span>
              <span className="col-start-2 md:col-start-auto">
                <span className="inline-block rounded-full border border-rule-strong px-3 py-1 text-xs text-ink-2">{r.tag}</span>
              </span>
              <span className="col-span-2 aspect-[16/10] w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 group-hover:scale-[1.03] md:col-span-1">
                <r.Thumb />
              </span>
              <span className="hidden text-right font-mono text-xs text-ink-3 md:block">© {r.year}</span>
            </Link>
          </Reveal>
        ))}
      </ul>

      <Reveal className="mt-12 flex justify-center">
        <Link
          href="/work"
          className="group inline-flex items-center gap-2 rounded-md bg-signal px-5 py-3 text-sm text-white transition-colors hover:bg-signal-hover"
        >
          See all work
          <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
        </Link>
      </Reveal>
    </section>
  );
}
