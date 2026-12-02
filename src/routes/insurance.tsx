import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, HeartPulse, ShieldCheck, Users, Wallet, Target, CircleCheck } from "lucide-react";
import family from "@/assets/insurance-family.jpg.asset.json";
import health from "@/assets/insurance-health.jpg.asset.json";
import { Localized } from "@/lib/i18n/LanguageProvider";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { CtaBand } from "@/components/site/CtaBand";

const title = "Health & Term Life Insurance — Alpha Wolf Goals";
const description = "Explore health and term life insurance with Alpha Wolf Goals, and learn how protection complements savings and investing in your wealth plan.";

export const Route = createFileRoute("/insurance")({
  head: () => ({ meta: [
    { title }, { name: "description", content: description },
    { property: "og:title", content: title }, { property: "og:description", content: description },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: InsurancePage,
});

function InsurancePage() {
  return <Localized><div className="awm-goal-page awm-insurance-page">
    <section className="awm-goal-hero awm-insurance-hero">
      <img src={family.url} alt="An African family enjoying a walk together in a green park" fetchPriority="high" className="awm-goal-hero-image object-right max-md:object-right" />
      <div className="awm-goal-hero-shade" />
      <div className="awm-goal-hero-content mx-auto max-w-6xl px-5 md:px-10">
        <p className="awm-goal-kicker mt-5 flex items-center gap-2"><ShieldCheck className="size-4" />Health & term life insurance</p>
        <h1 className="awm-goal-title mt-6 max-w-xl">Insurance</h1>
        <p className="awm-goal-tagline mt-5 max-w-lg">Protect the life you’re building.</p>
        <p className="awm-goal-hero-copy mt-5 max-w-md">Building wealth means growing your money — and protecting the people and plans that depend on it. Our health and term life insurance categories bring protection into your wealth plan.</p>
        <Button asChild className="awm-btn awm-btn-primary mt-7 h-auto"><Link to="/contact">Talk about protection<ArrowRight /></Link></Button>
        <p className="awm-goal-trust mt-7 flex items-center gap-2 text-xs"><ShieldCheck className="size-4 shrink-0" />Protection complements investing. It does not replace it.</p>
      </div>
    </section>

    <section className="mx-auto max-w-6xl px-5 py-12 md:px-10 md:py-16">
      <h2 className="awm-goal-heading awm-reveal">Two kinds of cover. One stronger plan.</h2>
      <div className="mt-8 grid gap-8 md:grid-cols-2">
        {[{ icon: HeartPulse, title: "Health insurance", text: "Help with eligible medical costs." }, { icon: Users, title: "Term life insurance", text: "Financial support for your beneficiaries." }].map((item) => <div key={item.title} className="awm-reveal flex items-center gap-4 border-t border-border pt-6"><span className="awm-insurance-icon shrink-0"><item.icon className="size-6" /></span><div><h3 className="awm-goal-subheading">{item.title}</h3><p className="mt-2 text-sm text-muted-foreground">{item.text}</p></div></div>)}
      </div>
    </section>

    <section className="awm-goal-plan py-16 md:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 md:grid-cols-[1fr_1.4fr] md:px-10 lg:gap-16">
        <img src={health.url} alt="A doctor listening to a patient in a modern African clinic" loading="lazy" className="awm-insurance-photo awm-reveal" />
        <div className="awm-reveal"><span className="awm-insurance-icon"><HeartPulse className="size-6" /></span><p className="awm-goal-kicker mt-5">Health insurance</p><h2 className="awm-goal-heading mt-4">Protect your everyday resilience.</h2>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">You pay a premium for cover that helps with eligible medical expenses, subject to your policy’s limits and conditions. Covered services, provider networks and claims arrangements vary by policy.</p>
          <p className="awm-goal-note mt-6">A medical bill can interrupt more than your routine. Suitable health cover can reduce the amount you need to take from savings or investments, helping you stay focused on longer-term goals.</p>
          <InsuranceChecklist items={["Check covered treatments, exclusions and waiting periods.", "Understand limits, deductibles and any share you pay yourself.", "Keep an accessible reserve for costs your policy does not cover."]} />
        </div>
      </div>
    </section>

    <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-[1.4fr_1fr] md:px-10 md:py-24 lg:gap-16">
      <div className="awm-reveal"><span className="awm-insurance-icon"><ShieldCheck className="size-6" /></span><p className="awm-goal-kicker mt-5">Term life insurance</p><h2 className="awm-goal-heading mt-4">Protect the people behind your goals.</h2>
        <p className="mt-5 text-base leading-relaxed text-muted-foreground">You pay premiums for life cover over a defined period. If the insured person dies during that term and the claim meets the policy conditions, the insurer pays a death benefit to the designated beneficiaries.</p>
        <p className="awm-goal-note mt-6">For a household that relies on your income, that benefit can help with living costs, debts or children’s education. It helps protect their financial future if you are no longer there to fund it.</p>
        <InsuranceChecklist items={["Match the cover period to the years your dependants need support.", "Review your beneficiaries and benefit amount as life changes.", "Pure term life cover is protection, not an investment or savings pot."]} />
        <p className="mt-6 text-xs leading-relaxed text-muted-foreground">If the term ends without a covered claim, pure term life insurance generally has no maturity payout. Check the specific policy terms.</p>
      </div>
      <img src={family.url} alt="An African family enjoying a walk together in a green park" loading="lazy" className="awm-insurance-photo awm-reveal" />
    </section>

    <section className="awm-goal-plan py-16 md:py-24"><div className="mx-auto max-w-6xl px-5 md:px-10">
      <p className="awm-goal-kicker awm-reveal">Your wealth plan</p><h2 className="awm-goal-heading awm-reveal mt-4">Grow it. Protect it. Keep going.</h2>
      <p className="awm-reveal mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground">Insurance transfers some financial risks to an insurer. Savings provide a buffer. Investments pursue growth. Each has a different job in a balanced plan.</p>
      <div className="mt-10 grid gap-8 md:grid-cols-3">{[
        { icon: Wallet, title: "Build a buffer", text: "Keep accessible emergency money for immediate needs, deductibles and expenses outside your cover." },
        { icon: ShieldCheck, title: "Protect the essentials", text: "Choose affordable health and term life cover around your household, responsibilities and existing protection." },
        { icon: Target, title: "Invest with purpose", text: "Continue saving regularly into goals matched to portfolios of regulated mutual funds. Allow for premiums in your budget." },
      ].map((step, index) => <article key={step.title} className="awm-insurance-step awm-reveal"><div className="flex items-center justify-between"><step.icon className="size-7 text-primary" /><span className="awm-goal-number">0{index + 1}</span></div><h3 className="awm-goal-subheading mt-5">{step.title}</h3><p className="mt-4 text-sm leading-relaxed text-muted-foreground">{step.text}</p></article>)}</div>
    </div></section>

    <section className="mx-auto max-w-6xl px-5 py-16 md:px-10 md:py-24"><p className="awm-goal-kicker awm-reveal">Protection for real-life goals</p><h2 className="awm-goal-heading awm-reveal mt-4">Keep your goals in the picture.</h2>
      <div className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2">{[
        { to: "/goals/project", title: "Project Goals", text: "Health cover can help reduce unplanned withdrawals from project savings when eligible medical bills arise." },
        { to: "/goals/children", title: "Children Goals", text: "Term life cover can help beneficiaries continue funding education if a parent’s income is lost through a covered death." },
        { to: "/goals/retirement", title: "Retirement Goal", text: "Health cover can help manage eligible care costs. Review affordability and coverage as you approach retirement." },
        { to: "/goals/emergency", title: "Emergency Goal", text: "Insurance and an emergency reserve work together: a claim may take time, and some expenses remain yours to pay." },
      ].map((goal) => <article key={goal.to} className="awm-reveal border-t border-border pt-6"><Link to={goal.to} className="awm-fund-goal-link inline-flex items-center gap-3"><CircleCheck className="size-5 shrink-0 text-primary" /><h3 className="awm-goal-subheading">{goal.title}</h3><ArrowRight className="size-4 text-primary" /></Link><p className="mt-4 text-base leading-relaxed text-muted-foreground">{goal.text}</p></article>)}</div>
    </section>

    <section className="awm-goal-plan py-16 md:py-24"><div className="mx-auto grid max-w-6xl gap-10 px-5 md:px-10 lg:grid-cols-2">
      <div className="awm-reveal"><p className="awm-goal-kicker">Before choosing cover</p><h2 className="awm-goal-heading mt-4">Clarity is part of protection.</h2><p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">Ask about the insurer, eligibility, premiums, exclusions, waiting periods, benefit limits and the claims process before committing.</p><Button asChild className="awm-btn awm-btn-primary mt-7 h-auto"><Link to="/contact">Discuss your needs<ArrowRight /></Link></Button></div>
      <Accordion type="single" collapsible className="awm-reveal">{[
        ["Does insurance grow my investments?", "No. Health insurance and pure term life insurance provide protection against specified risks. They do not generate investment returns. Their role is to help limit financial disruption while you pursue your goals."],
        ["Will every medical bill or life claim be covered?", "No. Benefits depend on the policy, eligibility, exclusions, waiting periods, limits and whether premiums are up to date. Read the policy documents and follow the insurer’s claims requirements."],
        ["How much cover do I need?", "Consider dependants, income, debts, medical needs, existing cover and what you can afford. The right level is individual; contact us to discuss available options and confirm the specific policy terms."],
        ["Do I still need an emergency fund?", "Yes. Keep accessible savings for urgent expenses, costs outside your policy and the time it may take to settle a claim. Insurance complements that reserve rather than replacing it."],
      ].map(([q, a], index) => <AccordionItem key={q} value={`insurance-${index}`}><AccordionTrigger className="py-5 text-left text-base">{q}</AccordionTrigger><AccordionContent className="text-sm leading-relaxed text-muted-foreground">{a}</AccordionContent></AccordionItem>)}</Accordion>
    </div></section>
    <p className="mx-auto max-w-6xl px-5 py-8 text-xs leading-relaxed text-muted-foreground md:px-10">General information, not a quotation or a promise of cover. Availability, acceptance, premiums and benefits depend on the insurer and the specific policy. Illustrative photographs.</p>
    <CtaBand />
  </div></Localized>;
}

function InsuranceChecklist({ items }: { items: readonly string[] }) {
  return <Localized><ul className="mt-6 space-y-3">{items.map((item) => <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted-foreground"><Check className="mt-1 size-4 shrink-0 text-primary" />{item}</li>)}</ul></Localized>;
}
