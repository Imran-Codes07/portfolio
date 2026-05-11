"use client";

import { motion } from "motion/react";
import {
  Activity,
  ArrowUpRight,
  BrainCircuit,
  Mail,
  Phone,
  type LucideIcon,
} from "lucide-react";

export interface Project {
  id: string;
  title: string;
  eyebrow: string;
  category: string;
  status: "ACADEMIC" | "PERSONAL" | "DEPLOYED";
  description: string;
  tech: string[];
  stat: string;
  iconName: string;
  gradient: string;
}

const ICONS: Record<string, LucideIcon> = {
  Activity,
  BrainCircuit,
  Phone,
  Mail,
};

const STATUS_STYLES: Record<Project["status"], string> = {
  ACADEMIC: "bg-blue-500/15 text-blue-700",
  PERSONAL: "bg-purple-500/15 text-purple-700",
  DEPLOYED: "bg-emerald-500/15 text-emerald-700",
};

export default function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const Icon = ICONS[project.iconName] ?? Activity;

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.1 }}
      className="glass group relative aspect-[3/4] w-[380px] flex-shrink-0 cursor-default snap-start overflow-hidden rounded-3xl"
    >
      <div className="relative h-1/2 overflow-hidden">
        <div
          className={`absolute inset-0 bg-gradient-to-br ${project.gradient}`}
        />
        <Icon
          size={64}
          aria-hidden
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-accent opacity-40"
        />
        <span className="absolute left-4 top-4 rounded-full bg-bg-base/70 px-3 py-1 font-mono text-eyebrow text-text-primary backdrop-blur-sm">
          {project.category}
        </span>
        <span
          className={`absolute right-4 top-4 rounded-full px-3 py-1 font-mono text-eyebrow ${STATUS_STYLES[project.status]}`}
        >
          {project.status}
        </span>
      </div>

      <div className="relative flex h-1/2 flex-col gap-3 p-6">
        <span className="font-mono text-eyebrow uppercase tracking-wide text-text-muted">
          {project.eyebrow}
        </span>
        <h3 className="font-sans text-2xl font-medium leading-tight tracking-tight text-text-primary">
          {project.title}
        </h3>
        <p className="line-clamp-2 font-sans text-sm text-text-muted">
          {project.description}
        </p>
        <div className="mt-auto flex items-center justify-between">
          <span className="font-mono text-xs uppercase text-accent">
            {project.stat}
          </span>
          <ArrowUpRight
            size={16}
            aria-hidden
            className="text-text-muted transition-transform duration-300 ease-out group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent"
          />
        </div>
      </div>

      <div className="glass-strong absolute inset-0 flex translate-y-full flex-col gap-4 p-6 transition-transform duration-300 ease-out group-hover:translate-y-0">
        <span className="font-mono text-eyebrow uppercase tracking-wide text-accent">
          {project.category}
        </span>
        <h4 className="font-sans text-2xl font-medium leading-tight tracking-tight text-text-primary">
          {project.title}
        </h4>
        <p className="font-sans text-sm leading-relaxed text-text-primary">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <span
              key={t}
              className="rounded-md border border-border-subtle bg-bg-base/60 px-2 py-1 font-mono text-xs text-text-primary"
            >
              {t}
            </span>
          ))}
        </div>
        <div className="mt-auto flex flex-col gap-1">
          <span className="font-sans text-3xl font-medium tracking-tighter text-accent">
            {project.stat}
          </span>
          <span className="font-mono text-eyebrow uppercase tracking-wide text-text-muted">
            STATUS
          </span>
        </div>
      </div>
    </motion.article>
  );
}
