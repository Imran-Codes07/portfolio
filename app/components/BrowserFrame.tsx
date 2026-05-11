"use client";

import { type ReactNode } from "react";

const TRAFFIC_LIGHTS = [
  { color: "#FF5F57" },
  { color: "#FEBC2E" },
  { color: "#28C840" },
];

export default function BrowserFrame({
  url,
  children,
  className = "max-w-2xl mx-auto",
}: {
  url: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`glass relative w-full rounded-2xl p-3 shadow-2xl ${className}`}
    >
      <div className="flex items-center gap-2 px-2 py-1.5">
        <div className="flex items-center gap-1.5">
          {TRAFFIC_LIGHTS.map((l) => (
            <span
              key={l.color}
              className="block h-3 w-3 rounded-full"
              style={{ backgroundColor: l.color }}
            />
          ))}
        </div>
        <div className="mx-auto rounded-md border border-border-subtle bg-bg-base/60 px-3 py-1 font-mono text-xs text-text-muted">
          {url}
        </div>
        <div className="w-[54px]" aria-hidden />
      </div>
      <div className="relative mt-2 aspect-[16/10] w-full overflow-hidden rounded-xl border border-border-subtle bg-bg-elev">
        {children}
      </div>
    </div>
  );
}
