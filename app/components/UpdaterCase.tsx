import { UPDATER } from "../data";
import Reveal from "./Reveal";

function Meta({ k, v }: { k: string; v: React.ReactNode }) {
  return (
    <div className="border-t border-rule pt-3">
      <dt className="label text-ink-3">{k}</dt>
      <dd className="mt-1.5 text-sm leading-snug">{v}</dd>
    </div>
  );
}

const fmt = (n: number) => n.toLocaleString("en-US");

export default function UpdaterCase() {
  const total = UPDATER.tokensIn + UPDATER.tokensOut;
  return (
    <article id="updater" aria-labelledby="updater-title" className="scroll-mt-24">
      <Reveal className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="label text-signal">Case 02</p>
          <h3 id="updater-title" className="mt-3 font-serif text-6xl tracking-tight md:text-8xl">
            Updater<span className="text-signal">.sk</span>
          </h3>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-2 text-pretty md:text-xl">
            A Slovak news site for Gen Z that publishes every day without a daily newsroom. I built the
            first version of the site and the whole pipeline that writes it, as the only engineer. I
            don&apos;t speak Slovak, which is exactly why the human review step exists.
          </p>
        </div>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-5 self-end lg:col-span-5">
          <Meta k="Role" v="Sole engineer, v1 and automation" />
          <Meta k="Client" v="BitPot s.r.o., Slovakia" />
          <Meta k="Cost" v={`${UPDATER.cost} per published article`} />
          <Meta
            k="Status"
            v={
              <a href="https://updater.sk" target="_blank" rel="noopener" className="link-u inline-flex items-center gap-2">
                <span aria-hidden className="dot dot-live" /> Live at updater.sk ↗
              </a>
            }
          />
        </dl>
      </Reveal>

      <Reveal className="mt-14 rounded-md bg-console p-6 text-console-ink md:p-10">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <p className="label text-console-dim">The pipeline, n8n on a schedule</p>
          <p className="font-mono text-xs text-console-dim">one article, end to end</p>
        </div>

        <div className="relative mt-10 hidden md:block" aria-hidden>
          <div className="absolute top-[11px] right-[8%] left-[8%] h-px bg-console-rule">
            <span className="packet" />
            <span className="packet" style={{ animationDelay: "-2s" }} />
            <span className="packet" style={{ animationDelay: "-4s" }} />
          </div>
        </div>
        <ol className="mt-8 grid gap-6 md:mt-0 md:grid-cols-6 md:gap-4">
          {UPDATER.steps.map((s, i) => (
            <li key={s.k} className="relative grid grid-cols-[auto_1fr] gap-4 md:block md:text-center">
              <span
                className={`relative z-10 grid h-6 w-6 place-items-center rounded-full border font-mono text-[10px] md:mx-auto ${
                  s.k === "Review"
                    ? "border-build-bright bg-console text-build-bright"
                    : "border-console-rule bg-console-2 text-console-dim"
                }`}
              >
                {i + 1}
              </span>
              <div>
                <p className={`font-mono text-sm md:mt-4 ${s.k === "Review" ? "text-build-bright" : ""}`}>{s.k}</p>
                <p className="mt-1 text-xs leading-relaxed text-console-dim">{s.d}</p>
              </div>
            </li>
          ))}
        </ol>
      </Reveal>

      <div className="mt-5 grid gap-5 lg:grid-cols-12">
        <Reveal className="rounded-md border border-rule bg-paper-2 p-6 md:p-8 lg:col-span-7">
          <p className="label text-ink-3">What one article costs</p>
          <div className="mt-5 flex flex-wrap items-end gap-x-8 gap-y-4">
            <p className="font-serif text-7xl leading-none tracking-tight md:text-8xl">{UPDATER.cost}</p>
            <p className="pb-2 font-mono text-xs text-ink-2">{fmt(total)} tokens, Claude API</p>
          </div>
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
          <p className="mt-6 max-w-lg leading-relaxed text-ink-2">
            Cheap enough to publish daily, which is the whole business case. Drafts land in Supabase behind
            Row Level Security; server-side inserts use a service-role pattern so the public API can&apos;t write.
          </p>
        </Reveal>

        <Reveal delay={0.08} className="flex flex-col gap-5 lg:col-span-5">
          <div className="rounded-md border border-rule p-6 md:p-8">
            <p className="label text-ink-3">Human in the loop</p>
            <p className="mt-3 leading-relaxed text-ink-2">
              An editor previews, fixes and publishes each draft in an admin screen I built. Their
              corrections fed back into the system prompt until the Slovak grammar and tone held up on
              their own.
            </p>
          </div>
          <div className="rounded-md border border-rule p-6 md:p-8">
            <p className="label text-ink-3">And for social</p>
            <p className="mt-3 leading-relaxed text-ink-2">
              A second n8n pipeline turns news into social posts: Gemini scores virality, an image model
              draws the visual, and finished posts land in Google Drive.
            </p>
          </div>
        </Reveal>
      </div>

      <Reveal className="mt-6 flex flex-wrap gap-2" delay={0.05}>
        {UPDATER.stack.map((t) => (
          <span key={t} className="rounded-full border border-rule px-3 py-1 font-mono text-xs text-ink-2">
            {t}
          </span>
        ))}
      </Reveal>
    </article>
  );
}
