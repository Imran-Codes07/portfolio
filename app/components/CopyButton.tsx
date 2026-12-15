"use client";

import { useState } from "react";

export default function CopyButton({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        } catch {
          window.location.href = `mailto:${value}`;
        }
      }}
      className="rounded-full border border-console-rule px-3 py-1 font-mono text-xs text-console-dim transition-colors hover:border-console-ink hover:text-console-ink"
      aria-label={`Copy ${value}`}
    >
      <span aria-live="polite">{copied ? "copied ✓" : "copy"}</span>
    </button>
  );
}
