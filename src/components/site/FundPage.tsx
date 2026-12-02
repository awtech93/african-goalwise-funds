import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, ShieldCheck } from "lucide-react";
import { Localized } from "@/lib/i18n/LanguageProvider";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { CtaBand } from "./CtaBand";
import { FUND_PAGES, type FundPageContent } from "./fund-content";

export function FundPage({ fund }: { fund: FundPageContent }) {
  return <Localized><div className="awm-goal-page awm-fund-page">
    <section className="awm-goal-hero awm-fund-hero">
      <img src={fund.image} alt={fund.imageAlt} fetchPriority="high" className="awm-goal-hero-image" />
      <div className="awm-goal-hero-shade" />
      <div className="awm-goal-hero-content mx-auto w-full max-w-6xl px-5 md:px-10">
        <Link to="/" className="awm-goal-back inline-flex items-center gap-2 text-sm"><ArrowLeft className="size-4" />All mutual funds</Link>
        <div className="mt-12 max-w-xl">
          <p className="awm-goal-kicker">Category guide</p>
          <h1 className="awm-goal-title mt-4">{fund.title}</h1>
          <p className="awm-goal-tagline mt-5">{fund.tagline}</p>
          <p className="awm-goal-hero-copy mt-5 max-w-md">{fund.intro}</p>
        </div>
        <p className="awm-goal-trust mt-8 flex items-center gap-2 text-xs"><ShieldCheck className="size-4 shrink-0" />Regulated mutual funds · Licensed investment advisor</p>
        <p className="awm-goal-trust mt-3 text-xs">Illustrative image; not a fund holding.</p>
      </div>
    </section>

    <section className="mx-auto max-w-6xl px-5 py-12 md:px-10 md:py-16">
      <p className="awm-goal-kicker awm-reveal">At a glance</p>
      <dl className="mt-6 grid gap-7 md:grid-cols-3">
        {[["Main objective", fund.focus], ["Time horizon", fund.horizon], ["Access & pricing", fund.access]].map(([label, value]) => <div key={label} className="awm-reveal border-t border-border pt-5"><dt className="text-sm text-muted-foreground">{label}</dt><dd className="awm-goal-subheading mt-3">{value}</dd></div>)}
      </dl>
      <p className="mt-7 text-xs leading-relaxed text-muted-foreground">Category characteristics are general. Actual holdings, risk, fees and withdrawal terms vary by fund.</p>
    </section>

    <section className="awm-goal-plan py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-10">
        <p className="awm-goal-kicker awm-reveal">How it works</p>
        <h2 className="awm-goal-heading awm-reveal mt-4">One fund. Many investments.</h2>
        <div className="mt-10 grid gap-10 md:grid-cols-2">
          {[["What you own", fund.mechanism], ["Where returns come from", fund.returns]].map(([title, text], index) => <article key={title} className="awm-reveal border-t border-border pt-6"><span className="awm-goal-number">0{index + 1}</span><h3 className="awm-goal-subheading mt-4">{title}</h3><p className="mt-4 text-base leading-relaxed text-muted-foreground">{text}</p></article>)}
        </div>
      </div>
    </section>

    <section className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:px-10 md:py-24 lg:grid-cols-[1fr_1.2fr]">
      <div><p className="awm-goal-kicker awm-reveal">Understand the risks</p><h2 className="awm-goal-heading awm-reveal mt-4">Know the trade-offs.</h2><p className="awm-goal-note awm-reveal mt-6">{fund.riskSummary}</p></div>
      <div><ul className="space-y-6">{fund.risks.map((risk, index) => <li key={risk} className="awm-reveal flex gap-4 border-b border-border pb-6"><span className="awm-goal-number shrink-0">0{index + 1}</span><p className="text-base leading-relaxed text-muted-foreground">{risk}</p></li>)}</ul><p className="mt-6 text-xs leading-relaxed text-muted-foreground">Lower volatility does not mean guaranteed capital. Regulation does not remove investment risk.</p></div>
    </section>

    <section className="awm-goal-plan py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-10">
        <p className="awm-goal-kicker awm-reveal">Possible roles in a portfolio</p>
        <h2 className="awm-goal-heading awm-reveal mt-4">Match the fund to the goal.</h2>
        <p className="awm-reveal mt-6 max-w-3xl text-sm leading-relaxed text-muted-foreground">These examples are educational, not a recommendation or a fixed allocation. Your timeline, risk tolerance, financial situation and the actual fund terms determine suitability.</p>
        <div className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2">{fund.goals.map((goal) => <article key={goal.title} className="awm-reveal border-t border-border pt-6"><Link to={goal.to} className="awm-fund-goal-link inline-flex items-center gap-3"><h3 className="awm-goal-subheading">{goal.title}</h3><ArrowUpRight className="size-5 shrink-0 text-primary" /></Link><p className="mt-4 text-base leading-relaxed text-muted-foreground">{goal.text}</p></article>)}</div>
      </div>
    </section>

    <section className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:px-10 md:py-24 lg:grid-cols-2">
      <div><p className="awm-goal-kicker awm-reveal">Before you invest</p><h2 className="awm-goal-heading awm-reveal mt-4">Read beyond the category name.</h2><ul className="mt-8 space-y-5">{["Review the fund mandate, holdings and risk disclosures.", "Check management fees, transaction costs and any withdrawal charges.", "Confirm dealing frequency, settlement times and redemption restrictions.", "Consider the fund currency, tax treatment and your goal deadline."].map((item) => <li key={item} className="awm-reveal flex gap-3 text-sm leading-relaxed text-muted-foreground"><Check className="mt-1 size-4 shrink-0 text-primary" />{item}</li>)}</ul></div>
      <Accordion type="single" collapsible className="awm-reveal">{[
        ["Are all funds in this category the same?", "No. Holdings, fees, currencies, risk and withdrawal terms differ. Read the specific fund documents before investing."],
        ["How is a fund matched to my goal?", "Create your goal in the app. It is matched to a portfolio of regulated mutual funds based on your timeline and risk profile. A goal may use more than one fund category. Save regularly into your goal and review it as your needs change."],
        ["Does regulation guarantee my return?", "No. Regulation provides oversight, not a guarantee of capital or returns. Investment values can rise or fall, and past performance does not predict future results."],
      ].map(([q, a], index) => <AccordionItem key={q} value={`fund-faq-${index}`}><AccordionTrigger className="py-5 text-left text-base">{q}</AccordionTrigger><AccordionContent className="text-sm leading-relaxed text-muted-foreground">{a}</AccordionContent></AccordionItem>)}</Accordion>
    </section>

    <section className="mx-auto max-w-6xl px-5 pb-16 md:px-10 md:pb-24">
      <div className="flex flex-wrap items-end justify-between gap-5"><h2 className="awm-goal-heading awm-reveal">Explore the other categories.</h2><Link to="/" className="inline-flex items-center gap-2 text-sm text-primary">Back to home<ArrowRight className="size-4" /></Link></div>
      <div className="mt-10 grid gap-5 md:grid-cols-3">{FUND_PAGES.filter((other) => other.id !== fund.id).map((other) => <Link key={other.id} to={other.to} className="awm-goal-related awm-zoom awm-reveal group"><img src={other.image} alt={other.imageAlt} loading="lazy" className="aspect-[4/3] w-full object-cover" /><div className="p-5"><h3 className="awm-goal-subheading">{other.title}</h3><p className="mt-4 flex items-center justify-between gap-3 text-sm text-primary">Explore this fund<ArrowUpRight className="size-5 shrink-0" /></p></div></Link>)}</div>
    </section>
    <CtaBand />
  </div></Localized>;
}