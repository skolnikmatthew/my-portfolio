// ── Terminal file readout ─────────────────────────────────────────────────────

const BIO_LINES: { key: string; value: string }[] = [
  { key: "NAME",      value: "Matthew Skolnik" },
  { key: "STATUS",    value: "Builder" },
  { key: "LOCATION",  value: "NYC // EST" },
  { key: "EDUCATION", value: "Northeastern University — CS + Business Administration (Accounting)" },
  { key: "CURRENTLY", value: "Building a social connection app" },
  { key: "INTERESTS", value: "Data, AI, Cyberpunk, Design" },
];

// ── Skills grid ───────────────────────────────────────────────────────────────

const SKILL_CATEGORIES: { label: string; skills: string[] }[] = [
  {
    label: "Frontend",
    skills: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  },
  {
    label: "Backend",
    skills: ["Python", "FastAPI", "Node.js", "REST APIs"],
  },
  {
    label: "Data",
    skills: ["Pandas", "SQL", "PostgreSQL", "Data Pipelines"],
  },
  {
    label: "Tools",
    skills: ["Git", "Docker", "Claude AI", "Vercel"],
  },
];

// ── Component ─────────────────────────────────────────────────────────────────

export default function AboutSection() {
  return (
    <section id="about" className="mx-auto w-full max-w-6xl px-6 py-24">

      {/* Section header */}
      <div className="mb-12 flex items-center gap-4">
        <span className="font-mono text-xs tracking-[0.3em] text-neon-green uppercase whitespace-nowrap">
          ABOUT.EXE
        </span>
        <div className="h-px flex-1 bg-neon-green/15" />
        <span className="font-mono text-xs tracking-[0.2em] text-foreground/30 uppercase whitespace-nowrap">
          SYS.BIO
        </span>
      </div>

      {/* Two-column layout */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">

        {/* LEFT — terminal file readout */}
        <div
          className="border border-neon-green/20 bg-[#0d0d18] p-5"
          style={{ borderRadius: "2px" }}
        >
          {/* Terminal title bar */}
          <div className="mb-4 flex items-center gap-2 border-b border-neon-green/10 pb-3">
            <span className="h-2 w-2 rounded-full bg-hot-pink/60" />
            <span className="h-2 w-2 rounded-full bg-neon-green/40" />
            <span className="h-2 w-2 rounded-full bg-electric-blue/40" />
            <span className="font-mono ml-2 text-[10px] tracking-[0.25em] text-foreground/30 uppercase">
              bio.txt
            </span>
          </div>

          {/* File lines */}
          <div className="flex flex-col gap-2.5">
            {BIO_LINES.map(({ key, value }) => (
              <div key={key} className="flex items-baseline gap-3 font-mono text-sm">
                <span className="w-28 shrink-0 text-hot-pink tracking-widest">
                  {key}
                </span>
                <span className="text-foreground/20 select-none">//</span>
                <span className="text-neon-green">{value}</span>
              </div>
            ))}
          </div>

          {/* Blinking cursor */}
          <div className="mt-4 flex items-center gap-1 font-mono text-sm text-neon-green/40">
            <span>{">"}</span>
            <span className="blink-dot inline-block h-3.5 w-px bg-neon-green/60" />
          </div>
        </div>

        {/* RIGHT — bio paragraphs */}
        <div className="flex flex-col justify-center gap-5">
          <p className="font-body text-base leading-relaxed text-foreground/70">
            I&apos;m a problem solver who thrives on tackling massive challenges
            and building things that shouldn&apos;t be possible. CS and Business
            grad from Northeastern, with a concentration in accounting — I think
            in systems whether it&apos;s code or numbers.
          </p>
          <p className="font-body text-base leading-relaxed text-foreground/70">
            After time away from active development, I&apos;m back and building
            harder than before. Currently deep in a social connection app that
            reimagines how people meet — map-based profiles, intentional limits,
            real connections over endless scrolling.
          </p>
          <p className="font-body text-base leading-relaxed text-foreground/70">
            I use every tool available to ship fast and think bigger — including
            AI. Not a shortcut, just the new power tool.
          </p>
        </div>
      </div>

      {/* Skills grid */}
      <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {SKILL_CATEGORIES.map(({ label, skills }) => (
          <div
            key={label}
            className="group relative border border-white/[0.06] bg-[#111] p-4 transition-colors duration-300 hover:border-white/[0.12]"
            style={{ borderRadius: "2px" }}
          >
            {/* Left accent */}
            <span
              aria-hidden
              className="absolute inset-y-0 left-0 w-0.5 bg-neon-green opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            />

            <p className="font-mono mb-3 text-[10px] tracking-[0.25em] text-hot-pink uppercase">
              {label}
            </p>
            <ul className="flex flex-col gap-1.5">
              {skills.map((skill) => (
                <li
                  key={skill}
                  className="font-mono text-xs text-foreground/50 tracking-wide"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

    </section>
  );
}
