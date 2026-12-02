import { Localized } from "@/lib/i18n/LanguageProvider";
import { ShieldCheck, Target, TrendingUp } from "lucide-react";
import screen from "@/assets/app-home-screen.jpg.asset.json";
import { cn } from "@/lib/utils";

/** Sleek device built in CSS around the real app screen. */
export function AppPhone({ className }: { className?: string }) {
  return <Localized>{(
    <div className={cn("relative rounded-[44px] bg-linear-to-br from-[#3a3d42] via-[#111214] to-[#000000] p-[3px] shadow-[0_50px_120px_-40px_rgba(0,79,113,0.55)]", className)}>
      <div className="rounded-[41px] bg-[#050505] p-[9px]">
        <div className="relative overflow-hidden rounded-[33px] bg-[#f2f6f8]">
          <img src={screen.url} alt="Alpha Wolf Goals app home screen showing total goal value and my goals" width={800} height={1677} loading="lazy" className="block h-auto w-full" />
          <span className="pointer-events-none absolute inset-0 bg-linear-to-br from-white/25 via-transparent to-transparent" />
        </div>
      </div>
    </div>
  )}</Localized>;
}

const CARDS = [
  { icon: Target, k: "Goals on track", v: "5 of 6", pos: "left-0 top-[20%] sm:left-[-8%] sm:top-[22%]", delay: "0s" },
  { icon: TrendingUp, k: "Total goal value", v: "₣252,837", pos: "right-0 top-[48%] sm:right-[-10%]", delay: "1.5s" },
  { icon: ShieldCheck, k: "Regulated funds only", v: "Licensed advisor", pos: "left-0 bottom-[12%] sm:left-[-4%]", delay: "3s" },
];

/** Phone with soft rings and floating glass stats for the app section. */
export function AppShowcase() {
  return <Localized>{(
    <div className="relative mx-auto w-full max-w-[460px] py-6">
      <div className="absolute inset-0 flex items-center justify-center" aria-hidden>
        <span className="absolute size-[110%] rounded-full border border-[#d6a93a]/25" />
        <span className="absolute size-[80%] rounded-full border border-[#004f71]/15" />
        <span className="absolute size-[60%] rounded-full bg-[#d6a93a]/25 blur-3xl" />
      </div>
      <div className="relative mx-auto w-[66%]">
        <div>
          <AppPhone />
        </div>
      </div>
      {CARDS.map((c) => (
        <div key={c.k} className={cn("awm-glass-strong absolute flex items-center gap-2 !rounded-2xl px-3 py-2 sm:gap-3 sm:px-4 sm:py-3", c.pos)} style={{ animation: `awm-float 8s ease-in-out ${c.delay} infinite` }}>
          <span className="flex size-7 sm:size-9 shrink-0 items-center justify-center rounded-full bg-[#004f71] text-[#f0c660]"><c.icon className="size-4" /></span>
          <span className="leading-tight">
            <span className="block text-[9px] sm:text-[11px] uppercase tracking-[0.14em] text-[#0b1721]/50">{c.k}</span>
            <span className="block font-serif text-[13px] sm:text-[16px] text-[#004f71]">{c.v}</span>
          </span>
        </div>
      ))}
    </div>
  )}</Localized>;
}
