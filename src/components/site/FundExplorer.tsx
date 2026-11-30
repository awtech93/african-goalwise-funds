import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Landmark, Scale, Sprout, TrendingUp } from "lucide-react";
import { FUND_CATEGORIES } from "./funds";
import { cn } from "@/lib/utils";

const ICONS = { "money-market": Landmark, balanced: Scale, equity: TrendingUp, specialized: Sprout } as const;
const RATES: Record<string, number> = { "money-market": 0.075, balanced: 0.11, equity: 0.15, specialized: 0.1 };

export function FundExplorer() {
  const [active, setActive] = useState("balanced");
  const [monthly, setMonthly] = useState(50000);
  const [years, setYears] = useState(5);
  const fund = FUND_CATEGORIES.find((f) => f.id === active) ?? FUND_CATEGORIES[0]!;
  const r = (RATES[fund.id] ?? 0.1) / 12;
  const months = years * 12;
  const projected = Math.round(monthly * ((Math.pow(1 + r, months) - 1) / r));
  const contributed = monthly * months;
  const fmt = (v: number) => "XAF " + v.toLocaleString("en-US");

  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
      <div className="grid gap-4 sm:grid-cols-2">
        {FUND_CATEGORIES.map((f) => {
          const Icon = ICONS[f.id as keyof typeof ICONS];
          const on = f.id === active;
          return (
            <button key={f.id} onClick={() => setActive(f.id)} aria-pressed={on}
              className={cn("group rounded-2xl border p-6 text-left transition-all",
                on ? "border-primary bg-primary text-primary-foreground shadow-elegant" : "glass hover:-translate-y-1 hover:border-primary/40")}>
              <div className={cn("flex size-11 items-center justify-center rounded-xl", on ? "bg-primary-foreground/15" : "bg-secondary text-primary")}>
                <Icon className="size-5" />
              </div>
              <h3 className="mt-5 text-lg font-semibold">{f.name}</h3>
              <p className={cn("mt-1 text-sm", on ? "text-primary-foreground/75" : "text-muted-foreground")}>{f.tagline}</p>
              <div className="mt-4 flex items-center gap-1.5">
                {[1, 2, 3].map((i) => (
                  <span key={i} className={cn("h-1.5 w-6 rounded-full", i <= f.riskLevel ? (on ? "bg-emerald" : "bg-primary") : on ? "bg-primary-foreground/20" : "bg-border")} />
                ))}
                <span className="ml-2 text-xs font-medium">Risk: {f.risk}</span>
              </div>
            </button>
          );
        })}
      </div>
      <div className="glass rounded-3xl p-7 shadow-elegant">
        <p className="text-xs font-semibold uppercase tracking-widest text-emerald">Goal planner</p>
        <h3 className="mt-2 text-2xl font-bold text-midnight">{fund.name}</h3>
        <p className="mt-2 text-sm text-muted-foreground">{fund.description}</p>
        <dl className="mt-5 grid grid-cols-3 gap-3 text-sm">
          <div className="rounded-xl bg-secondary p-3"><dt className="text-xs text-muted-foreground">Best for</dt><dd className="mt-1 font-semibold">{fund.goal}</dd></div>
          <div className="rounded-xl bg-secondary p-3"><dt className="text-xs text-muted-foreground">Horizon</dt><dd className="mt-1 font-semibold">{fund.horizon}</dd></div>
          <div className="rounded-xl bg-secondary p-3"><dt className="text-xs text-muted-foreground">Indicative return</dt><dd className="mt-1 font-semibold">{fund.indicativeReturn}</dd></div>
        </dl>
        <div className="mt-6 space-y-5">
          <label className="block">
            <span className="flex justify-between text-sm font-medium"><span>Monthly contribution</span><span className="text-primary">{fmt(monthly)}</span></span>
            <input type="range" min={10000} max={500000} step={10000} value={monthly} onChange={(e) => setMonthly(Number(e.target.value))} className="mt-2 w-full accent-primary" />
          </label>
          <label className="block">
            <span className="flex justify-between text-sm font-medium"><span>Investment period</span><span className="text-primary">{years} years</span></span>
            <input type="range" min={1} max={20} value={years} onChange={(e) => setYears(Number(e.target.value))} className="mt-2 w-full accent-primary" />
          </label>
        </div>
        <div className="mt-6 rounded-2xl bg-deep p-5 text-midnight-foreground">
          <p className="text-xs text-midnight-foreground/70">Illustrative projected value</p>
          <p className="font-display text-3xl font-bold">{fmt(projected)}</p>
          <p className="mt-1 text-xs text-midnight-foreground/70">You contribute {fmt(contributed)} · Illustration only, not a guarantee of returns.</p>
        </div>
        <Link to="/mutual-funds" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 transition-all">Explore this category <ArrowRight className="size-4" /></Link>
      </div>
    </div>
  );
}
