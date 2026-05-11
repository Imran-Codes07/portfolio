// TODO: Replace placeholder social URLs (LinkedIn, GitHub, Resume) before going live.
import { type ComponentType } from "react";
import { ArrowUpRight, FileText, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";

type IconComp = ComponentType<{ size?: number | string; className?: string }>;

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Updater.sk", href: "#updater" },
  { label: "Placefy", href: "#placefy" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

const EXTERNAL_LINKS: {
  label: string;
  href: string;
  Icon: IconComp;
  external?: boolean;
}[] = [
  {
    label: "Email",
    href: "mailto:muhammadimranf23@nutech.edu.pk",
    Icon: Mail,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/",
    Icon: LinkedinIcon,
    external: true,
  },
  {
    label: "GitHub",
    href: "https://github.com/",
    Icon: GithubIcon,
    external: true,
  },
  // TODO: link to hosted PDF resume
  { label: "Resume", href: "#", Icon: FileText },
];

const BUILT_WITH = [
  "Next.js 16",
  "Tailwind v4",
  "Motion",
  "Lenis",
  "Vercel",
  "Antigravity",
];

export default function Footer() {
  return (
    <footer className="relative w-full overflow-hidden border-t border-border-subtle bg-bg-elev/40 backdrop-blur-sm">
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-16 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="flex flex-col gap-4 lg:col-span-5">
            <span className="font-mono text-2xl font-medium text-accent">
              MI
            </span>
            <p className="font-display-italic text-3xl text-text-primary">
              Muhammad Imran
            </p>
            <p className="font-sans text-sm text-text-muted">
              AI/ML developer and full-stack engineer.
            </p>
            <div className="mt-auto flex items-center gap-2 pt-4">
              <span className="relative inline-block h-1.5 w-1.5">
                <span className="absolute inset-0 animate-ping rounded-full bg-emerald-500 opacity-75" />
                <span className="absolute inset-0 rounded-full bg-emerald-500" />
              </span>
              <span className="font-mono text-eyebrow uppercase tracking-wide text-text-muted">
                AVAILABLE FOR WORK
              </span>
            </div>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-col gap-2 lg:col-span-3"
          >
            <span className="font-mono text-eyebrow uppercase tracking-wide text-text-muted">
              NAVIGATE
            </span>
            <ul className="mt-2 flex flex-col gap-2">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="font-sans text-sm text-text-primary transition-colors hover:text-accent"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col gap-2 lg:col-span-4">
            <span className="font-mono text-eyebrow uppercase tracking-wide text-text-muted">
              ELSEWHERE
            </span>
            <ul className="mt-2 flex flex-col gap-3">
              {EXTERNAL_LINKS.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target={l.external ? "_blank" : undefined}
                    rel={l.external ? "noopener noreferrer" : undefined}
                    className="group flex items-center justify-between gap-3"
                  >
                    <span className="flex items-center gap-2.5 font-sans text-sm text-text-primary transition-colors group-hover:text-accent">
                      <l.Icon
                        size={18}
                        aria-hidden
                        className="text-text-muted transition-colors group-hover:text-accent"
                      />
                      {l.label}
                    </span>
                    <ArrowUpRight
                      size={14}
                      aria-hidden
                      className="text-text-muted transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle pt-8">
          <span className="font-mono text-eyebrow uppercase tracking-wide text-text-muted">
            © 2026 MUHAMMAD IMRAN
          </span>
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-eyebrow uppercase tracking-wide text-text-muted">
              BUILT WITH
            </span>
            {BUILT_WITH.map((b) => (
              <span
                key={b}
                className="rounded-md border border-border-subtle bg-bg-base/60 px-2 py-0.5 font-mono text-xs text-text-primary"
              >
                {b}
              </span>
            ))}
          </div>
        </div>
      </div>

      <span
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-0 right-0 z-0 translate-y-1/2 text-center font-display-italic leading-none text-text-muted"
        style={{
          fontSize: "clamp(6rem, 18vw, 16rem)",
          opacity: 0.08,
        }}
      >
        muhammad imran
      </span>
    </footer>
  );
}
