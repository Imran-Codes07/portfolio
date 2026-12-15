import StatusDot from "./StatusDot";
import type { Status } from "../data";

export function Meta({ items }: { items: { k: string; v: React.ReactNode }[] }) {
  return (
    <dl className="grid grid-cols-2 gap-x-6 gap-y-5 md:grid-cols-4">
      {items.map((m) => (
        <div key={m.k} className="border-t border-rule pt-3">
          <dt className="label text-ink-3">{m.k}</dt>
          <dd className="mt-1.5 text-sm leading-snug">{m.v}</dd>
        </div>
      ))}
    </dl>
  );
}

export function StatusLine({ status, text }: { status: Status; text: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2">
      <StatusDot status={status} /> {text}
    </span>
  );
}

export function Chips({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Stack">
      {items.map((t) => (
        <li key={t} className="rounded-full bg-accent-soft px-3 py-1 font-mono text-xs text-accent">
          {t}
        </li>
      ))}
    </ul>
  );
}

export function PanelTitle({ children, sub }: { children: React.ReactNode; sub?: React.ReactNode }) {
  return (
    <div className="mb-8 max-w-2xl">
      <h3 className="text-3xl leading-tight tracking-tight text-balance md:text-4xl">{children}</h3>
      {sub ? <p className="mt-3 leading-relaxed text-ink-2">{sub}</p> : null}
    </div>
  );
}
