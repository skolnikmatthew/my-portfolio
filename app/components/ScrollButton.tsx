"use client";

export default function ScrollButton() {
  function handleClick() {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <button
      onClick={handleClick}
      className="font-display bg-neon-green px-6 py-3 text-sm font-bold uppercase tracking-widest text-bg transition-opacity hover:opacity-80 cursor-pointer"
      style={{ borderRadius: "2px" }}
    >
      ENTER
    </button>
  );
}
