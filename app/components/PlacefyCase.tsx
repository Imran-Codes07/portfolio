import { PLACEFY } from "../data";
import Reveal from "./Reveal";
import MigrationLedger from "./MigrationLedger";

function Meta({ k, v }: { k: string; v: React.ReactNode }) {
  return (
    <div className="border-t border-rule pt-3">
      <dt className="label text-ink-3">{k}</dt>
      <dd className="mt-1.5 text-sm leading-snug">{v}</dd>
    </div>
  );
}

export default function PlacefyCase() {
  return (
    <article id="placefy" aria-labelledby="placefy-title" className="scroll-mt-24">
      <Reveal className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="label text-signal">Case 01</p>
          <h3 id="placefy-title" className="mt-3 font-serif text-6xl tracking-tight md:text-8xl">
            Placefy
          </h3>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-2 text-pretty md:text-xl">
            A local discovery app for Nitra, Slovakia: venues, events, pub quizzes, festivals and table
            reservations, with six kinds of user sharing one database. The product owner isn&apos;t
            technical, so I own everything between his idea and the phone in a customer&apos;s hand.
          </p>
        </div>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-5 self-end lg:col-span-5">
          <Meta k="Role" v="Lead developer, repository owner" />
          <Meta k="Client" v="BitPot s.r.o., Slovakia (remote)" />
          <Meta k="Timeline" v="Jul 2026 to now" />
          <Meta
            k="Status"
            v={
              <span className="inline-flex items-center gap-2">
                <span aria-hidden className="dot dot-beta" /> iOS (TestFlight) + web preview
              </span>
            }
          />
        </dl>
      </Reveal>

      <div className="mt-14 grid gap-5 lg:grid-cols-12">
        <Reveal className="rounded-md border border-rule bg-paper-2 p-6 md:p-8 lg:col-span-7">
          <p className="label text-ink-3">The hard part</p>
          <h4 className="mt-3 font-serif text-3xl leading-tight md:text-4xl text-balance">
            One <code className="rounded bg-signal-soft px-1.5 font-mono text-[0.75em] text-signal">allow_all</code>{" "}
            rule left every table open. I closed it without breaking the app.
          </h4>
          <p className="mt-4 max-w-xl leading-relaxed text-ink-2">
            Row Level Security was effectively off across more than 30 Supabase tables. Locking it down
            in one go would have broken six roles at once, so it went out as 21 small migrations, and
            none merged until it cleared four gates.
          </p>
          <ol className="mt-7 grid gap-px overflow-hidden rounded-sm border border-rule bg-rule sm:grid-cols-4">
            {PLACEFY.gates.map((g, i) => (
              <li key={g.name} className="bg-paper-2 p-4">
                <p className="font-mono text-xs text-signal">0{i + 1}</p>
                <p className="mt-2 text-sm font-medium">{g.name}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-2">{g.detail}</p>
              </li>
            ))}
          </ol>
          <MigrationLedger />
        </Reveal>

        <Reveal delay={0.08} className="flex flex-col rounded-md bg-console p-6 text-console-ink md:p-8 lg:col-span-5">
          <p className="label text-console-dim">Caught and fixed before users did</p>
          <ul className="mt-5 flex-1 space-y-0 font-mono text-[13px] leading-relaxed">
            {PLACEFY.bugs.map((b) => (
              <li key={b} className="grid grid-cols-[auto_1fr] gap-3 border-b border-console-rule py-3 last:border-0">
                <span className="text-live-bright" aria-hidden>
                  ✓
                </span>
                <span>
                  <span className="sr-only">Fixed: </span>
                  {b}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm leading-relaxed text-console-dim">
            The first one mattered most: any signed-in user could have taken over another business&apos;s
            festival page.
          </p>
        </Reveal>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-12">
        <Reveal className="rounded-md border border-rule p-6 md:p-8 lg:col-span-7">
          <p className="label text-ink-3">Also shipped</p>
          <ul className="mt-4 grid gap-x-8 sm:grid-cols-2">
            {PLACEFY.shipped.map((s) => (
              <li key={s} className="border-b border-rule py-3 text-[15px] leading-snug">
                {s}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.08} className="rounded-md border border-rule p-6 md:p-8 lg:col-span-5">
          <p className="label text-ink-3">Race-safe bookings</p>
          <p className="mt-3 leading-relaxed text-ink-2">
            Two people tapping &ldquo;reserve&rdquo; at the same moment can&apos;t both win. Every status
            change checks the current status inside the database function, so the loser fails cleanly.
          </p>
          <pre className="mt-5 overflow-x-auto rounded-sm bg-console p-4 font-mono text-[12.5px] leading-relaxed text-console-ink">
            <code>
              <span className="text-console-dim">-- the pattern, simplified</span>
              {"\n"}
              <span className="text-signal">update</span> reservations{"\n"}
              {"   "}
              <span className="text-signal">set</span> status = <span className="text-live-bright">&apos;confirmed&apos;</span>
              {"\n"}
              {" "}
              <span className="text-signal">where</span> id = p_id{"\n"}
              {"   "}
              <span className="text-signal">and</span> status = <span className="text-live-bright">&apos;pending&apos;</span>;{"\n\n"}
              <span className="text-console-dim">-- counters never go negative</span>
              {"\n"}
              greatest(count - 1, 0)
            </code>
          </pre>
        </Reveal>
      </div>

      <Reveal className="mt-6 flex flex-wrap gap-2" delay={0.05}>
        {PLACEFY.stack.map((t) => (
          <span key={t} className="rounded-full border border-rule px-3 py-1 font-mono text-xs text-ink-2">
            {t}
          </span>
        ))}
      </Reveal>
    </article>
  );
}
