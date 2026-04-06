import ScrollButton from "./ScrollButton";
import ScrollAboutButton from "./ScrollAboutButton";

const PILLS: { label: string; colorClass: string }[] = [
  { label: "Next.js", colorClass: "border-neon-green text-neon-green" },
  { label: "Python",  colorClass: "border-hot-pink text-hot-pink" },
  { label: "Data",    colorClass: "border-electric-blue text-electric-blue" },
  { label: "APIs",    colorClass: "border-neon-green/40 text-neon-green/40" },
];

export default function HeroSection() {
  return (
    <section id="hero" className="relative flex min-h-screen flex-col justify-center overflow-hidden">

      {/* CSS grid background */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0,255,170,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,255,170,0.04) 1px, transparent 1px)
          `,
          backgroundSize: "44px 44px",
        }}
      />

      {/* Scanline overlay */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `repeating-linear-gradient(
            0deg,
            transparent,
            transparent 3px,
            rgba(0,0,0,0.07) 3px,
            rgba(0,0,0,0.07) 4px
          )`,
        }}
      />

      {/* Two-column grid */}
      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-16 px-6 py-24 lg:grid-cols-2">

        {/* ── LEFT ──────────────────────────────────────────── */}
        <div className="relative flex flex-col gap-6 p-6 sm:p-8">

          {/* Corner brackets */}
          <span
            aria-hidden
            className="pointer-events-none absolute left-0 top-0 h-8 w-8 border-l-2 border-t-2 border-neon-green"
          />
          <span
            aria-hidden
            className="pointer-events-none absolute bottom-0 right-0 h-8 w-8 border-b-2 border-r-2 border-hot-pink"
          />

          {/* System label */}
          <p className="font-mono text-xs tracking-[0.3em] text-neon-green">
            SYS.ID // BUILDER
          </p>

          {/* Name with glitch animation */}
          <h1 className="glitch-name font-display text-5xl font-black uppercase leading-none tracking-tight text-white sm:text-6xl xl:text-7xl">
            MATTHEW<br />SKOLNIK
          </h1>

          {/* Tagline */}
          <p className="font-body max-w-sm text-lg leading-relaxed text-foreground/60">
            CS grad. Builder of data-driven apps and things that shouldn&apos;t exist.
          </p>

          {/* Skill pills */}
          <div className="flex flex-wrap gap-2">
            {PILLS.map(({ label, colorClass }) => (
              <span
                key={label}
                className={`font-mono border px-3 py-1 text-xs tracking-widest uppercase ${colorClass}`}
                style={{ borderRadius: "2px" }}
              >
                {label}
              </span>
            ))}
          </div>

          {/* CTA buttons */}
          <div className="flex flex-wrap gap-4 pt-2">
            <ScrollButton />
            <ScrollAboutButton />
          </div>
        </div>

        {/* ── RIGHT ─────────────────────────────────────────── */}
        <div className="flex flex-col gap-4">

          {/* Status box */}
          <div
            className="border border-neon-green/20 bg-white/[0.02] p-5"
            style={{ borderRadius: "2px" }}
          >
            <p className="font-mono mb-4 border-b border-neon-green/10 pb-2 text-xs tracking-[0.25em] text-neon-green/40">
              STATUS
            </p>
            <div className="flex flex-col gap-3 font-mono text-sm">

              {/* Online indicator */}
              <div className="flex items-center gap-3">
                <span
                  aria-hidden
                  className="blink-dot inline-block h-2 w-2 rounded-full bg-neon-green"
                />
                <span className="tracking-widest text-neon-green">ONLINE</span>
              </div>

              {/* Location */}
              <div className="flex items-center gap-2 text-foreground/40">
                <span className="text-electric-blue/50">LOC</span>
                <span className="text-foreground/20">//</span>
                <span>NYC // EST</span>
              </div>

              {/* Availability */}
              <div className="flex items-center gap-2 text-foreground/40">
                <span className="text-hot-pink/50">{">"}</span>
                <span>OPEN TO COLLAB</span>
              </div>
            </div>
          </div>

          {/* Current project box */}
          <div
            className="border border-neon-green/20 bg-white/[0.02] p-5"
            style={{ borderRadius: "2px" }}
          >
            <p className="font-mono mb-4 border-b border-neon-green/10 pb-2 text-xs tracking-[0.25em] text-neon-green/40">
              CURRENT_PROJECT
            </p>
            <div className="font-mono text-sm">
              <p className="mb-3 text-foreground/60">portfolio-v2.exe</p>
              <div className="flex items-center gap-3">
                {/* Track */}
                <div
                  className="h-1.5 flex-1 overflow-hidden bg-white/5"
                  style={{ borderRadius: "1px" }}
                >
                  {/* Fill */}
                  <div
                    className="progress-bar-fill h-full bg-neon-green"
                    style={{ borderRadius: "1px" }}
                  />
                </div>
                <span className="tabular-nums text-xs text-neon-green/50">67%</span>
              </div>
            </div>
          </div>

          {/* CONTACT.SYS box */}
          <div
            className="border border-neon-green/20 bg-white/[0.02] p-5"
            style={{ borderRadius: "2px" }}
          >
            <p className="font-mono mb-4 border-b border-neon-green/10 pb-2 text-xs tracking-[0.25em] text-neon-green/40">
              CONTACT.SYS
            </p>
            <div className="flex flex-col gap-2.5 font-mono text-sm">

              <div className="flex items-baseline gap-3">
                <span className="w-20 shrink-0 text-xs text-hot-pink tracking-widest">EMAIL</span>
                <span className="text-neon-green">skolnikmatthew@gmail.com</span>
              </div>

              <div className="flex items-baseline gap-3">
                <span className="w-20 shrink-0 text-xs text-hot-pink tracking-widest">GITHUB</span>
                <a
                  href="https://github.com/skolnikmatthew"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-electric-blue transition-opacity hover:opacity-70"
                >
                  github.com/skolnikmatthew
                </a>
              </div>

              <div className="flex items-baseline gap-3">
                <span className="w-20 shrink-0 text-xs text-hot-pink tracking-widest">LINKEDIN</span>
                <a
                  href="https://www.linkedin.com/in/matthewskolnik/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-electric-blue transition-opacity hover:opacity-70"
                >
                  linkedin.com/in/matthewskolnik
                </a>
              </div>

              <p className="mt-1 text-xs tracking-widest text-hot-pink/40">
                // OPEN TO OPPORTUNITIES
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
