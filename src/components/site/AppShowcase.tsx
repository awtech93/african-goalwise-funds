import { ShieldCheck, Target, TrendingUp } from "lucide-react";
import screen from "@/assets/app-home-screen.jpg.asset.json";
import { cn } from "@/lib/utils";

/** Sleek device built in CSS around the real app screen. */
export function AppPhone({ className }: { className?: string }) {
  return (
    <div className={cn("relative rounded-[44px] bg-linear-to-br from-[#e9cf86] via-[#a8812c] to-[#5c4413] p-[3px] shadow-[0_50px_120px_-40px_rgba(0,79,113,0.55)]", className)}>
      <div className="rounded-[41px] bg-[#071a24] p-[9px]">
        <div className="relative overflow-hidden rounded-[33px] bg-[#f2f6f8]">
          <img src={screen.url} alt="Alpha Wolf Goals app home screen showing total goal value and my goals" width={800} height={1677} loading="lazy" className="block h-auto w-full" />
          <span className="pointer-events-none absolute inset-0 bg-linear-to-br from-white/25 via-transparent to-transparent" />
        </div>
      </div>
    </div>
  );
}

const CARDS = [
  { icon: Target, k: "Goals on track", v: "5 of 6", pos: "left-[-8%] top-[22%]", delay: "0s" },
  { icon: TrendingUp, k: "Total goal value", v: "₣252,837", pos: "right-[-10%] top-[48%]", delay: "1.5s" },
  { icon: ShieldCheck, k: "Regulated funds only", v: "Licensed advisor", pos: "left-[-4%] bottom-[12%]", delay: "3s" },
];

/** Phone with soft rings and floating glass stats for the app section. */
export function AppShowcase() {
  return (
    <div className="relative mx-auto w-full max-w-[460px] py-6">
      <div className="absolute inset-0 flex items-center justify-center" aria-hidden>
        <span className="absolute size-[110%] rounded-full border border-[#d6a93a]/25" />
        <span className="absolute size-[80%] rounded-full border border-[#004f71]/15" />
        <span className="absolute size-[60%] rounded-full bg-[#d6a93a]/25 blur-3xl" />
      </div>
      <div className="relative mx-auto w-[66%] [perspective:1400px]">
        <div className="[transform:rotateY(-10deg)_rotateX(4deg)]" style={{ animation: "awm-float 10s ease-in-out infinite" }}>
          <AppPhone />
        </div>
      </div>
      {CARDS.map((c) => (
        <div key={c.k} className={cn("awm-glass-strong absolute hidden items-center gap-3 !rounded-2xl px-4 py-3 sm:flex", c.pos)} style={{ animation: `awm-float 8s ease-in-out ${c.delay} infinite` }}>
          <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#004f71] text-[#f0c660]"><c.icon className="size-4" /></span>
          <span className="leading-tight">
            <span className="block text-[11px] uppercase tracking-[0.14em] text-[#0b1721]/50">{c.k}</span>
            <span className="block font-serif text-[16px] text-[#004f71]">{c.v}</span>
          </span>
        </div>
      ))}
    </div>
  );
}
