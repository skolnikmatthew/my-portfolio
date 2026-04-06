import type { ReactNode } from "react";

// ── SVG icons ────────────────────────────────────────────────────────────────

function DataIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden>
      <rect x="4"  y="22" width="8" height="14" stroke="currentColor" strokeWidth="1.5" />
      <rect x="16" y="14" width="8" height="22" stroke="currentColor" strokeWidth="1.5" />
      <rect x="28" y="8"  width="8" height="28" stroke="currentColor" strokeWidth="1.5" />
      <polyline
        points="4,22 12,14 20,18 28,8"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="2 2"
        opacity="0.4"
      />
    </svg>
  );
}

function CodeIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden>
      <polyline
        points="14,10 4,20 14,30"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <polyline
        points="26,10 36,20 26,30"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line
        x1="22" y1="8" x2="18" y2="32"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.4"
      />
    </svg>
  );
}

function GridIcon() {
  const positions = [10, 20, 30];
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden>
      {positions.flatMap((cx) =>
        positions.map((cy) => (
          <circle
            key={`${cx}-${cy}`}
            cx={cx}
            cy={cy}
            r="2"
            fill="currentColor"
            opacity={cx === 20 && cy === 20 ? "1" : "0.4"}
          />
        ))
      )}
      <rect
        x="14" y="14" width="12" height="12"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.3"
      />
    </svg>
  );
}

// ── Data ─────────────────────────────────────────────────────────────────────

const TAG_COLOR: Record<string, string> = {
  "Next.js":     "border-neon-green/40    text-neon-green/70",
  "React":       "border-neon-green/30    text-neon-green/50",
  "Python":      "border-hot-pink/40      text-hot-pink/70",
  "Data":        "border-electric-blue/40 text-electric-blue/70",
  "In Progress": "border-hot-pink/40      text-hot-pink/70",
  "Coming Soon": "border-foreground/15    text-foreground/30",
};

interface Project {
  title: string;
  description: string;
  tags: string[];
  featured?: boolean;
  inProgress?: boolean;
  href: string;
  icon: ReactNode;
}

const PROJECTS: Project[] = [
  {
    title: "Connekt",
    description:
      "A social and dating app reimagining how people meet. Map-based profile discovery, capped at 5 connections per day to encourage intentionality over endless swiping.",
    tags: ["Next.js", "React", "Data", "In Progress"],
    featured: true,
    inProgress: true,
    href: "#",
    icon: <DataIcon />,
  },
  {
    title: "Project 02",
    description: "Something is brewing.",
    tags: ["Coming Soon"],
    href: "#",
    icon: <CodeIcon />,
  },
  {
    title: "Project 03",
    description: "Something is brewing.",
    tags: ["Coming Soon"],
    href: "#",
    icon: <GridIcon />,
  },
];

// ── Card ─────────────────────────────────────────────────────────────────────

function ProjectCard({ project }: { project: Project }) {
  const { title, description, tags, featured, inProgress, href, icon } = project;
  const placeholder = tags[0] === "Coming Soon";

  return (
    <div
      className={`group relative flex flex-col overflow-hidden border transition-colors duration-300 bg-[#111] ${
        featured
          ? "border-neon-green/40"
          : "border-white/[0.06] hover:border-white/[0.12]"
      }`}
      style={{ borderRadius: "2px" }}
    >
      {/* Left accent bar */}
      <span
        aria-hidden
        className={`absolute inset-y-0 left-0 w-0.5 bg-neon-green transition-opacity duration-300 ${
          featured ? "opacity-100" : "opacity-0 group-hover:opacity-100"
        }`}
      />

      {/* Thumbnail */}
      <div
        className="relative flex h-44 items-center justify-center overflow-hidden"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0,255,170,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,255,170,0.04) 1px, transparent 1px)
          `,
          backgroundSize: "28px 28px",
          backgroundColor: "#0d0d18",
        }}
      >
        <span
          className={`transition-colors duration-300 ${
            placeholder
              ? "text-foreground/15"
              : featured
              ? "text-neon-green"
              : "text-foreground/30 group-hover:text-neon-green/70"
          }`}
        >
          {icon}
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col gap-3 p-5">

        {/* Title + badge row */}
        <div className="flex items-center gap-3">
          <h3
            className={`font-body text-lg font-bold tracking-wide ${
              placeholder ? "text-foreground/30" : "text-white"
            }`}
          >
            {title}
          </h3>
          {inProgress && (
            <span
              className="font-mono text-[10px] tracking-widest uppercase px-2 py-0.5 border border-hot-pink/50 text-hot-pink/80"
              style={{ borderRadius: "2px" }}
            >
              IN-PROGRESS
            </span>
          )}
        </div>

        {/* Description */}
        <p
          className={`font-body text-sm leading-relaxed ${
            placeholder ? "text-foreground/20" : "text-foreground/50"
          }`}
        >
          {description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mt-auto pt-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className={`font-mono border px-2 py-0.5 text-[11px] tracking-widest uppercase ${
                TAG_COLOR[tag] ?? "border-foreground/15 text-foreground/30"
              }`}
              style={{ borderRadius: "2px" }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* View link */}
        <a
          href={href}
          className={`font-mono mt-3 flex items-center gap-2 text-xs tracking-widest uppercase transition-all duration-200 ${
            placeholder
              ? "pointer-events-none text-foreground/20"
              : "text-neon-green hover:gap-3"
          }`}
        >
          VIEW PROJECT
          <span aria-hidden>→</span>
        </a>
      </div>
    </div>
  );
}

// ── Section ───────────────────────────────────────────────────────────────────

export default function ProjectsSection() {
  return (
    <section id="projects" className="mx-auto w-full max-w-6xl px-6 py-24">

      {/* Section header */}
      <div className="mb-12 flex items-center gap-4">
        <span className="font-mono text-xs tracking-[0.3em] text-neon-green uppercase whitespace-nowrap">
          SELECTED_PROJECTS
        </span>
        <div className="h-px flex-1 bg-neon-green/15" />
        <span className="font-mono text-xs text-foreground/30 tabular-nums">
          [{String(PROJECTS.length).padStart(2, "0")}]
        </span>
      </div>

      {/* Card grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {PROJECTS.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>

    </section>
  );
}
