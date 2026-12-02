import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, ShieldCheck, Target } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { AppPhone } from "./AppShowcase";
import { StoreButtons } from "./StoreButtons";
import { GOAL_PAGES, type GoalPageContent } from "./goal-content";

export function GoalPage({ goal }: { goal: GoalPageContent }) {
  return (
    <div className="awm-goal-page">
      <section className="awm-goal-hero">
        <img src={goal.image} alt={goal.imageAlt} fetchPriority="high" className="awm-goal-hero-image" />
        <div className="awm-goal-hero-shade" />
        <div className="awm-goal-hero-content mx-auto w-full max-w-6xl px-5 md:px-10">
          <Link to="/" className="awm-goal-back inline-flex items-center gap-2 text-sm"><ArrowLeft className="size-4" />All goals</Link>
          <div className="mt-12 max-w-xl md:mt-16">
            <p className="awm-goal-kicker">Invest in what matters</p>
            <h1 className="awm-goal-title mt-4">{goal.title}</h1>
            <p className="awm-goal-tagline mt-5">{goal.tagline}</p>
            <p className="awm-goal-hero-copy mt-5 max-w-md">{goal.intro}</p>
            <StoreButtons variant="gold" className="mt-8" />
          </div>
          <div className="awm-goal-trust mt-10 flex items-center gap-2 text-xs"><ShieldCheck className="size-4 shrink-0" />Regulated mutual funds · Licensed investment advisor</div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 md:px-10 md:py-24">
        <p className="awm-goal-kicker awm-reveal">Why this goal matters</p>
        <h2 className="awm-goal-heading awm-reveal mt-4 max-w-2xl">{goal.benefitTitle}</h2>
        <div className="mt-10 grid gap-8 md:grid-cols-3 md:gap-10">
          {goal.benefits.map((benefit, index) => (
            <article key={benefit.title} className="awm-reveal border-t border-border pt-6">
              <span className="awm-goal-number">0{index + 1}</span>
              <h3 className="awm-goal-subheading mt-5">{benefit.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{benefit.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="awm-goal-plan py-16 md:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:px-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="awm-goal-kicker awm-reveal">A plan with purpose</p>
            <h2 className="awm-goal-heading awm-reveal mt-4">{goal.insightTitle}</h2>
            <p className="awm-reveal mt-6 max-w-lg text-base leading-relaxed text-muted-foreground">{goal.insight}</p>
            <ul className="mt-8 space-y-4">
              {goal.milestones.map((milestone) => (
                <li key={milestone} className="awm-reveal flex items-start gap-3 text-sm"><Check className="mt-0.5 size-4 shrink-0 text-primary" />{milestone}</li>
              ))}
            </ul>
            <p className="awm-goal-note awm-reveal mt-9 max-w-lg">{goal.wealthNote}</p>
          </div>
          <div className="awm-reveal mx-auto flex w-full max-w-sm flex-col items-center">
            <div className="w-full max-w-[245px]"><AppPhone /></div>
            <p className="mt-6 flex items-center gap-2 text-sm text-primary"><Target className="size-4" />Your progress, always in view.</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 md:px-10 md:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="awm-goal-kicker awm-reveal">Getting started</p>
            <h2 className="awm-goal-heading awm-reveal mt-4">A goal today.<br /><span className="awm-italic">A habit for life.</span></h2>
            <p className="awm-reveal mt-6 text-[15px] leading-relaxed text-muted-foreground">Alpha Wolf Goals is a service of Alpha Wolf Technologies Inc., a licensed investment advisor offering exclusively regulated mutual funds from licensed asset managers across Africa.</p>
          </div>
          <ol className="divide-y divide-border">
            {[
              ["Download", "Get Alpha Wolf Goals on the App Store or Google Play."],
              ["Verify", "Complete your identity verification in the app."],
              ["Create Goals", "Create your goal, matched to a portfolio of regulated mutual funds."],
              ["Invest", "Save regularly into your goals to grow your wealth."],
            ].map(([title, text], index) => (
              <li key={title} className="awm-reveal flex gap-5 py-6 first:pt-0">
                <span className="awm-goal-number pt-1">0{index + 1}</span>
                <div><h3 className="awm-goal-subheading">{title}</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="awm-goal-plan px-5 py-16 md:px-10 md:py-20">
        <div className="mx-auto max-w-3xl">
          <p className="awm-goal-kicker awm-reveal">Good to know</p>
          <h2 className="awm-goal-heading awm-reveal mt-4">A little more clarity.</h2>
          <Accordion type="single" collapsible className="awm-reveal mt-8">
            {goal.faq.map((item, index) => (
              <AccordionItem key={item.q} value={`faq-${index}`}>
                <AccordionTrigger className="py-5 text-left text-base">{item.q}</AccordionTrigger>
                <AccordionContent className="text-[15px] leading-relaxed text-muted-foreground">{item.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          <p className="mt-8 text-xs leading-relaxed text-muted-foreground">Investments involve risk. Returns and capital are not guaranteed. Fund values can rise or fall, and withdrawal terms and fees vary by fund. Choose a plan suited to your circumstances.</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 md:px-10 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <h2 className="awm-goal-heading awm-reveal">Life has more than one goal.</h2>
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-primary">Back to home<ArrowRight className="size-4" /></Link>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {GOAL_PAGES.filter((other) => other.id !== goal.id).map((other) => (
            <Link key={other.id} to={other.to} className="awm-goal-related awm-zoom awm-reveal group">
              <img src={other.image} alt={other.imageAlt} loading="lazy" className="aspect-[4/3] w-full object-cover" />
              <div className="flex items-center justify-between gap-3 p-5"><h3 className="awm-goal-subheading">{other.title}</h3><ArrowUpRight className="size-5 shrink-0 text-primary transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" /></div>
            </Link>
          ))}
        </div>
      </section>

      <section className="awm-goal-download mx-auto max-w-4xl rounded-3xl px-5 py-12 text-center md:px-10 md:py-14">
        <p className="awm-goal-kicker awm-reveal">Your next chapter</p>
        <h2 className="awm-goal-heading awm-reveal mt-4">Make room for what matters.</h2>
        <p className="awm-reveal mt-5 text-base">Download Alpha Wolf Goals and start your plan.</p>
        <StoreButtons variant="gold" className="awm-reveal mt-8 sm:justify-center" />
      </section>
    </div>
  );
}