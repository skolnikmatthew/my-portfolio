"use client";

interface Props {
  targetId: string;
  label: string;
}

export default function NavLink({ targetId, label }: Props) {
  function handleClick() {
    document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <button
      onClick={handleClick}
      className="group relative cursor-pointer font-mono text-sm tracking-widest text-foreground/60 uppercase transition-colors hover:text-neon-green"
    >
      {/* > prefix */}
      <span className="text-electric-blue opacity-0 transition-opacity group-hover:opacity-100">
        {">"}&nbsp;
      </span>
      {label}
      {/* underline glow */}
      <span className="absolute -bottom-1 left-0 h-px w-0 bg-neon-green transition-all duration-300 group-hover:w-full" />
    </button>
  );
}
