import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-2.5" aria-label="Alpha Wolf Goals home">
      <svg viewBox="0 0 64 64" className="size-9 shrink-0" aria-hidden>
        <rect width="64" height="64" rx="14" className="fill-primary" />
        <path d="M14 46 26 18l6 12 6-12 12 28h-7l-5-12-6 12-6-12-5 12z" className="fill-primary-foreground" />
        <circle cx="48" cy="18" r="4" className="fill-emerald" />
      </svg>
      <span className={cn("font-display text-lg font-bold leading-none tracking-tight", dark ? "text-midnight-foreground" : "text-midnight")}>
        Alpha Wolf <span className="text-emerald">Goals</span>
      </span>
    </Link>
  );
}
