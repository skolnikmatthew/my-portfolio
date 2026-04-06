"use client";

export default function ScrollAboutButton() {
  function handleClick() {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <button
      onClick={handleClick}
      className="font-display border border-hot-pink px-6 py-3 text-sm font-bold uppercase tracking-widest text-hot-pink transition-colors hover:bg-hot-pink/10 cursor-pointer"
      style={{ borderRadius: "2px" }}
    >
      // ABOUT
    </button>
  );
}
