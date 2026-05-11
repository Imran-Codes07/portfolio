"use client";

import { ArrowRight } from "lucide-react";
import ProjectCard, { type Project } from "./ProjectCard";

const PROJECTS: Project[] = [
  {
    id: "01",
    eyebrow: "PROJECT 01",
    title: "Motion Detection via WiFi Routers",
    category: "ML / SIGNAL PROCESSING",
    status: "ACADEMIC",
    description:
      "Trained a Random Forest classifier on CSI signals from WiFi routers to detect motion in indoor environments, with an interactive demo UI for live signal inspection.",
    tech: ["Python", "Scikit-learn", "Random Forest", "CSI Tools"],
    stat: "95%+ ACCURACY",
    iconName: "Activity",
    gradient: "from-blue-500/20 via-cyan-400/10 to-transparent",
  },
  {
    id: "02",
    eyebrow: "PROJECT 02",
    title: "RAG Agent with LoRA Fine-Tuning",
    category: "NLP / FINE-TUNING",
    status: "PERSONAL",
    description:
      "Applied Low-Rank Adaptation to a Mistral-7B model to make it task-specific for a niche retrieval-augmented use case, fronted by a Gradio UI for prompt evaluation.",
    tech: ["PyTorch", "Mistral-7B", "LoRA", "Gradio", "HuggingFace"],
    stat: "MISTRAL-7B FINE-TUNED",
    iconName: "BrainCircuit",
    gradient: "from-purple-500/20 via-pink-400/10 to-transparent",
  },
  {
    id: "03",
    eyebrow: "PROJECT 03",
    title: "Real-Estate Voice Agent",
    category: "AGENT / AUTOMATION",
    status: "DEPLOYED",
    description:
      "An autonomous voice agent handling incoming calls and requests for site availability, bookings, reservations, and replies. Deployed at a real estate brokerage with measurable operational lift.",
    tech: ["n8n", "OpenAI Voice", "Twilio", "Google Sheets"],
    stat: "+60% OPERATIONS LIFT",
    iconName: "Phone",
    gradient: "from-emerald-500/20 via-teal-400/10 to-transparent",
  },
  {
    id: "04",
    eyebrow: "PROJECT 04",
    title: "Email Categoriser Agent",
    category: "AGENT / WORKFLOW",
    status: "DEPLOYED",
    description:
      "Fully automated a Gmail inbox: classified spam, forwarded job mails to HR, replied to standard queries, and archived important threads to Google Docs, no human triage required.",
    tech: ["n8n", "Gmail API", "Claude", "Google Docs API"],
    stat: "100% INBOX AUTOMATED",
    iconName: "Mail",
    gradient: "from-amber-500/20 via-orange-400/10 to-transparent",
  },
];

export default function SelectedProjects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="section-pad relative w-full"
    >
      <div className="mx-auto w-full max-w-7xl px-6">
        <span className="font-mono text-eyebrow uppercase tracking-wide text-text-muted">
          06 / SELECTED WORK
        </span>
        <h2
          id="projects-heading"
          className="mt-4 font-sans text-section font-medium tracking-tighter text-text-primary"
        >
          Side projects{" "}
          <span className="font-display-italic text-accent">&</span>{" "}
          experiments.
        </h2>
        <div className="mt-3 flex flex-wrap items-end justify-between gap-6">
          <p className="max-w-xl font-sans text-lg text-text-muted">
            Smaller AI/ML work from coursework, research, and client
            automations. Less polish than the platforms above, more variety.
          </p>
          <span className="flex shrink-0 items-center gap-2 font-mono text-eyebrow uppercase tracking-wide text-text-muted">
            SCROLL <ArrowRight size={12} aria-hidden />
          </span>
        </div>
      </div>

      <div className="mt-12 w-full overflow-hidden">
        <div
          data-lenis-prevent
          className="scrollbar-none flex snap-x snap-mandatory flex-row gap-6 overflow-x-auto scroll-smooth pb-6"
          style={{
            paddingInline: "max(1.5rem, calc((100vw - 80rem) / 2))",
          }}
        >
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
