"use client";

// TODO: Replace placeholder LinkedIn and GitHub URLs before going live.
import { type ComponentType, useEffect, useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";

type IconComp = ComponentType<{ size?: number | string; className?: string }>;

const AVAILABLE_PILLS = [
  "INTERNSHIPS",
  "FREELANCE",
  "COLLABORATIONS",
  "RESEARCH",
];

const easeOutExpo = [0.22, 1, 0.36, 1] as const;

function PulsingDot() {
  return (
    <span className="relative inline-block h-1.5 w-1.5">
      <motion.span
        className="absolute inset-0 rounded-full bg-emerald-500"
        animate={{ scale: [1, 1.4], opacity: [1, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut" }}
      />
      <span className="absolute inset-0 rounded-full bg-emerald-500" />
    </span>
  );
}

function LocalTime() {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Karachi",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
    const tick = () => setTime(formatter.format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  if (!time) {
    return (
      <span className="font-mono text-base tabular-nums text-text-primary">
        --:--:-- PKT
      </span>
    );
  }

  const parts = time.split(":");
  return (
    <span className="font-mono text-base tabular-nums text-text-primary">
      {parts.map((p, i) => (
        <span key={i}>
          {p}
          {i < parts.length - 1 && (
            <span className="colon-blink mx-0.5">:</span>
          )}
        </span>
      ))}
      {" PKT"}
    </span>
  );
}

function ContactCard({
  href,
  target,
  rel,
  Icon,
  eyebrow,
  handle,
  cta,
  badge,
  index,
}: {
  href: string;
  target?: string;
  rel?: string;
  Icon: IconComp;
  eyebrow: string;
  handle: string;
  cta: string;
  badge?: string;
  index: number;
}) {
  return (
    <motion.a
      href={href}
      target={target}
      rel={rel}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{
        opacity: { duration: 0.5, delay: index * 0.08 },
        y: { type: "spring", stiffness: 300, damping: 22 },
      }}
      className="glass-strong group relative flex cursor-pointer flex-col gap-4 overflow-hidden rounded-2xl p-6"
    >
      <div className="flex items-start justify-between">
        <Icon size={28} aria-hidden className="text-accent" />
        {badge && (
          <span className="glass rounded-full px-2 py-0.5 font-mono text-xs text-text-muted">
            {badge}
          </span>
        )}
      </div>
      <span className="font-mono text-eyebrow uppercase tracking-wide text-text-muted">
        {eyebrow}
      </span>
      <p className="break-all font-sans text-base font-medium text-text-primary">
        {handle}
      </p>
      <div className="mt-auto flex items-center gap-2">
        <span className="font-sans text-sm text-text-primary">{cta}</span>
        <ArrowUpRight
          size={14}
          aria-hidden
          className="text-text-primary transition-transform duration-300 ease-out group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent"
        />
      </div>
      <span
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-300 ease-out group-hover:scale-x-100"
      />
    </motion.a>
  );
}

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="section-pad relative flex min-h-[80vh] w-full items-center"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-12 px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <span className="font-mono text-eyebrow uppercase tracking-wide text-text-muted">
            08 / GET IN TOUCH
          </span>
          <div className="glass flex items-center gap-2 rounded-full px-3 py-1">
            <PulsingDot />
            <span className="font-mono text-eyebrow uppercase tracking-wide text-accent-deep">
              AVAILABLE Q2 2026
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <h2
            id="contact-heading"
            className="font-sans text-display font-medium leading-[0.9] tracking-tighter text-text-primary"
          >
            <motion.span
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: easeOutExpo }}
              className="block"
            >
              Currently taking on
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: easeOutExpo, delay: 0.15 }}
              className="block"
            >
              <span className="font-display-italic text-accent">new</span>{" "}
              projects.
            </motion.span>
          </h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: easeOutExpo, delay: 0.4 }}
            className="max-w-2xl font-sans text-lg leading-relaxed text-text-muted lg:text-xl"
          >
            AI/ML systems, backend platforms, automation pipelines, and
            AI-driven product work. Open to internships, freelance, and
            meaningful collaborations.
          </motion.p>
          <div className="flex flex-wrap gap-2">
            {AVAILABLE_PILLS.map((p, i) => (
              <motion.span
                key={p}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{
                  duration: 0.5,
                  ease: "easeOut",
                  delay: i * 0.08,
                }}
                className="glass rounded-full px-4 py-2 font-mono text-eyebrow uppercase tracking-wide text-text-primary"
              >
                {p}
              </motion.span>
            ))}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          <ContactCard
            index={0}
            href="mailto:muhammadimranf23@nutech.edu.pk"
            Icon={Mail}
            eyebrow="EMAIL"
            handle="muhammadimranf23@nutech.edu.pk"
            cta="Send a message"
            badge="PRIMARY"
          />
          <ContactCard
            index={1}
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noopener noreferrer"
            Icon={LinkedinIcon}
            eyebrow="LINKEDIN"
            handle="/in/muhammad-imran"
            cta="View profile"
          />
          <ContactCard
            index={2}
            href="https://github.com/"
            target="_blank"
            rel="noopener noreferrer"
            Icon={GithubIcon}
            eyebrow="GITHUB"
            handle="@muhammad-imran"
            cta="See repositories"
          />
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle pt-8">
          <div className="flex flex-wrap items-center gap-4">
            <span className="font-mono text-eyebrow uppercase tracking-wide text-text-muted">
              LOCAL TIME
            </span>
            <LocalTime />
            <span aria-hidden className="text-text-muted">
              •
            </span>
            <span className="flex items-center gap-1.5 font-mono text-eyebrow uppercase tracking-wide text-text-muted">
              <MapPin size={12} aria-hidden />
              ISLAMABAD, PK
            </span>
          </div>
          <p className="font-display-italic text-base text-text-muted">
            Thanks for scrolling.
          </p>
        </div>
      </div>
    </section>
  );
}
