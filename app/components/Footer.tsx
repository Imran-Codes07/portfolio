import Link from "next/link";
import { PROFILE } from "../data";

export default function Footer() {
  return (
    <footer className="border-t border-rule">
      <div className="wrap flex flex-wrap items-center justify-between gap-4 py-8 font-mono text-xs text-ink-3">
        <p>© {new Date().getFullYear()} Muhammad Imran · {PROFILE.location}</p>
        <ul className="flex gap-5">
          <li>
            <a href={PROFILE.linkedin} target="_blank" rel="noopener" className="link-u hover:text-ink">
              LinkedIn
            </a>
          </li>
          <li>
            <a href={PROFILE.github} target="_blank" rel="noopener" className="link-u hover:text-ink">
              GitHub
            </a>
          </li>
          <li>
            <Link href="/contact" className="link-u hover:text-ink">
              Contact
            </Link>
          </li>
        </ul>
      </div>
    </footer>
  );
}
