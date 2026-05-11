// SWAP-IN POINT: each beat below can be replaced with a real screenshot of Placefy.
// To replace, put the image inside the same absolute-inset-0 div, full bleed, object-cover.
"use client";

import { motion, useTransform, type MotionValue } from "motion/react";
import {
  Brain,
  Building2,
  Check,
  PartyPopper,
  Shield,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";
import BrowserFrame from "./BrowserFrame";
import PhoneFrame from "./PhoneFrame";

const ROLES: { Icon: LucideIcon; title: string; desc: string }[] = [
  { Icon: Users, title: "Consumers", desc: "DISCOVER & RESERVE" },
  { Icon: Building2, title: "Venue Owners", desc: "MANAGE LISTINGS" },
  { Icon: Brain, title: "Quiz Masters", desc: "RUN TRIVIA NIGHTS" },
  { Icon: PartyPopper, title: "Festival Organizers", desc: "MULTI-DAY EVENTS" },
  { Icon: Shield, title: "Admins", desc: "MODERATION & POLICY" },
];

function RoleCard({
  Icon,
  title,
  desc,
}: {
  Icon: LucideIcon;
  title: string;
  desc: string;
}) {
  return (
    <div className="flex items-start gap-3 rounded-lg border border-border-subtle bg-bg-base/60 p-3">
      <Icon size={16} className="mt-0.5 shrink-0 text-accent" />
      <div className="flex min-w-0 flex-col gap-0.5">
        <span className="font-sans text-sm font-medium leading-tight text-text-primary">
          {title}
        </span>
        <span className="font-mono text-[0.6rem] uppercase tracking-wide text-text-muted">
          {desc}
        </span>
      </div>
    </div>
  );
}

function Beat1RoleOverview() {
  return (
    <div className="flex h-full flex-col gap-3 p-6">
      <div className="flex items-center justify-between">
        <span className="font-display-italic text-2xl text-accent">
          Placefy
        </span>
        <span className="rounded-full border border-border-subtle bg-bg-base/60 px-2 py-0.5 font-mono text-[0.6rem] uppercase tracking-wide text-text-muted">
          v0.9 beta
        </span>
      </div>
      <span className="font-mono text-eyebrow uppercase tracking-wide text-text-muted">
        ACTIVE ROLES
      </span>
      <div className="grid flex-1 grid-cols-3 gap-2">
        {ROLES.map((r) => (
          <RoleCard key={r.title} {...r} />
        ))}
        <div className="flex items-center justify-center rounded-lg border border-dashed border-border-subtle bg-transparent p-3">
          <span className="font-mono text-[0.65rem] uppercase tracking-wide text-text-muted">
            + more soon
          </span>
        </div>
      </div>
    </div>
  );
}

function RpcNode({ label }: { label: string }) {
  return (
    <div className="rounded-lg border border-border-subtle bg-bg-base px-3 py-2 text-center font-mono text-xs text-text-primary">
      {label}
    </div>
  );
}

function Beat2RpcArchitecture() {
  return (
    <div className="flex h-full flex-col justify-center gap-4 p-6">
      <span className="font-mono text-eyebrow uppercase tracking-wide text-text-muted">
        MUTATION FLOW
      </span>
      <div className="grid flex-1 grid-cols-2 gap-6">
        <div className="relative flex flex-col gap-2 opacity-[0.35]">
          <span className="font-mono text-[0.7rem] uppercase tracking-wide text-rose-500">
            DIRECT WRITES
          </span>
          <RpcNode label="FRONTEND" />
          <div className="flex justify-center">
            <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden>
              <path
                d="M6 0v10M2 8l4 4 4-4"
                stroke="currentColor"
                strokeWidth="1"
                fill="none"
              />
            </svg>
          </div>
          <RpcNode label="TABLE" />
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <X size={48} className="text-rose-500" strokeWidth={1.5} />
          </div>
          <div className="pointer-events-none absolute left-0 right-0 top-1/2 h-px -rotate-6 bg-rose-500/40" />
        </div>

        <div className="flex flex-col gap-1.5">
          <span className="font-mono text-[0.7rem] uppercase tracking-wide text-emerald-500">
            RPC-VALIDATED
          </span>
          <RpcNode label="FRONTEND" />
          <Check size={12} className="mx-auto text-emerald-500" />
          <RpcNode label="RPC" />
          <Check size={12} className="mx-auto text-emerald-500" />
          <RpcNode label="AUTH + RULES" />
          <Check size={12} className="mx-auto text-emerald-500" />
          <RpcNode label="TABLE" />
        </div>
      </div>
      <p className="text-center font-mono text-[0.65rem] uppercase tracking-wide text-text-muted">
        Every state change passes through a server-validated function. No
        exceptions.
      </p>
    </div>
  );
}

function StatePill({
  label,
  variant,
}: {
  label: string;
  variant: "amber" | "emerald" | "slate" | "rose";
}) {
  const styles = {
    amber: "bg-amber-500/10 text-amber-700 border-amber-500/30",
    emerald: "bg-emerald-500/10 text-emerald-700 border-emerald-500/30",
    slate: "bg-slate-500/10 text-slate-700 border-slate-500/30",
    rose: "bg-rose-500/10 text-rose-700 border-rose-500/30",
  } as const;
  return (
    <span
      className={`rounded-full border px-4 py-2 font-mono text-xs uppercase tracking-wide ${styles[variant]}`}
    >
      {label}
    </span>
  );
}

function Beat3StateMachine() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 p-6">
      <span className="font-mono text-eyebrow uppercase tracking-wide text-text-muted">
        RESERVATION LIFECYCLE
      </span>
      <div className="relative w-full max-w-md" style={{ aspectRatio: "2.2/1" }}>
        <svg
          className="absolute inset-0 h-full w-full text-text-muted/50"
          viewBox="0 0 400 180"
          preserveAspectRatio="none"
          aria-hidden
        >
          <defs>
            <marker
              id="arrow-head"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M0,0 L10,5 L0,10 z" fill="currentColor" />
            </marker>
          </defs>
          <path
            d="M200,40 Q120,90 70,150"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="3,3"
            fill="none"
            markerEnd="url(#arrow-head)"
          />
          <path
            d="M200,40 L200,150"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="3,3"
            fill="none"
            markerEnd="url(#arrow-head)"
          />
          <path
            d="M200,40 Q280,90 330,150"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="3,3"
            fill="none"
            markerEnd="url(#arrow-head)"
          />
        </svg>
        <div className="absolute left-1/2 top-0 -translate-x-1/2">
          <StatePill label="PENDING" variant="amber" />
        </div>
        <div className="absolute bottom-0 left-0 sm:left-[5%]">
          <StatePill label="CONFIRMED" variant="emerald" />
        </div>
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2">
          <StatePill label="CANCELLED" variant="slate" />
        </div>
        <div className="absolute bottom-0 right-0 sm:right-[5%]">
          <StatePill label="REJECTED" variant="rose" />
        </div>
        <span className="absolute left-[18%] top-[42%] font-mono text-[0.55rem] uppercase tracking-wide text-text-muted">
          approve
        </span>
        <span className="absolute left-1/2 top-[42%] -translate-x-1/2 font-mono text-[0.55rem] uppercase tracking-wide text-text-muted">
          user cancels
        </span>
        <span className="absolute right-[18%] top-[42%] font-mono text-[0.55rem] uppercase tracking-wide text-text-muted">
          venue declines
        </span>
      </div>
      <pre className="w-full max-w-md rounded-lg border border-border-subtle bg-bg-base p-3 font-mono text-[0.7rem] leading-relaxed">
        <code>
          <span className="text-text-muted">{"-- guard inside every transition RPC"}</span>
          {"\n"}
          <span className="text-accent">WHERE</span> status = current_status
        </code>
      </pre>
    </div>
  );
}

function Beat4Counter() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 p-6">
      <span className="font-mono text-eyebrow uppercase tracking-wide text-text-muted">
        COUNTER UPDATE
      </span>
      <div className="flex flex-col items-center gap-1">
        <span className="font-sans text-6xl font-medium tracking-tighter text-text-primary">
          47
        </span>
        <span className="font-mono text-eyebrow uppercase tracking-wide text-text-muted">
          ACTIVE RESERVATIONS
        </span>
      </div>
      <pre className="w-full max-w-md rounded-lg border border-border-subtle bg-bg-base p-4 font-mono text-[0.75rem] leading-relaxed">
        <code>
          <span className="text-accent">UPDATE</span> venues
          {"\n"}
          <span className="text-accent">SET</span> active_count ={" "}
          <span className="text-accent">GREATEST</span>(active_count - 1, 0)
          {"\n"}
          <span className="text-accent">WHERE</span> id = $1;
        </code>
      </pre>
      <p className="text-center font-sans text-xs text-text-muted">
        Refuses to go negative, even under concurrent cancellations.
      </p>
    </div>
  );
}

function Beat5MultiClient() {
  return (
    <div className="flex h-full items-center justify-center gap-3 p-3">
      <div className="flex-1">
        <BrowserFrame url="placefy.app" className="max-w-md">
          <div className="flex h-full flex-col gap-2 p-3">
            <span className="font-display-italic text-base text-accent">
              Placefy
            </span>
            <span className="font-mono text-[0.55rem] uppercase tracking-wide text-text-muted">
              ACTIVE ROLES
            </span>
            <div className="flex flex-col gap-1.5">
              <RoleCard {...ROLES[0]} />
              <RoleCard {...ROLES[1]} />
            </div>
          </div>
        </BrowserFrame>
      </div>

      <div className="relative flex flex-col items-center justify-center">
        <div className="h-px w-12 border-t border-dashed border-accent" />
        <div className="glass absolute whitespace-nowrap rounded-full px-2 py-0.5 font-mono text-[0.55rem] uppercase tracking-wide text-accent-deep">
          SUPABASE API
        </div>
      </div>

      <PhoneFrame className="max-w-[140px]">
        <div className="flex h-full flex-col gap-2 px-2 pb-3">
          <span className="text-center font-mono text-[0.55rem] uppercase tracking-wide text-accent">
            PLACEFY
          </span>
          <div className="flex flex-col gap-1.5">
            <RoleCard {...ROLES[0]} />
            <RoleCard {...ROLES[1]} />
          </div>
          <div className="mt-auto flex justify-center pb-1">
            <div className="h-1 w-10 rounded-full bg-text-muted/30" />
          </div>
        </div>
      </PhoneFrame>
    </div>
  );
}

export default function PlacefyMockup({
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
      <div className="relative mx-auto w-full max-w-2xl">
        <BrowserFrame url="placefy.app" className="w-full">
          {staticBeat === 1 && (
            <div className="absolute inset-0">
              <Beat1RoleOverview />
            </div>
          )}
          {staticBeat === 2 && (
            <div className="absolute inset-0">
              <Beat2RpcArchitecture />
            </div>
          )}
          {staticBeat === 3 && (
            <div className="absolute inset-0">
              <Beat3StateMachine />
            </div>
          )}
          {staticBeat === 4 && (
            <div className="absolute inset-0">
              <Beat4Counter />
            </div>
          )}
        </BrowserFrame>
        {staticBeat === 5 && (
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <Beat5MultiClient />
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="relative mx-auto w-full max-w-2xl">
      <BrowserFrame url="placefy.app" className="w-full">
        <motion.div style={{ opacity: o1 }} className="absolute inset-0">
          <Beat1RoleOverview />
        </motion.div>
        <motion.div style={{ opacity: o2 }} className="absolute inset-0">
          <Beat2RpcArchitecture />
        </motion.div>
        <motion.div style={{ opacity: o3 }} className="absolute inset-0">
          <Beat3StateMachine />
        </motion.div>
        <motion.div style={{ opacity: o4 }} className="absolute inset-0">
          <Beat4Counter />
        </motion.div>
      </BrowserFrame>
      <motion.div
        style={{ opacity: o5 }}
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <Beat5MultiClient />
      </motion.div>
    </div>
  );
}
