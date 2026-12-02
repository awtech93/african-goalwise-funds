import { Localized } from "@/lib/i18n/LanguageProvider";
const ITEMS = ["Regulated mutual funds", "Licensed asset managers", "Independent custodians", "Licensed investment advisor", "Goal-based investing", "Across Africa"];

export function Marquee() {
  const row = [...ITEMS, ...ITEMS];
  return <Localized>{(
    <div className="relative overflow-hidden border-y border-[hsl(var(--awm-border))] bg-white/40 py-6 [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
      <div className="awm-marquee hover:[animation-play-state:paused]" aria-hidden>
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-16 whitespace-nowrap font-[family-name:var(--awm-font-display)] text-[1.6rem] italic text-[#004f71]/80">
            {t}<span className="size-2 rounded-full bg-[#d6a93a]" />
          </span>
        ))}
      </div>
      <p className="sr-only">{ITEMS.join(", ")}</p>
    </div>
  )}</Localized>;
}
