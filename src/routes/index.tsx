import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BadgeCheck, Bot, Building2, CheckCircle2, Eye, FileCheck2, Lock, ShieldCheck, Smartphone, Target, Wallet } from "lucide-react";
import heroPhone from "@/assets/hero-phone.jpg";
import appScreens from "@/assets/app-screens.jpg";
import timAi from "@/assets/tim-ai.jpg";
import { StoreButtons } from "@/components/site/StoreButtons";
import { LiveMetrics } from "@/components/site/LiveMetrics";
import { FundExplorer } from "@/components/site/FundExplorer";
import { QrCode } from "@/components/site/QrCode";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Alpha Wolf Goals — Invest in Regulated Mutual Funds Across Africa" },
      { name: "description", content: "Reach your goals with regulated mutual funds from licensed asset management companies across Africa. A service of Alpha Wolf Technologies Inc., a licensed investment advisor." },
      { property: "og:title", content: "Alpha Wolf Goals — Regulated Mutual Funds Across Africa" },
      { property: "og:description", content: "Goal-based investing in regulated mutual funds, guided by a licensed investment advisor." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Eyebrow({ children }: { children: string }) {
  return <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald">{children}</p>;
}

const WHY = [
  { icon: ShieldCheck, title: "Licensed managers only", text: "Every fund is run by an asset management company licensed by its national capital markets regulator." },
  { icon: Lock, title: "Independent custody", text: "Fund assets are held by independent custodians, separate from the fund manager and from us." },
  { icon: Eye, title: "Transparent reporting", text: "Regulated funds publish net asset values, fees and periodic reports you can review at any time." },
  { icon: Wallet, title: "Professional diversification", text: "Start with small amounts and own a professionally managed, diversified portfolio." },
];

const STEPS = [
  { icon: Smartphone, title: "Download & sign up", text: "Get the app on iOS or Android and create your account in minutes." },
  { icon: FileCheck2, title: "Verify your identity", text: "Complete a secure digital KYC with your ID and a quick selfie." },
  { icon: Target, title: "Set a goal & invest", text: "Define your goal, get a fund recommendation and start investing." },
];

function Index() {
  return (
    <>
      {/* Hero */}
      <section className="bg-hero relative overflow-hidden">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 pb-16 pt-14 lg:grid-cols-2 lg:pt-20">
          <div>
            <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold text-primary">
              <BadgeCheck className="size-4 text-emerald" /> A service of Alpha Wolf Technologies Inc. · Licensed investment advisor
            </span>
            <h1 className="mt-6 text-4xl font-bold leading-[1.05] text-midnight md:text-6xl">
              Invest for your goals in <span className="text-primary">regulated</span> mutual funds across <span className="text-emerald">Africa</span>.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              Alpha Wolf Goals gives you access exclusively to regulated mutual funds from licensed asset management companies across Africa — matched to your goals by a licensed investment advisor.
            </p>
            <StoreButtons className="mt-8" />
            <Link to="/mutual-funds" className="mt-5 inline-flex items-center gap-2 rounded-xl border border-primary/30 px-5 py-3 font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground">
              Explore Mutual Funds <ArrowRight className="size-4" />
            </Link>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
              {["Regulated funds only", "Independent custodians", "Start from XAF 10,000"].map((t) => (
                <li key={t} className="flex items-center gap-1.5"><CheckCircle2 className="size-4 text-emerald" />{t}</li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <div className="absolute inset-8 rounded-full bg-sky/20 blur-3xl" aria-hidden />
            <img src={heroPhone} alt="Alpha Wolf Goals app showing portfolio value, goal progress and featured mutual funds" width={1024} height={1152} fetchPriority="high" className="relative mx-auto w-full max-w-md rounded-[2rem] shadow-elegant" />
            <div className="glass absolute -left-2 top-1/4 hidden rounded-2xl p-4 shadow-elegant sm:block">
              <p className="text-xs text-muted-foreground">Education goal</p>
              <p className="font-display text-xl font-bold text-midnight">46% reached</p>
            </div>
            <div className="glass absolute -right-2 bottom-1/4 hidden rounded-2xl p-4 shadow-elegant sm:block">
              <p className="flex items-center gap-1.5 text-xs text-muted-foreground"><ShieldCheck className="size-3.5 text-emerald" /> Regulated fund</p>
              <p className="font-display text-xl font-bold text-emerald">+12.4% / yr</p>
            </div>
          </div>
        </div>
        <div className="mx-auto max-w-7xl px-6 pb-16">
          <LiveMetrics />
          <p className="mt-3 text-xs text-muted-foreground">Figures are indicative and updated periodically.</p>
        </div>
      </section>

      {/* Why regulated */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="max-w-2xl">
          <Eyebrow>Why regulated mutual funds</Eyebrow>
          <h2 className="mt-3 text-3xl font-bold text-midnight md:text-5xl">Safety and structure, built into every fund.</h2>
          <p className="mt-4 text-lg text-muted-foreground">We don't offer speculative products. We exclusively offer mutual funds that operate under the oversight of capital markets regulators across Africa.</p>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {WHY.map((w) => (
            <div key={w.title} className="glass rounded-2xl p-6 transition-transform hover:-translate-y-1">
              <div className="flex size-11 items-center justify-center rounded-xl bg-secondary text-primary"><w.icon className="size-5" /></div>
              <h3 className="mt-5 text-lg font-semibold text-midnight">{w.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{w.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Fund explorer */}
      <section className="bg-secondary/60 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <Eyebrow>Goal-based fund categories</Eyebrow>
            <h2 className="mt-3 text-3xl font-bold text-midnight md:text-5xl">Pick a goal. We match the right fund.</h2>
            <p className="mt-4 text-lg text-muted-foreground">Select a category to see what it's built for, and plan how your money could grow.</p>
          </div>
          <div className="mt-12"><FundExplorer /></div>
        </div>
      </section>

      {/* TIM */}
      <section className="bg-deep text-midnight-foreground">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 lg:grid-cols-2">
          <img src={timAi} alt="TIM, the AI wealth advisor, analysing portfolios and goals" width={1024} height={1024} loading="lazy" className="w-full rounded-3xl" />
          <div>
            <Eyebrow>Meet TIM</Eyebrow>
            <h2 className="mt-3 text-3xl font-bold md:text-5xl">Your AI wealth advisor, available 24/7.</h2>
            <p className="mt-4 text-lg text-midnight-foreground/75">TIM learns your goals, timeline and comfort with risk, then explains your options in plain language — always within our licensed advisory framework.</p>
            <div className="mt-8 space-y-3">
              <div className="glass-dark ml-auto max-w-sm rounded-2xl rounded-br-sm p-4 text-sm">I want to save for my child's university in 8 years.</div>
              <div className="glass-dark flex max-w-md gap-3 rounded-2xl rounded-bl-sm p-4 text-sm">
                <Bot className="size-5 shrink-0 text-emerald" />
                <span>With an 8-year horizon, a Balanced Fund paired with an Equity Growth Fund could fit your goal. Shall I show you a monthly plan?</span>
              </div>
            </div>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2 text-sm">
              {["Personalised fund suggestions", "Goal progress check-ins", "Plain-language fund explainers", "Human advisors when you need them"].map((t) => (
                <li key={t} className="flex items-center gap-2"><CheckCircle2 className="size-4 text-emerald" />{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="text-center">
          <Eyebrow>Get started</Eyebrow>
          <h2 className="mt-3 text-3xl font-bold text-midnight md:text-5xl">Start investing in 3 simple steps</h2>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <div key={s.title} className="glass relative rounded-3xl p-8">
              <span className="font-display text-6xl font-bold text-primary/10">0{i + 1}</span>
              <div className="mt-2 flex size-12 items-center justify-center rounded-xl bg-primary text-primary-foreground"><s.icon className="size-5" /></div>
              <h3 className="mt-5 text-xl font-semibold text-midnight">{s.title}</h3>
              <p className="mt-2 text-muted-foreground">{s.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link to="/how-it-works" className="inline-flex items-center gap-2 font-semibold text-primary">See how it works <ArrowRight className="size-4" /></Link>
        </div>
      </section>

      {/* App showcase */}
      <section className="bg-midnight text-midnight-foreground">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="max-w-2xl">
            <Eyebrow>The app experience</Eyebrow>
            <h2 className="mt-3 text-3xl font-bold md:text-5xl">Everything you need, in your pocket.</h2>
            <p className="mt-4 text-lg text-midnight-foreground/75">Verify your identity, compare regulated funds, track every goal and chat with TIM — all in one secure app.</p>
          </div>
          <img src={appScreens} alt="App screens: identity verification, money market fund details and TIM advisor chat" width={1536} height={1024} loading="lazy" className="mt-12 w-full rounded-3xl" />
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {[{ i: Lock, t: "Bank-grade encryption" }, { i: Building2, t: "Independent custodians" }, { i: BadgeCheck, t: "Licensed advisory oversight" }].map(({ i: I, t }) => (
              <div key={t} className="glass-dark flex items-center gap-3 rounded-2xl p-5"><I className="size-5 text-emerald" /><span className="font-medium">{t}</span></div>
            ))}
          </div>
        </div>
      </section>

      {/* Download banner */}
      <section id="download" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-24">
        <div className="bg-deep relative overflow-hidden rounded-[2rem] p-10 text-midnight-foreground md:p-14">
          <div className="bg-hero absolute inset-0" aria-hidden />
          <div className="relative grid items-center gap-10 md:grid-cols-[1fr_auto]">
            <div>
              <h2 className="text-3xl font-bold md:text-5xl">Your goals deserve a plan. Start today.</h2>
              <p className="mt-4 max-w-xl text-lg text-midnight-foreground/80">Download Alpha Wolf Goals and invest in regulated mutual funds from licensed asset managers across Africa.</p>
              <StoreButtons dark className="mt-8" />
            </div>
            <div className="glass-dark rounded-3xl p-5 text-center">
              <div className="size-40 overflow-hidden rounded-2xl bg-card p-2"><QrCode /></div>
              <p className="mt-3 text-sm font-medium">Scan to download</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
