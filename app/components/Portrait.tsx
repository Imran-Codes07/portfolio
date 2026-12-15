import Image from "next/image";
import clsx from "clsx";

/** Muhammad's photo in a circle, with an offset outline ring for depth. */
export default function Portrait({ size = 440, className, priority }: { size?: number; className?: string; priority?: boolean }) {
  return (
    <div className={clsx("relative aspect-square", className)} style={{ maxWidth: size }}>
      <span aria-hidden className="absolute inset-0 translate-x-3 translate-y-3 rounded-full border border-signal/40" />
      <Image
        src="/portrait.webp"
        alt="Muhammad Imran, arms crossed, smiling"
        width={720}
        height={720}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        sizes={`(max-width: 768px) 80vw, ${size}px`}
        className="relative h-full w-full rounded-full"
      />
    </div>
  );
}
