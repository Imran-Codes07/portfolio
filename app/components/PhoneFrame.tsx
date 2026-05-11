"use client";

import { type ReactNode } from "react";

export default function PhoneFrame({
  children,
  className = "max-w-[200px]",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`glass relative aspect-[9/19] w-full rounded-[36px] p-2 shadow-2xl ${className}`}
    >
      <div className="relative h-full w-full overflow-hidden rounded-[28px] border border-border-subtle bg-bg-elev">
        <div
          aria-hidden
          className="absolute left-1/2 top-0 z-10 h-5 w-16 -translate-x-1/2 rounded-b-2xl bg-bg-base"
        />
        <div className="relative h-full w-full pt-6">{children}</div>
      </div>
    </div>
  );
}
