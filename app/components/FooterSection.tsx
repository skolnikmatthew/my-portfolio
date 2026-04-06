import Link from "next/link";
import NavLink from "./NavLink";

const NAV_LINKS = [
  { label: "Work",  targetId: "projects" },
  { label: "About", targetId: "about" },
];

const SOCIAL_LINKS = [
  { label: "GitHub",   href: "https://github.com/skolnikmatthew" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/matthewskolnik/" },
];

const YEAR = new Date().getFullYear();

export default function FooterSection() {
  return (
    <footer id="contact" className="relative mt-auto w-full border-t border-neon-green/15 bg-bg">

      {/* Top neon accent line */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-neon-green/40 to-transparent" />

      {/* Top-left corner bracket */}
      <span
        aria-hidden
        className="absolute left-6 top-0 h-5 w-5 border-l-2 border-t-2 border-neon-green/40"
      />

      {/* Main footer row */}
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-10 sm:flex-row sm:items-center sm:justify-between">

        {/* Logo */}
        <Link
          href="/"
          className="group flex items-center gap-1 font-display text-base font-black uppercase tracking-widest text-neon-green"
        >
          <span className="text-hot-pink opacity-60 transition-opacity group-hover:opacity-100">[</span>
          MS_
          <span className="text-hot-pink opacity-60 transition-opacity group-hover:opacity-100">]</span>
        </Link>

        {/* Nav links */}
        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap gap-6">
            {NAV_LINKS.map(({ label, targetId }) => (
              <li key={targetId}>
                <NavLink label={label} targetId={targetId} />
              </li>
            ))}
          </ul>
        </nav>

        {/* Social links */}
        <ul className="flex flex-wrap gap-6">
          {SOCIAL_LINKS.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs tracking-widest text-foreground/40 uppercase transition-colors hover:text-electric-blue"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/[0.04] px-6 py-4">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <p className="font-mono text-[10px] tracking-[0.2em] text-foreground/20 uppercase">
            // BUILT WITH NEXT.JS + TAILWIND + CAFFEINE
          </p>
          <p className="font-mono text-[10px] text-foreground/20 tabular-nums">
            {YEAR}
          </p>
        </div>
      </div>

    </footer>
  );
}
