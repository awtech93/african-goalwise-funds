import { Localized } from "@/lib/i18n/LanguageProvider";
import { SITE } from "./config";
import { cn } from "@/lib/utils";

export function AppleIcon() {
  return <Localized>{(<svg viewBox="0 0 24 24" className="size-[18px]" fill="currentColor" aria-hidden><path d="M16.37 12.6c-.02-2.2 1.8-3.26 1.88-3.31-1.02-1.5-2.62-1.7-3.19-1.72-1.36-.14-2.65.8-3.34.8-.69 0-1.75-.78-2.88-.76-1.48.02-2.85.86-3.61 2.19-1.54 2.67-.39 6.62 1.11 8.79.73 1.06 1.6 2.25 2.75 2.2 1.1-.04 1.52-.71 2.85-.71 1.33 0 1.71.71 2.88.69 1.19-.02 1.94-1.08 2.67-2.14.84-1.230 1.19-2.42 1.21-2.48-.03-.01-2.31-.89-2.33-3.55ZM14.2 6.14c.61-.74 1.02-1.76.91-2.78-.88.04-1.94.59-2.570 1.32-.56.65-1.06 1.69-.93 2.69.98.08 1.98-.5 2.59-1.23Z"/></svg>)}</Localized>;
}
export function PlayIcon() {
  return <Localized>{(<svg viewBox="0 0 24 24" className="size-[18px]" fill="currentColor" aria-hidden><path d="M4 2.8v18.4c0 .5.5.8.9.6l15.4-8.9c.4-.2.4-.9 0-1.1L4.9 2.2C4.5 2 4 2.3 4 2.8Z"/></svg>)}</Localized>;
}

export function StoreButtons({ variant = "primary", className }: { variant?: "primary" | "gold" | "ghost"; className?: string }) {
  const cls = cn("awm-btn", variant === "gold" ? "awm-btn-gold" : variant === "ghost" ? "awm-btn-ghost" : "awm-btn-primary");
  return <Localized>{(
    <div className={cn("flex w-full flex-nowrap justify-center sm:w-auto gap-2.5 sm:justify-start sm:gap-3", className)}>
      <a href={SITE.appStore} target="_blank" rel="noreferrer" className={cn(cls, "awm-store-btn whitespace-nowrap")}><AppleIcon />App Store</a>
      <a href={SITE.playStore} target="_blank" rel="noreferrer" className={cn(cls, "awm-store-btn whitespace-nowrap")}><PlayIcon />Google Play</a>
    </div>
  )}</Localized>;
}
