"use client";

import { useEffect, useState, useRef } from "react";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);
  const [scanning, setScanning] = useState(false);
  const scanTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > window.innerHeight * 0.8);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function handleClick() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleMouseEnter() {
    if (scanTimer.current) clearTimeout(scanTimer.current);
    setScanning(true);
    // Reset after animation completes so it can replay on next hover
    scanTimer.current = setTimeout(() => setScanning(false), 560);
  }

  return (
    <button
      onClick={handleClick}
      onMouseEnter={handleMouseEnter}
      aria-label="Back to top"
      className="group fixed bottom-6 right-16 z-50 cursor-pointer p-2 transition-all duration-300"
      style={{
        opacity: visible ? 1 : 0,
        pointerEvents: visible ? "auto" : "none",
        transform: visible ? "translateY(0)" : "translateY(10px)",
      }}
    >
      {/* Corner bracket — top-left */}
      <span
        aria-hidden
        className="absolute left-0 top-0 h-5 w-5 border-l-2 border-t-2 border-neon-green"
      />
      {/* Corner bracket — bottom-right */}
      <span
        aria-hidden
        className="absolute bottom-0 right-0 h-5 w-5 border-b-2 border-r-2 border-neon-green"
      />

      {/* Button face */}
      <span
        className="glow-pulse relative flex h-[72px] w-[72px] flex-col items-center justify-center gap-1 overflow-hidden border border-neon-green/40 bg-bg transition-all duration-200 group-hover:border-neon-green group-hover:bg-neon-green/5"
        style={{ borderRadius: "2px" }}
      >
        {/* Scan-line sweep */}
        <span
          aria-hidden
          className={`pointer-events-none absolute left-0 h-[2px] w-full bg-neon-green/30 ${scanning ? "scan-sweep" : "hidden"}`}
          style={{ top: "-100%" }}
        />

        {/* Up-arrow SVG */}
        <svg
          width="26"
          height="26"
          viewBox="0 0 18 18"
          fill="none"
          aria-hidden
          className="text-neon-green transition-transform duration-200 group-hover:-translate-y-0.5"
        >
          <polyline
            points="3,12 9,5 15,12"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
          <line
            x1="9" y1="5"
            x2="9" y2="15"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="square"
          />
        </svg>

        {/* TOP label */}
        <span
          className="font-mono text-neon-green transition-transform duration-200 group-hover:-translate-y-0.5"
          style={{ fontSize: "11px", letterSpacing: "0.2em", lineHeight: 1 }}
        >
          TOP
        </span>
      </span>
    </button>
  );
}
