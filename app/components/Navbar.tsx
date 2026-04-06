import Link from "next/link";
import NavLink from "./NavLink";

const NAV_LINKS = [
  { label: "Work",  targetId: "projects" },
  { label: "About", targetId: "about" },
];

export default function Navbar() {
  return (
    <header className="relative w-full border-b border-neon-green/20 bg-bg/80 backdrop-blur-sm">
      {/* top scanline accent */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-neon-green to-transparent opacity-60" />

      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        {/* Logo / name */}
        <Link
          href="/"
          className="group flex items-center gap-2 font-display text-lg font-black tracking-widest text-neon-green uppercase"
        >
          <span className="text-hot-pink opacity-70 transition-opacity group-hover:opacity-100">[</span>
          <span className="transition-colors group-hover:text-white">MATTHEW SKOLNIK</span>
          <span className="text-hot-pink opacity-70 transition-opacity group-hover:opacity-100">]</span>
        </Link>

        {/* Nav links */}
        <ul className="flex items-center gap-8">
          {NAV_LINKS.map(({ label, targetId }) => (
            <li key={targetId}>
              <NavLink label={label} targetId={targetId} />
            </li>
          ))}
        </ul>
      </nav>

      {/* bottom scanline accent */}
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-electric-blue/40 to-transparent" />
    </header>
  );
}
