"use client";

import { useState } from "react";
import { PRINCIPLES } from "../data";
import { AccordionItem } from "./Accordion";

export default function Principles() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="border-t border-ink">
      {PRINCIPLES.map((p, i) => (
        <AccordionItem
          key={p.title}
          open={open === i}
          onToggle={() => setOpen(open === i ? null : i)}
          header={
            <span className="flex items-baseline gap-5">
              <span className="font-mono text-xs text-accent">0{i + 1}</span>
              <span className="text-2xl tracking-tight md:text-3xl">{p.title}</span>
            </span>
          }
        >
          <p className="max-w-2xl pl-9 leading-relaxed text-ink-2">{p.body}</p>
        </AccordionItem>
      ))}
    </div>
  );
}
