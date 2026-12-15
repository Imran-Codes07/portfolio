import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PlacefyTabs from "../../components/PlacefyTabs";
import Reveal from "../../components/Reveal";
import UpdaterTabs from "../../components/UpdaterTabs";
import { CASES } from "../../data";

export function generateStaticParams() {
  return CASES.map((c) => ({ slug: c.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = CASES.find((x) => x.slug === slug);
  return c ? { title: `${c.title} case study`, description: c.line } : {};
}

export default async function CasePage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const i = CASES.findIndex((x) => x.slug === slug);
  if (i === -1) notFound();
  const c = CASES[i];
  const next = CASES[(i + 1) % CASES.length];

  return (
    <article>
      <header className="wrap pt-28 md:pt-36">
        <Reveal>
          <Link href="/work" className="group inline-flex items-center gap-2 text-sm text-ink-2 hover:text-ink">
            <span aria-hidden className="transition-transform group-hover:-translate-x-1">←</span> All work
          </Link>
          <p className="label mt-10 text-signal">
            Case 0{i + 1} · {c.kicker}
          </p>
          <h1 className="mt-4 font-serif text-[clamp(3.5rem,11vw,9rem)] leading-[0.9] tracking-[-0.03em]">{c.title}</h1>
        </Reveal>
      </header>

      <section className="wrap pt-10 pb-24 md:pt-14 md:pb-32">
        <Reveal delay={0.1}>{c.slug === "placefy" ? <PlacefyTabs /> : <UpdaterTabs />}</Reveal>
      </section>

      <nav aria-label="Next case study" className="wrap pb-24 md:pb-32">
        <Link
          href={`/work/${next.slug}`}
          className="group flex flex-wrap items-end justify-between gap-6 rounded-3xl border border-rule bg-paper-2 p-7 transition-colors duration-300 hover:border-signal md:p-10"
        >
          <span>
            <span className="label text-ink-3">Next case</span>
            <span className="mt-3 block font-serif text-5xl transition-colors group-hover:text-signal md:text-6xl">{next.title}</span>
          </span>
          <span
            aria-hidden
            className="grid h-14 w-14 place-items-center rounded-full bg-signal text-xl text-white transition-transform duration-300 group-hover:translate-x-1"
          >
            →
          </span>
        </Link>
      </nav>
    </article>
  );
}
