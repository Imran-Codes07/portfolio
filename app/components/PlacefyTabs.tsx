import { PLACEFY } from "../data";
import { Chips, Meta, PanelTitle, StatusLine } from "./CaseParts";
import MigrationLedger from "./MigrationLedger";
import Tabs from "./Tabs";

export default function PlacefyTabs() {
  return (
    <Tabs
      tabs={[
        {
          id: "overview",
          label: "Overview",
          content: (
            <div className="space-y-10">
              <PanelTitle sub="The product owner isn't technical, so I own everything between his idea and the phone in a customer's hand: screens, database, security and releases.">
                Venues, events, pub quizzes, festivals and table reservations for Nitra, Slovakia.
              </PanelTitle>
              <Meta
                items={[
                  { k: "Role", v: "Lead developer, repo owner" },
                  { k: "Client", v: "BitPot s.r.o., Slovakia" },
                  { k: "Timeline", v: "Jul 2026 to now" },
                  { k: "Status", v: <StatusLine status="beta" text="iOS TestFlight + web" /> },
                ]}
              />
              <Chips items={PLACEFY.stack} />
            </div>
          ),
        },
        {
          id: "security",
          label: "Security",
          content: (
            <div>
              <PanelTitle sub="Row Level Security was effectively off across 30+ tables. Fixing it in one go would have broken six roles at once, so it shipped as 21 small migrations.">
                One <code className="rounded-md bg-accent-soft px-1.5 font-mono text-[0.75em] text-accent">allow_all</code> rule left every table open.
              </PanelTitle>
              <ol className="grid gap-px overflow-hidden rounded-2xl border border-rule bg-rule sm:grid-cols-4">
                {PLACEFY.gates.map((g, i) => (
                  <li key={g.name} className="bg-paper-2 p-5">
                    <p className="font-mono text-xs text-accent">0{i + 1}</p>
                    <p className="mt-2 font-medium">{g.name}</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-2">{g.detail}</p>
                  </li>
                ))}
              </ol>
              <MigrationLedger />
            </div>
          ),
        },
        {
          id: "bugs",
          label: "Bugs fixed",
          content: (
            <div className="grid gap-8 md:grid-cols-12">
              <div className="md:col-span-5">
                <PanelTitle sub="Found by auditing the code and data, before a user could hit them.">
                  Five production bugs, caught early.
                </PanelTitle>
              </div>
              <ul className="rounded-2xl bg-console p-6 font-mono text-[13px] text-console-ink md:col-span-7 md:p-8">
                {PLACEFY.bugs.map((b, i) => (
                  <li key={b} className="grid grid-cols-[auto_1fr] gap-4 border-b border-console-rule py-3.5 last:border-0">
                    <span className="text-accent">0{i + 1}</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          ),
        },
        {
          id: "shipped",
          label: "Shipped",
          content: (
            <div>
              <PanelTitle>What went out to users.</PanelTitle>
              <ul className="grid gap-3 sm:grid-cols-2">
                {PLACEFY.shipped.map((s) => (
                  <li key={s} className="flex gap-3 rounded-xl border border-rule bg-paper-2 p-4 leading-snug">
                    <span aria-hidden className="mt-1 text-accent">✓</span>
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          ),
        },
        {
          id: "bookings",
          label: "Bookings",
          content: (
            <div className="grid gap-8 md:grid-cols-12">
              <div className="md:col-span-5">
                <PanelTitle sub="Every status change checks the current status inside the database function, so when two people reserve at once, the second request fails cleanly.">
                  Two taps, one table, one winner.
                </PanelTitle>
              </div>
              <pre className="overflow-x-auto rounded-2xl bg-console p-6 font-mono text-[13px] leading-relaxed text-console-ink md:col-span-7 md:p-8">
                <code>
                  <span className="text-console-dim">-- the pattern, simplified</span>
                  {"\n"}
                  <span className="text-accent">update</span> reservations{"\n"}
                  {"   "}
                  <span className="text-accent">set</span> status = <span className="text-live">&apos;confirmed&apos;</span>
                  {"\n "}
                  <span className="text-accent">where</span> id = p_id{"\n"}
                  {"   "}
                  <span className="text-accent">and</span> status = <span className="text-live">&apos;pending&apos;</span>;{"\n\n"}
                  <span className="text-console-dim">-- counters never go negative</span>
                  {"\n"}greatest(count - 1, 0)
                </code>
              </pre>
            </div>
          ),
        },
      ]}
    />
  );
}
