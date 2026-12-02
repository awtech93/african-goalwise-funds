import { Localized } from "@/lib/i18n/LanguageProvider";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Bot, Building2, FileCheck2, Landmark, Lock, ScrollText, ShieldCheck, Smartphone, Target, TrendingUp } from "lucide-react";
import heroInvestor from "@/assets/hero-investor.jpg";
import { AppShowcase } from "@/components/site/AppShowcase";
import goalFamily from "@/assets/goal-family.jpg";
import goalRetirement from "@/assets/goal-retirement.jpg";
import goalProject from "@/assets/goal-project.jpg";
import goalEmergency from "@/assets/goal-emergency.jpg";
import { StoreButtons } from "@/components/site/StoreButtons";
import { Orbs } from "@/components/site/Orbs";
import { Marquee } from "@/components/site/Marquee";
import { Counter } from "@/components/site/Counter";
import { CtaBand } from "@/components/site/CtaBand";
import { TextRotator } from "@/components/site/TextRotator";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Alpha Wolf Goals — Regulated Mutual Funds Across Africa" },
      { name: "description", content: "Invest in regulated mutual funds from licensed asset managers across Africa. A service of Alpha Wolf Technologies Inc., a licensed investment advisor." },
      { property: "og:title", content: "Alpha Wolf Goals" },
      { property: "og:description", content: "Regulated mutual funds, matched to your goals." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const d = (ms: number) => ({ transitionDelay: `${ms}ms` });

const GOALS = [
  { img: goalProject, title: "Project Goals", horizon: "1–3 years", to: "/goals/project" },
  { img: goalFamily, title: "Children Goals", horizon: "5–10 years", to: "/goals/children" },
  { img: goalRetirement, title: "Retirement Goal", horizon: "10+ years", to: "/goals/retirement" },
  { img: goalEmergency, title: "Emergency Goal", horizon: "Instant access", to: "/goals/emergency" },
] as const;

const FUNDS = [
  { icon: Landmark, name: "Money Market Funds", note: "Capital preservation and easy access.", risk: 1, to: "/funds/money-market" },
  { icon: TrendingUp, name: "Equity Mutual Funds", note: "Long-term growth in African markets.", risk: 3, to: "/funds/equity" },
  { icon: ScrollText, name: "Bond Mutual Funds", note: "Steady income from government and corporate bonds.", risk: 2, to: "/funds/bond" },
  { icon: Building2, name: "Real Estate Mutual Funds", note: "Property income without owning property.", risk: 2, to: "/funds/real-estate" },
] as const;

const HERO_STATEMENTS = [
  {
    title: "Invest with clarity, not guesswork.",
    text: "Investing without a goal is just guessing. When every investment has a specific target and timeline, you eliminate emotional mistakes and invest with absolute clarity. Download the app below and set your first goal today.",
  },
  {
    title: "Give your money a destination.",
    text: "Money needs a destination to grow safely. Matching each goal to the right timeline ensures short-term needs stay protected while long-term wealth compounds. Get the app on the App Store or Google Play to start.",
  },
  {
    title: "Turn savings into milestones.",
    text: "Vague savings get spent; goals get achieved. Goal-based investing turns abstract figures into concrete milestones, keeping your wealth building disciplined and consistent. Download Alpha Wolf Goals below and begin now.",
  },
];

const STEPS = [
  { icon: Smartphone, t: "Download", d: "Get the app on iOS or Android." },
  { icon: FileCheck2, t: "Verify", d: "Secure digital KYC in minutes." },
  { icon: Target, t: "Create Goals", d: "Set your goal. We match it to a portfolio of regulated mutual funds." },
  { icon: TrendingUp, t: "Invest", d: "Save regularly into your goals and grow your wealth." },
];

function Index() {
  return <Localized>{(
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <Orbs />
        <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 pt-12 md:px-10 md:pt-20 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <div className="awm-reveal inline-flex items-center gap-2.5 rounded-full awm-glass !rounded-full px-4 py-2 text-[12.5px] text-[#0b1721]/75">
              <span className="awm-live size-2 rounded-full bg-[hsl(var(--awm-mint))]" />
              Powered by Alpha Wolf Technologies Inc.
            </div>
            <h1 className="awm-h1 awm-reveal mt-7" style={d(80)}>
              Grow your <span className="awm-italic awm-underline">wealth</span> with SMART goals.
            </h1>
            <div className="awm-reveal mt-7 max-w-lg" style={d(160)}>
              <TextRotator statements={HERO_STATEMENTS} interval={20000} />
            </div>
            <div className="awm-reveal mt-9 flex flex-wrap items-center gap-3" style={d(240)}>
              <StoreButtons />
            </div>
            <div className="awm-reveal mt-10 flex items-center gap-6 text-[13px] text-[#0b1721]/60" style={d(320)}>
              <span className="flex items-center gap-2"><ShieldCheck className="size-4 text-[#004f71]" />Regulated funds only</span>
              <span className="flex items-center gap-2"><Lock className="size-4 text-[#004f71]" />Independent custody</span>
            </div>
          </div>

          <div className="awm-reveal relative" style={d(200)}>
            <div className="awm-zoom overflow-hidden rounded-[32px] shadow-[var(--awm-shadow-lg)]">
              <img src={heroInvestor} alt="Investor checking her goals on the Alpha Wolf Goals app" width={1024} height={1280} fetchPriority="high" className="aspect-[4/5] w-full object-cover" />
            </div>
            <div className="awm-glass-strong absolute -left-6 bottom-16 w-48 p-4 md:-left-12" style={{ animation: "awm-float 10s ease-in-out infinite" }}>
              <p className="text-[12px] text-[#0b1721]/60">Education goal</p>
              <p className="mt-1 font-[family-name:var(--awm-font-display)] text-[1.7rem] leading-none">$500</p>
              <svg viewBox="0 0 200 50" className="mt-3 h-10 w-full" aria-hidden>
                <path className="awm-draw" d="M0 42 C30 38 40 30 60 32 S100 18 120 20 160 8 200 4" fill="none" stroke="#d6a93a" strokeWidth="2.5" />
              </svg>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[hsl(var(--awm-cream-deep))]"><div className="h-full w-[45%] rounded-full bg-[#004f71]" /></div>
              <p className="mt-2 text-[11.5px] text-[#0b1721]/55">45% of target reached</p>
            </div>
            <div className="awm-glass-strong absolute -right-4 top-10 flex items-center gap-3 p-4 md:-right-8" style={{ animation: "awm-float 12s ease-in-out infinite", animationDelay: "-4s" }}>
              <span className="flex size-10 items-center justify-center rounded-full bg-[#004f71] text-[#f7f3ec]"><ShieldCheck className="size-5" /></span>
              <div><p className="text-[13px] font-semibold">Regulated fund</p><p className="text-[11.5px] text-[#0b1721]/55">Licensed manager</p></div>
            </div>
          </div>
        </div>
      </section>

      <Marquee />

      {/* FACTS */}
      <section className="mx-auto max-w-6xl px-5 py-24 md:px-10">
        <div className="grid gap-px overflow-hidden rounded-[28px] border border-[hsl(var(--awm-border))] bg-[hsl(var(--awm-border))] sm:grid-cols-2 lg:grid-cols-4">
          {[
            { v: <Counter to={100} suffix="%" />, l: "Regulated mutual funds" },
            { v: <Counter to={4} />, l: "Pillar due diligence" },
            { v: "24/7", l: "TIM, your AI advisor" },
            { v: <Counter to={10} prefix="$" />, l: "To start investing" },
          ].map((s, i) => (
            <div key={s.l} className="awm-reveal bg-[hsl(var(--awm-cream))] p-8" style={d(i * 90)}>
              <p className="font-[family-name:var(--awm-font-display)] text-[2.6rem] leading-none text-[#004f71]">{s.v}</p>
              <p className="mt-3 text-[13.5px] text-[#0b1721]/60">{s.l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* GOALS GALLERY */}
      <section className="mx-auto max-w-6xl px-5 pb-24 md:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="awm-eyebrow awm-reveal mb-4 !text-[12px]">BUILD WEALTH WITH SMART GOALS</div>
            <h2 className="awm-h2 awm-reveal max-w-xl" style={d(80)}>Start with <span className="awm-italic">what matters</span>.</h2>
          </div>
          <p className="awm-lede awm-reveal max-w-sm" style={d(160)}>Each goal gets its own horizon and its own investment plan.</p>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-4">
          {GOALS.map((g, i) => (
            <Link key={g.title} to={g.to} aria-label={`Explore ${g.title}`} className="awm-goal-card awm-reveal awm-zoom group relative block overflow-hidden rounded-[28px]" style={d(i * 120)}>
              <img src={g.img} alt={g.title} width={1024} height={1280} loading="lazy" className="aspect-[4/5] w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#003040]/90 via-[#003040]/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7 text-[#f7f3ec]">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#d6a93a]">{g.horizon}</p>
                <h3 className="mt-2 font-[family-name:var(--awm-font-display)] text-[2rem] leading-none !text-[#f7f3ec]">{g.title}</h3>
                <p className="mt-4 flex items-center justify-between gap-2 text-[13px] font-medium text-primary-foreground">Explore this goal<ArrowUpRight className="size-5 shrink-0 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" /></p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* FUNDS BENTO */}
      <section id="funds" className="scroll-mt-24 bg-white/40 py-24">
        <div className="mx-auto max-w-6xl px-5 md:px-10">
          <div className="awm-eyebrow awm-reveal mb-4 !text-[12px]">Regulated mutual funds</div>
          <h2 className="awm-h2 awm-reveal max-w-2xl" style={d(80)}>Four categories. <span className="awm-italic">One</span> standard.</h2>
          <p className="awm-lede awm-reveal mt-6 max-w-2xl" style={d(140)}>Mutual funds give you easy, diversified access to the best publicly listed companies in Africa — one investment, many holdings. Access regulated mutual funds from licensed asset managers across Africa — chosen for you by a licensed investment advisor.</p>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            <div className="awm-glass-dark awm-reveal relative overflow-hidden p-9 md:col-span-2 lg:col-span-1 lg:row-span-2">
              <span className="awm-orb" style={{ bottom: -120, right: -100, width: 320, height: 320, background: "radial-gradient(circle, hsl(var(--awm-gold)/0.5), transparent 70%)" }} />
              <ShieldCheck className="size-9 text-[#d6a93a]" />
              <h3 className="mt-8 font-[family-name:var(--awm-font-display)] text-[2.2rem] leading-[1.05] !text-[#f7f3ec]">Only licensed asset managers.</h3>
              <p className="mt-4 text-[15px] text-[#f7f3ec]/70">Every fund passes our 4-pillar due diligence before it reaches the app.</p>
              <Link to="/about" className="mt-10 inline-flex items-center gap-2 text-[14px] font-medium text-[#f0c660]">How we select <ArrowRight className="size-4" /></Link>
            </div>
            {FUNDS.map((f, i) => (
              <Link key={f.name} to={f.to} aria-label={`Explore ${f.name}`} className="awm-glass awm-bento awm-reveal awm-fund-card group flex flex-col p-8" style={d(i * 90)}>
                <div className="flex items-center justify-between">
                  <span className="flex size-12 items-center justify-center rounded-2xl bg-secondary text-primary"><f.icon className="size-5" /></span>
                  <div className="flex gap-1" aria-label={`Risk level ${f.risk} of 3`}>
                    {[1, 2, 3].map((n) => <span key={n} className={`h-1.5 w-5 rounded-full ${n <= f.risk ? "bg-accent" : "bg-border"}`} />)}
                  </div>
                </div>
                <h3 className="awm-h3 mt-8">{f.name}</h3>
                <p className="mt-2 text-[14.5px] text-muted-foreground">{f.note}</p>
                <p className="mt-auto flex items-center justify-between gap-3 pt-7 text-sm font-medium text-primary">Explore this fund<ArrowUpRight className="size-5 shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" /></p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* APP + TIM */}
      <section className="relative overflow-hidden py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-16 px-5 md:px-10 lg:grid-cols-2">
           <div className="awm-reveal">
            <AppShowcase />
          </div>
          <div>
            <div className="awm-eyebrow awm-reveal mb-4 !text-[12px]">The app</div>
            <h2 className="awm-h2 awm-reveal" style={d(80)}>Meet <span className="awm-italic">TIM</span>, your AI wealth advisor.</h2>
            <p className="awm-lede awm-reveal mt-6" style={d(160)}>Ask anything, anytime. TIM explains your options within our licensed advisory framework.</p>
            <div className="mt-8 space-y-3">
              <div className="awm-reveal ml-auto w-fit max-w-xs rounded-[20px] rounded-br-md bg-[#004f71] px-5 py-3.5 text-[14px] text-[#f7f3ec]" style={d(240)}>I want to save for university in 8 years.</div>
              <div className="awm-reveal awm-glass-strong flex max-w-sm gap-3 !rounded-[20px] !rounded-bl-md px-5 py-4 text-[14px]" style={d(400)}>
                <Bot className="size-5 shrink-0 text-[#d6a93a]" />
                A Bond Fund paired with Equity Mutual Funds fits your horizon. See your monthly plan?
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STEPS */}
      <section className="mx-auto max-w-6xl px-5 pb-8 md:px-10">
        <h2 className="awm-h2 awm-reveal text-center">Four steps to <span className="awm-italic">start</span>.</h2>
        <div className="relative mt-14 grid gap-5 md:grid-cols-4">
          <div className="absolute left-[12%] right-[12%] top-[52px] hidden h-px bg-gradient-to-r from-transparent via-[#d6a93a] to-transparent md:block" />
          {STEPS.map((s, i) => (
            <div key={s.t} className="awm-reveal relative text-center" style={d(i * 140)}>
              <span className="relative mx-auto flex size-[104px] items-center justify-center rounded-full awm-glass-strong !rounded-full">
                <s.icon className="size-7 text-[#004f71]" />
                <span className="absolute -right-1 -top-1 flex size-8 items-center justify-center rounded-full bg-[#d6a93a] font-mono text-[12px] text-[#2b1d04]">0{i + 1}</span>
              </span>
              <h3 className="awm-h3 mt-6">{s.t}</h3>
              <p className="mt-2 text-[14.5px] text-[#0b1721]/60">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  )}</Localized>;
}
