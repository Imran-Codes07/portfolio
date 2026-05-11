"use client";

import {
  Brain,
  Cloud,
  Database,
  Sparkles,
  Wand2,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import SkillCard from "./SkillCard";

const FOUNDATION_PILLS = [
  "Python",
  "Scikit-learn",
  "TensorFlow",
  "PyTorch",
  "MLflow",
  "Librosa",
  "LoRA",
];

const LANGUAGES = ["Python", "SQL", "C++", "Java", "R"];

function CardIcon({ Icon }: { Icon: LucideIcon }) {
  return (
    <Icon
      size={24}
      className="text-accent"
      style={{ opacity: 0.6 }}
      aria-hidden
    />
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="font-mono text-eyebrow uppercase text-text-muted">
      {children}
    </span>
  );
}

export default function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="section-pad relative w-full"
    >
      <div className="mx-auto w-full max-w-7xl px-6">
        <span className="font-mono text-eyebrow uppercase tracking-wide text-text-muted">
          03 / WHAT I DO
        </span>
        <h2
          id="skills-heading"
          className="mt-4 font-sans text-section font-medium tracking-tighter text-text-primary"
        >
          Stack <span className="font-display-italic text-accent">&</span>{" "}
          toolkit.
        </h2>
        <p className="mt-3 max-w-xl font-sans text-lg text-text-muted">
          Where the engineering work happens, and where prompt-driven tooling
          takes over.
        </p>

        <div className="mt-12 grid auto-rows-[180px] grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          <SkillCard
            index={0}
            className="lg:col-span-2 lg:row-span-2"
          >
            <div className="flex items-start justify-between">
              <Eyebrow>01 — FOUNDATIONS</Eyebrow>
              <CardIcon Icon={Brain} />
            </div>
            <h3 className="mt-3 font-sans text-2xl font-medium tracking-tight text-text-primary lg:text-3xl">
              AI/ML Foundations{" "}
              <span className="font-display-italic text-accent">&</span> Stack
            </h3>
            <p className="mt-3 text-sm text-text-muted">
              Deep Learning, Artificial Neural Networks (ANNs and MLPs), Natural
              Language Processing, Reinforcement Learning, Speech Processing,
              classical ML.
            </p>
            <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
              {FOUNDATION_PILLS.map((p) => (
                <span
                  key={p}
                  className="rounded-md border border-border-subtle bg-bg-base/60 px-2 py-1 font-mono text-xs text-text-primary"
                >
                  {p}
                </span>
              ))}
            </div>
          </SkillCard>

          <SkillCard index={1} className="lg:col-span-2 lg:row-span-1">
            <div className="flex items-start justify-between">
              <Eyebrow>02 — INTEGRATION</Eyebrow>
              <CardIcon Icon={Sparkles} />
            </div>
            <h3 className="mt-3 font-sans text-xl font-medium tracking-tight text-text-primary">
              AI Integration{" "}
              <span className="font-display-italic text-accent">&</span> Agents
            </h3>
            <p className="mt-2 line-clamp-2 text-xs text-text-muted">
              Claude API, OpenAI, Gemini, Vertex AI, LangChain, CrewAI, prompt
              engineering, structured outputs.
            </p>
          </SkillCard>

          <SkillCard index={2} className="lg:col-span-2 lg:row-span-1">
            <div className="flex items-start justify-between">
              <Eyebrow>03 — BACKEND</Eyebrow>
              <CardIcon Icon={Database} />
            </div>
            <h3 className="mt-3 font-sans text-xl font-medium tracking-tight text-text-primary">
              Backend{" "}
              <span className="font-display-italic text-accent">&</span>{" "}
              Databases
            </h3>
            <p className="mt-2 text-xs text-text-muted">
              Supabase, PostgreSQL, RLS, RPCs, Edge Functions, FastAPI, REST
              APIs, JWT auth, schema design.
            </p>
          </SkillCard>

          <SkillCard index={3} className="lg:col-span-1 lg:row-span-1">
            <div className="flex items-start justify-between">
              <Eyebrow>04 — AUTOMATION</Eyebrow>
              <CardIcon Icon={Workflow} />
            </div>
            <h3 className="mt-3 font-sans text-base font-medium text-text-primary">
              Automation
            </h3>
            <p className="mt-2 text-xs text-text-muted">
              n8n, RSS, cron, webhooks
            </p>
          </SkillCard>

          <SkillCard index={4} className="lg:col-span-1 lg:row-span-1">
            <div className="flex items-start justify-between">
              <Eyebrow>05 — CLOUD</Eyebrow>
              <CardIcon Icon={Cloud} />
            </div>
            <h3 className="mt-3 font-sans text-base font-medium text-text-primary">
              Cloud{" "}
              <span className="font-display-italic text-accent">&</span> DevOps
            </h3>
            <p className="mt-2 text-xs text-text-muted">
              Vercel, Docker, MinIO, GCP
            </p>
          </SkillCard>

          <SkillCard index={5} className="lg:col-span-2 lg:row-span-1">
            <div className="flex items-start justify-between">
              <Eyebrow>06 — PROMPT-DRIVEN</Eyebrow>
              <CardIcon Icon={Wand2} />
            </div>
            <h3 className="mt-3 font-sans text-xl font-medium tracking-tight text-text-primary">
              AI-Driven Development
            </h3>
            <p className="mt-2 text-xs text-text-muted">
              Antigravity and Lovable for prompt-driven frontends and full-stack
              scaffolds, Replit for prototyping.
            </p>
          </SkillCard>

          <SkillCard index={6} className="lg:col-span-4 lg:row-span-1">
            <div className="flex h-full flex-col gap-4">
              <Eyebrow>07 — LANGUAGES</Eyebrow>
              <div className="relative flex-1 overflow-hidden">
                <div className="animate-marquee flex w-max items-center gap-16 whitespace-nowrap">
                  {[...LANGUAGES, ...LANGUAGES].map((lang, i) => (
                    <span
                      key={`${lang}-${i}`}
                      className="flex items-center gap-4 font-display-italic text-3xl text-text-primary"
                    >
                      <span className="inline-block h-2 w-2 rounded-full bg-accent" />
                      {lang}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </SkillCard>
        </div>
      </div>
    </section>
  );
}
