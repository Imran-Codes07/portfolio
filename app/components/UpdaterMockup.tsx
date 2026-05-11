// SWAP-IN POINT: each Beat<N> below can be replaced with a real screenshot of updater.sk.
// To replace, put the image inside the same absolute-inset-0 div, full bleed, object-cover.
"use client";

import { useRef } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useTransform,
  type MotionValue,
} from "motion/react";
import {
  Database,
  Filter,
  Rss,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import BrowserFrame from "./BrowserFrame";

function Beat1Homepage() {
  const articles = [
    {
      tag: "MONEY",
      title: "Ako Gen Z premýšľa o investíciách",
      date: "12 MAY 2026",
    },
    {
      tag: "TECH",
      title: "AI nahradí copywriterov rýchlejšie ako čakáme",
      date: "11 MAY 2026",
    },
    {
      tag: "WORK",
      title: "Štvordňový pracovný týždeň prichádza",
      date: "10 MAY 2026",
    },
  ];
  return (
    <div className="flex h-full flex-col gap-3 p-6">
      <div className="flex items-center justify-between">
        <span className="font-display-italic text-2xl text-accent">
          Updater
        </span>
        <div className="flex items-center gap-3">
          {["MONEY", "TECH", "WORK"].map((n) => (
            <span
              key={n}
              className="font-mono text-[0.65rem] uppercase tracking-wide text-text-muted"
            >
              {n}
            </span>
          ))}
        </div>
      </div>
      <h4 className="font-sans text-3xl font-medium leading-tight text-text-primary">
        Money. Tech. The future of work, in Slovak.
      </h4>
      <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-accent/10 px-2 py-1 font-mono text-[0.6rem] uppercase text-accent">
        <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" />
        UPDATED DAILY BY AI
      </span>
      <div className="mt-auto grid grid-cols-3 gap-2">
        {articles.map((a) => (
          <div
            key={a.tag}
            className="flex flex-col gap-1 rounded-lg border border-border-subtle bg-bg-base/60 p-3"
          >
            <span className="font-mono text-[0.6rem] uppercase tracking-wide text-text-muted">
              {a.tag}
            </span>
            <p className="line-clamp-2 font-sans text-xs font-medium leading-snug text-text-primary">
              {a.title}
            </p>
            <span className="font-mono text-[0.55rem] uppercase tracking-wide text-text-muted">
              {a.date}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function PipelineNode({
  Icon,
  label,
}: {
  Icon: LucideIcon;
  label: string;
}) {
  return (
    <div className="flex flex-col items-center gap-1 rounded-xl border border-border-subtle bg-bg-base px-4 py-3">
      <Icon size={20} className="text-accent" />
      <span className="font-mono text-[0.6rem] uppercase tracking-wide text-text-muted">
        {label}
      </span>
    </div>
  );
}

function PipelineArrow({ delay = 0 }: { delay?: number }) {
  return (
    <div className="relative h-px min-w-[28px] flex-1 bg-border-subtle">
      <motion.span
        className="absolute top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-accent"
        initial={{ left: "0%", opacity: 0 }}
        animate={{ left: ["0%", "100%"], opacity: [0, 1, 1, 0] }}
        transition={{
          duration: 1.8,
          repeat: Infinity,
          ease: "linear",
          delay,
        }}
      />
    </div>
  );
}

function Beat2Pipeline() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-6 p-6">
      <span className="font-mono text-eyebrow uppercase text-text-muted">
        N8N PIPELINE
      </span>
      <div className="flex w-full items-center gap-2">
        <PipelineNode Icon={Rss} label="RSS x4" />
        <PipelineArrow />
        <PipelineNode Icon={Filter} label="DEDUPE" />
        <PipelineArrow delay={0.45} />
        <PipelineNode Icon={Sparkles} label="CLAUDE" />
        <PipelineArrow delay={0.9} />
        <PipelineNode Icon={Database} label="SUPABASE" />
      </div>
      <span className="font-mono text-[0.65rem] uppercase tracking-wide text-text-muted">
        4 feeds, ~40 articles per run, idempotent retries
      </span>
    </div>
  );
}

function SchemaCard({
  name,
  fields,
}: {
  name: string;
  fields: string[];
}) {
  return (
    <div className="flex flex-col gap-1.5 rounded-lg border border-border-subtle bg-bg-base p-3">
      <span className="font-mono text-[0.7rem] font-medium text-accent">
        {name}
      </span>
      <ul className="flex flex-col gap-0.5">
        {fields.map((f) => (
          <li
            key={f}
            className="font-mono text-[0.65rem] leading-snug text-text-muted"
          >
            {f}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Beat3Schema() {
  return (
    <div className="flex h-full flex-col gap-3 p-6">
      <span className="font-mono text-eyebrow uppercase text-text-muted">
        SUPABASE SCHEMA
      </span>
      <div className="grid flex-1 grid-cols-2 gap-2">
        <SchemaCard
          name="articles"
          fields={["id: uuid", "title: text", "body: text", "status: enum"]}
        />
        <SchemaCard
          name="authors"
          fields={["id: uuid", "name: text", "slug: text"]}
        />
        <SchemaCard
          name="ad_slots"
          fields={["id: uuid", "name: text", "is_active: bool"]}
        />
        <SchemaCard
          name="processed_articles"
          fields={["url: text", "source: text", "hash: text"]}
        />
      </div>
      <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-accent/10 px-3 py-1 font-mono text-[0.6rem] uppercase text-accent">
        RLS ENABLED ON ALL TABLES
      </span>
    </div>
  );
}

function StatusPill({ status }: { status: "DRAFT" | "REVIEW" | "READY" }) {
  const styles = {
    DRAFT: "bg-text-muted/15 text-text-muted",
    REVIEW: "bg-amber-500/15 text-amber-700",
    READY: "bg-emerald-500/15 text-emerald-700",
  } as const;
  return (
    <span
      className={`rounded-full px-2 py-0.5 font-mono text-[0.6rem] uppercase tracking-wide ${styles[status]}`}
    >
      {status}
    </span>
  );
}

function Beat4Admin() {
  const rows = [
    {
      status: "DRAFT" as const,
      title: "Ako Gen Z premýšľa o investíciách",
      preview: "V čase rastúcich úrokov sa mladší investori obracajú...",
    },
    {
      status: "REVIEW" as const,
      title: "AI nahradí copywriterov rýchlejšie ako čakáme",
      preview: "Nové modely zvládajú dlhšie texty s lepšou koherenciou...",
    },
    {
      status: "READY" as const,
      title: "Štvordňový pracovný týždeň prichádza",
      preview: "Pilotné projekty v Slovinsku a Belgicku ukazujú, že...",
    },
  ];
  return (
    <div className="flex h-full flex-col gap-3 p-6">
      <div className="flex items-center justify-between">
        <span className="font-mono text-eyebrow uppercase text-text-muted">
          /ADMIN
        </span>
        <span className="font-mono text-[0.65rem] text-text-muted">
          lipkovaema@gmail.com
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-2">
        {rows.map((r) => (
          <div
            key={r.title}
            className="flex items-center justify-between gap-3 rounded-lg border border-border-subtle bg-bg-base/60 p-3"
          >
            <div className="flex min-w-0 flex-col gap-0.5">
              <p className="truncate font-sans text-xs font-medium text-text-primary">
                {r.title}
              </p>
              <p className="truncate font-sans text-[0.65rem] text-text-muted">
                {r.preview}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <StatusPill status={r.status} />
              <button
                type="button"
                className="glass-strong rounded-md px-3 py-1 font-sans text-[0.65rem] font-medium text-text-primary"
              >
                PUBLISH
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Beat5Cost({
  scrollYProgress,
  staticDisplay = false,
}: {
  scrollYProgress: MotionValue<number>;
  staticDisplay?: boolean;
}) {
  const cost = useMotionValue(staticDisplay ? 0.026 : 0);
  const display = useTransform(cost, (v) => `$${v.toFixed(3)}`);
  const triggered = useRef(false);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (staticDisplay) return;
    if (latest > 0.8 && !triggered.current) {
      triggered.current = true;
      animate(cost, 0.026, { duration: 1.5, ease: "easeOut" });
    } else if (latest < 0.7 && triggered.current) {
      triggered.current = false;
      cost.set(0);
    }
  });

  const stats = [
    { value: "1,857", label: "TOKENS IN" },
    { value: "1,358", label: "TOKENS OUT" },
    { value: "SONNET 4.6", label: "MODEL" },
  ];

  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 p-6">
      <span className="font-mono text-eyebrow uppercase text-text-muted">
        COST PER ARTICLE
      </span>
      <motion.span className="font-sans text-7xl font-medium tracking-tighter text-text-primary">
        {display}
      </motion.span>
      <p className="text-center font-sans text-base text-text-muted">
        per AI-generated article, end to end
      </p>
      <div className="mt-2 grid grid-cols-3 gap-6">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col items-center gap-0.5">
            <span className="font-sans text-lg font-medium text-text-primary">
              {s.value}
            </span>
            <span className="font-mono text-eyebrow uppercase text-text-muted">
              {s.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function UpdaterMockup({
  scrollYProgress,
  staticBeat,
}: {
  scrollYProgress: MotionValue<number>;
  staticBeat?: number;
}) {
  const o1 = useTransform(scrollYProgress, [0, 0.1, 0.18, 0.22], [1, 1, 1, 0]);
  const o2 = useTransform(
    scrollYProgress,
    [0.18, 0.22, 0.38, 0.42],
    [0, 1, 1, 0],
  );
  const o3 = useTransform(
    scrollYProgress,
    [0.38, 0.42, 0.58, 0.62],
    [0, 1, 1, 0],
  );
  const o4 = useTransform(
    scrollYProgress,
    [0.58, 0.62, 0.78, 0.82],
    [0, 1, 1, 0],
  );
  const o5 = useTransform(
    scrollYProgress,
    [0.78, 0.82, 1.0, 1.0],
    [0, 1, 1, 1],
  );

  if (staticBeat !== undefined) {
    return (
      <BrowserFrame url="updater.sk">
        {staticBeat === 1 && (
          <div className="absolute inset-0">
            <Beat1Homepage />
          </div>
        )}
        {staticBeat === 2 && (
          <div className="absolute inset-0">
            <Beat2Pipeline />
          </div>
        )}
        {staticBeat === 3 && (
          <div className="absolute inset-0">
            <Beat3Schema />
          </div>
        )}
        {staticBeat === 4 && (
          <div className="absolute inset-0">
            <Beat4Admin />
          </div>
        )}
        {staticBeat === 5 && (
          <div className="absolute inset-0">
            <Beat5Cost scrollYProgress={scrollYProgress} staticDisplay />
          </div>
        )}
      </BrowserFrame>
    );
  }

  return (
    <BrowserFrame url="updater.sk">
      <motion.div style={{ opacity: o1 }} className="absolute inset-0">
        <Beat1Homepage />
      </motion.div>
      <motion.div style={{ opacity: o2 }} className="absolute inset-0">
        <Beat2Pipeline />
      </motion.div>
      <motion.div style={{ opacity: o3 }} className="absolute inset-0">
        <Beat3Schema />
      </motion.div>
      <motion.div style={{ opacity: o4 }} className="absolute inset-0">
        <Beat4Admin />
      </motion.div>
      <motion.div style={{ opacity: o5 }} className="absolute inset-0">
        <Beat5Cost scrollYProgress={scrollYProgress} />
      </motion.div>
    </BrowserFrame>
  );
}
