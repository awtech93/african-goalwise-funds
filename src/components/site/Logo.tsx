import { Link } from "@tanstack/react-router";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-2.5" aria-label="Alpha Wolf Goals home">
      <svg viewBox="0 0 64 64" className="size-8 shrink-0" aria-hidden>
        <rect width="64" height="64" rx="16" fill="#004f71" />
        <path d="M14 46 26 18l6 12 6-12 12 28h-7l-5-12-6 12-6-12-5 12z" fill="#f7f3ec" />
        <circle cx="48" cy="18" r="4" fill="#d6a93a" />
      </svg>
      <span className="awm-display text-[1.2rem] leading-none" style={{ color: light ? "#f7f3ec" : "#0b1721", fontFamily: "var(--awm-font-display)" }}>
        Alpha Wolf <span className="awm-italic" style={light ? { color: "#f0c660" } : undefined}>Goals</span>
      </span>
    </Link>
  );
}
