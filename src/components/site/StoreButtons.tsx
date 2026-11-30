import { SITE } from "./config";
import { cn } from "@/lib/utils";

function Apple() {
  return (<svg viewBox="0 0 24 24" className="size-6" fill="currentColor" aria-hidden><path d="M16.37 12.6c-.02-2.2 1.8-3.26 1.88-3.31-1.02-1.5-2.62-1.7-3.19-1.72-1.36-.14-2.65.8-3.34.8-.69 0-1.75-.78-2.88-.76-1.48.02-2.85.86-3.61 2.19-1.54 2.67-.39 6.62 1.11 8.79.73 1.06 1.6 2.25 2.75 2.2 1.1-.04 1.52-.71 2.85-.71 1.33 0 1.71.71 2.88.69 1.19-.02 1.94-1.08 2.67-2.14.84-1.23 1.19-2.42 1.21-2.48-.03-.01-2.31-.89-2.33-3.55ZM14.2 6.14c.61-.74 1.02-1.76.91-2.78-.88.04-1.94.59-2.57 1.32-.56.65-1.06 1.69-.93 2.69.98.08 1.98-.5 2.59-1.23Z"/></svg>);
}
function Play() {
  return (<svg viewBox="0 0 24 24" className="size-6" aria-hidden><path d="M3.6 2.3 13.4 12l-9.8 9.7c-.3-.2-.5-.6-.5-1.1V3.4c0-.5.2-.9.5-1.1Z" fill="#00D7FE"/><path d="m16.7 8.7-3.3 3.3-9.8-9.7c.3-.2.8-.2 1.3.1l11.8 6.3Z" fill="#00F076"/><path d="m16.7 15.3-11.8 6.3c-.5.3-1 .3-1.3.1l9.8-9.7 3.3 3.3Z" fill="#FF3A44"/><path d="M20.4 12c0 .5-.3 1-.8 1.3l-2.9 2-3.3-3.3 3.3-3.3 2.9 2c.5.3.8.8.8 1.3Z" fill="#FFD500"/></svg>);
}

export function StoreButtons({ dark = false, className }: { dark?: boolean; className?: string }) {
  const base = cn(
    "inline-flex items-center gap-3 rounded-xl px-4 py-2.5 transition-transform hover:-translate-y-0.5",
    dark ? "bg-midnight-foreground text-midnight" : "bg-midnight text-midnight-foreground",
  );
  return (
    <div className={cn("flex flex-wrap gap-3", className)}>
      <a href={SITE.appStore} target="_blank" rel="noreferrer" className={base}>
        <Apple />
        <span className="text-left leading-tight"><span className="block text-[10px] opacity-75">Download on the</span><span className="block font-display text-base font-semibold">App Store</span></span>
      </a>
      <a href={SITE.playStore} target="_blank" rel="noreferrer" className={base}>
        <Play />
        <span className="text-left leading-tight"><span className="block text-[10px] opacity-75">Get it on</span><span className="block font-display text-base font-semibold">Google Play</span></span>
      </a>
    </div>
  );
}
