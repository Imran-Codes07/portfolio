import Link from "next/link";
import Reveal from "../Reveal";

export default function CTA() {
  return (
    <section aria-labelledby="cta-title" className="wrap pb-20 md:pb-28">
      <Reveal className="relative isolate overflow-hidden rounded-2xl border border-rule-strong bg-deep px-6 py-20 text-center md:py-28">
        <div aria-hidden className="glow-a absolute -bottom-1/2 left-1/4 -z-10 h-[120%] w-[70%] rounded-full bg-signal/40 blur-[110px]" />
        <div aria-hidden className="glow-b absolute -top-1/2 right-0 -z-10 h-[90%] w-[40%] rounded-full bg-accent/20 blur-[110px]" />
        <p className="label flex items-center justify-center gap-2 text-ink-2">
          <span className="dot dot-live" /> Available now
        </p>
        <h2 id="cta-title" className="display mt-6 text-mega">
          Let&apos;s build it <span className="serif-i text-ink">properly.</span>
        </h2>
        <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-ink-2">
          Open to AI engineering roles, internships and freelance builds. Send me the problem and let&apos;s talk.
        </p>
        <div className="mt-8 flex justify-center gap-2">
          <Link href="/contact" className="rounded-md bg-ink px-5 py-3 text-sm font-medium text-paper transition-colors hover:bg-white">
            Start a project
          </Link>
          <Link href="/contact" aria-label="Start a project" className="group grid w-12 place-items-center rounded-md border border-rule-strong hover:border-ink">
            <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-0.5">→</span>
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
