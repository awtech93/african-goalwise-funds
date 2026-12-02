import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, CircleCheck, Clock, Lock, Percent, ShieldCheck, Sprout, TrendingUp, Wallet } from "lucide-react";
import hero from "@/assets/loan-hero.jpg.asset.json";
import need from "@/assets/loan-need.jpg.asset.json";
import { Localized } from "@/lib/i18n/LanguageProvider";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { CtaBand } from "@/components/site/CtaBand";

const title = "Goal-Backed Loans — Alpha Wolf Goals";
const description = "Borrow against your goal investments as collateral, without liquidating your goals. Affordable rates, funds available immediately.";

export const Route = createFileRoute("/loans")({
  head: () => ({ meta: [
    { title }, { name: "description", content: description },
    { property: "og:title", content: title }, { property: "og:description", content: description },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: LoansPage,
});

function LoansPage() {
  return <Localized><div className="awm-goal-page awm-insurance-page">
    <section className="awm-goal-hero awm-insurance-hero awm-loan-hero">
      <img src={hero.url} alt="A woman reviewing her goals on her smartphone at home" fetchPriority="high" className="awm-goal-hero-image" />
      <div className="awm-goal-hero-shade" />
      <div className="awm-goal-hero-content mx-auto max-w-6xl px-5 md:px-10">
        <p className="awm-goal-kicker mt-5 flex items-center gap-2"><Lock className="size-4" />Goal-backed loans</p>
        <h1 className="awm-goal-title mt-6 max-w-xl">Loans</h1>
        <p className="awm-goal-tagline mt-5 max-w-lg">Access cash. Keep your goals growing.</p>
        <p className="awm-goal-hero-copy mt-5 max-w-md">Borrow against your goal investments as collateral — without selling them. Affordable rates, with funds available immediately.</p>
        <Button asChild className="awm-btn awm-btn-primary mt-7 h-auto"><Link to="/contact">Ask about a loan<ArrowRight /></Link></Button>
        <p className="awm-goal-trust mt-7 flex items-center gap-2 text-xs"><ShieldCheck className="size-4 shrink-0" />Your investments stay invested while you borrow.</p>
      </div>
    </section>

    <section className="mx-auto max-w-6xl px-5 py-12 md:px-10 md:py-16">
      <h2 className="awm-goal-heading awm-reveal">Liquidity without liquidating.</h2>
      <div className="mt-8 grid gap-8 md:grid-cols-3">
        {[{ icon: Percent, title: "Affordable rates", text: "Your goals secure the loan, keeping borrowing costs low." },
          { icon: Clock, title: "Immediately available", text: "Funds reach you quickly, when you need them." },
          { icon: Sprout, title: "Goals keep growing", text: "Your investments stay in place and keep compounding." }].map((item) => <div key={item.title} className="awm-reveal flex items-center gap-4 border-t border-border pt-6"><span className="awm-insurance-icon shrink-0"><item.icon className="size-6" /></span><div><h3 className="awm-goal-subheading">{item.title}</h3><p className="mt-2 text-sm text-muted-foreground">{item.text}</p></div></div>)}
      </div>
    </section>

    <section className="awm-goal-plan py-16 md:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 md:grid-cols-[1fr_1.4fr] md:px-10 lg:gap-16">
        <img src={need.url} alt="A man paying a mechanic for an urgent car repair" loading="lazy" className="awm-insurance-photo awm-reveal" />
        <div className="awm-reveal"><span className="awm-insurance-icon"><Wallet className="size-6" /></span><p className="awm-goal-kicker mt-5">When life needs cash</p><h2 className="awm-goal-heading mt-4">Don’t break your long-term plan.</h2>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">An urgent repair, a medical bill or a business opportunity can arrive at the wrong time. Selling investments to cover it can mean losing future growth — and starting your goal over.</p>
          <p className="awm-goal-note mt-6">A goal-backed loan lets you cover the need now and repay over time, while your retirement, children or project goals stay invested.</p>
          <LoanChecklist items={["Avoid selling investments at a bad moment.", "Keep compounding on your long-term goals.", "Repay on a clear schedule and release your collateral."]} />
        </div>
      </div>
    </section>

    <section className="mx-auto max-w-6xl px-5 py-16 md:px-10 md:py-24"><p className="awm-goal-kicker awm-reveal">How it works</p><h2 className="awm-goal-heading awm-reveal mt-4">Three simple steps.</h2>
      <div className="mt-10 grid gap-8 md:grid-cols-3">{[
        { icon: Lock, title: "Pledge your goal", text: "Choose the goal investments you want to use as collateral. They stay invested." },
        { icon: Wallet, title: "Receive your funds", text: "Once approved, the loan amount is made available to you immediately." },
        { icon: TrendingUp, title: "Repay and keep growing", text: "Repay over time. Your collateral is released and your goal continues on track." },
      ].map((step, index) => <article key={step.title} className="awm-insurance-step awm-reveal"><div className="flex items-center justify-between"><step.icon className="size-7 text-primary" /><span className="awm-goal-number">0{index + 1}</span></div><h3 className="awm-goal-subheading mt-5">{step.title}</h3><p className="mt-4 text-sm leading-relaxed text-muted-foreground">{step.text}</p></article>)}</div>
    </section>

    <section className="awm-goal-plan py-16 md:py-24"><div className="mx-auto max-w-6xl px-5 md:px-10">
      <p className="awm-goal-kicker awm-reveal">Your wealth plan</p><h2 className="awm-goal-heading awm-reveal mt-4">Grow it. Protect it. Access it.</h2>
      <p className="awm-reveal mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground">Wealth is built by staying invested over time. Goal-backed loans give your plan flexibility, so short-term needs don’t interrupt long-term growth.</p>
      <div className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2">{[
        { to: "/goals/retirement", title: "Retirement Goal", text: "Long horizons benefit most from uninterrupted compounding. Borrow instead of withdrawing." },
        { to: "/goals/children", title: "Children Goals", text: "Keep education savings on schedule while you handle an urgent family expense." },
        { to: "/goals/project", title: "Project Goals", text: "Bridge a short cash gap without resetting the progress you’ve made." },
        { to: "/goals/emergency", title: "Emergency Goal", text: "Your emergency reserve comes first. A loan can add flexibility for larger needs." },
      ].map((goal) => <article key={goal.to} className="awm-reveal border-t border-border pt-6"><Link to={goal.to} className="awm-fund-goal-link inline-flex items-center gap-3"><CircleCheck className="size-5 shrink-0 text-primary" /><h3 className="awm-goal-subheading">{goal.title}</h3><ArrowRight className="size-4 text-primary" /></Link><p className="mt-4 text-base leading-relaxed text-muted-foreground">{goal.text}</p></article>)}</div>
    </div></section>

    <section className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:px-10 md:py-24 lg:grid-cols-2">
      <div className="awm-reveal"><p className="awm-goal-kicker">Borrow responsibly</p><h2 className="awm-goal-heading mt-4">Clear terms. No surprises.</h2><p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">Borrow only what you need and can repay. Review the rate, amount, repayment schedule and collateral terms before you accept.</p><Button asChild className="awm-btn awm-btn-primary mt-7 h-auto"><Link to="/contact">Talk to us<ArrowRight /></Link></Button></div>
      <Accordion type="single" collapsible className="awm-reveal">{[
        ["Do I have to sell my investments?", "No. Your goal investments are pledged as collateral and remain invested while the loan is outstanding."],
        ["How much can I borrow?", "The amount depends on the value of the goal investments you pledge. Contact us to confirm your available amount and terms."],
        ["What happens if I don’t repay?", "Pledged investments secure the loan. If repayments are missed, part or all of the collateral may be used to settle the balance. Your investment value can also go up or down."],
        ["How quickly do I get the funds?", "Once your loan is approved, the funds are made available to you immediately."],
      ].map(([q, a], index) => <AccordionItem key={q} value={`loan-${index}`}><AccordionTrigger className="py-5 text-left text-base">{q}</AccordionTrigger><AccordionContent className="text-sm leading-relaxed text-muted-foreground">{a}</AccordionContent></AccordionItem>)}</Accordion>
    </section>
    <p className="mx-auto max-w-6xl px-5 py-8 text-xs leading-relaxed text-muted-foreground md:px-10">General information. Loans are subject to approval and to the applicable rate, collateral and repayment terms. Illustrative photographs.</p>
    <CtaBand />
  </div></Localized>;
}

function LoanChecklist({ items }: { items: readonly string[] }) {
  return <Localized><ul className="mt-6 space-y-3">{items.map((item) => <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted-foreground"><Check className="mt-1 size-4 shrink-0 text-primary" />{item}</li>)}</ul></Localized>;
}
