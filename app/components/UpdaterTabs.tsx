import { UPDATER } from "../data";
import { Chips, Meta, PanelTitle, StatusLine } from "./CaseParts";
import Tabs from "./Tabs";

const fmt = (n: number) => n.toLocaleString("en-US");

export default function UpdaterTabs() {
  const total = UPDATER.tokensIn + UPDATER.tokensOut;
  return (
    <Tabs
      tabs={[
        {
          id: "overview",
          label: "Overview",
          content: (
            <div className="space-y-10">
              <PanelTitle sub="I built the first version of the site and the whole pipeline that writes it, as the only engineer. I don't speak Slovak, which is exactly why there is a human review step.">
                A Slovak news site for Gen Z that publishes daily without a daily newsroom.
              </PanelTitle>
              <Meta
                items={[
                  { k: "Role", v: "Sole engineer, v1 + automation" },
                  { k: "Client", v: "BitPot s.r.o., Slovakia" },
                  { k: "Cost", v: `${UPDATER.cost} per article` },
                  {
                    k: "Status",
                    v: (
                      <a href="https://updater.sk" target="_blank" rel="noopener" className="link-u">
                        <StatusLine status="live" text="updater.sk ↗" />
                      </a>
                    ),
                  },
                ]}
              />
              <Chips items={UPDATER.stack} />
            </div>
          ),
        },
        {
          id: "pipeline",
          label: "Pipeline",
          content: (
            <div className="rounded-3xl bg-console p-6 text-console-ink md:p-10">
              <p className="label text-console-dim">n8n, on a schedule · one article end to end</p>
              <div className="relative mt-10 hidden md:block" aria-hidden>
                <div className="absolute top-[13px] right-[8%] left-[8%] h-px bg-console-rule">
                  <span className="packet" />
                  <span className="packet" style={{ animationDelay: "-2s" }} />
                  <span className="packet" style={{ animationDelay: "-4s" }} />
                </div>
              </div>
              <ol className="mt-8 grid gap-6 md:mt-0 md:grid-cols-6 md:gap-4">
                {UPDATER.steps.map((s, i) => {
                  const human = s.k === "Review";
                  return (
                    <li key={s.k} className="grid grid-cols-[auto_1fr] gap-4 md:block md:text-center">
                      <span
                        className={`relative z-10 grid h-7 w-7 place-items-center rounded-full border font-mono text-[11px] md:mx-auto ${
                          human ? "border-accent bg-accent text-console" : "border-console-rule bg-console-2 text-console-dim"
                        }`}
                      >
                        {i + 1}
                      </span>
                      <div>
                        <p className={`font-mono text-sm md:mt-4 ${human ? "text-accent" : ""}`}>{s.k}</p>
                        <p className="mt-1 text-xs leading-relaxed text-console-dim">{s.d}</p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          ),
        },
        {
          id: "cost",
          label: "Cost",
          content: (
            <div className="grid gap-8 md:grid-cols-12">
              <div className="md:col-span-5">
                <PanelTitle sub="Cheap enough to publish every day, which is the whole business case.">
                  What one article costs.
                </PanelTitle>
              </div>
              <div className="rounded-2xl border border-rule bg-paper-2 p-6 md:col-span-7 md:p-8">
                <p className="font-serif text-7xl leading-none tracking-tight text-accent md:text-8xl">{UPDATER.cost}</p>
                <p className="mt-3 font-mono text-xs text-ink-2">{fmt(total)} tokens through the Claude API</p>
                <div className="mt-7 flex h-3 overflow-hidden rounded-full bg-rule" aria-hidden>
                  <span className="bg-ink" style={{ width: `${(UPDATER.tokensIn / total) * 100}%` }} />
                  <span className="bg-signal" style={{ width: `${(UPDATER.tokensOut / total) * 100}%` }} />
                </div>
                <dl className="mt-3 flex justify-between font-mono text-xs">
                  <div className="flex items-center gap-2">
                    <span aria-hidden className="h-2 w-2 rounded-full bg-ink" />
                    <dt className="text-ink-2">input</dt>
                    <dd>{fmt(UPDATER.tokensIn)}</dd>
                  </div>
                  <div className="flex items-center gap-2">
                    <span aria-hidden className="h-2 w-2 rounded-full bg-signal" />
                    <dt className="text-ink-2">output</dt>
                    <dd>{fmt(UPDATER.tokensOut)}</dd>
                  </div>
                </dl>
              </div>
            </div>
          ),
        },
        {
          id: "review",
          label: "Review loop",
          content: (
            <div className="grid gap-8 md:grid-cols-12">
              <div className="md:col-span-5">
                <PanelTitle sub="An editor previews, fixes and publishes each draft in an admin screen I built. Their fixes went back into the prompt until the Slovak held up on its own.">
                  The human sits where the model is weakest.
                </PanelTitle>
              </div>
              <ol className="grid gap-3 md:col-span-7">
                {[
                  ["Draft", "Claude writes the article and files it as a draft."],
                  ["Edit", "An editor fixes grammar, tone and facts."],
                  ["Learn", "Repeated fixes become prompt rules."],
                  ["Publish", "One click, live on updater.sk."],
                ].map(([k, d], i) => (
                  <li key={k} className="flex items-start gap-4 rounded-xl border border-rule bg-paper-2 p-4">
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-accent-soft font-mono text-xs text-accent">{i + 1}</span>
                    <span>
                      <span className="font-medium">{k}.</span> <span className="text-ink-2">{d}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          ),
        },
        {
          id: "social",
          label: "Social",
          content: (
            <div className="max-w-2xl">
              <PanelTitle sub="A second n8n pipeline turns the news into social posts: Gemini scores virality, an image model draws the visual, and finished posts land in Google Drive for the team.">
                The same news, ready for Instagram.
              </PanelTitle>
              <Chips items={["n8n", "Gemini", "Image generation", "Google Drive"]} />
            </div>
          ),
        },
      ]}
    />
  );
}
