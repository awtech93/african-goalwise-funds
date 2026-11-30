import { createFileRoute } from "@tanstack/react-router";
import { BadgeCheck, Building2, FileSearch, Gauge, Landmark, Lock, Scale, Target, Users } from "lucide-react";
import aboutOffice from "@/assets/about-office.jpg";
import { PageHero } from "@/components/site/PageHero";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — Alpha Wolf Goals" },
      { name: "description", content: "Alpha Wolf Goals is a service of Alpha Wolf Technologies Inc., a licensed investment advisor offering regulated mutual funds from licensed asset managers across Africa." },
      { property: "og:title", content: "About Alpha Wolf Goals" },
      { property: "og:description", content: "Institutional heritage, fiduciary duty and rigorous due diligence." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

const PILLARS = [
  { icon: BadgeCheck, title: "Licensing & regulatory standing", text: "We verify each asset management company's licence, regulatory history and compliance record with its national capital markets authority." },
  { icon: Gauge, title: "Investment process & performance", text: "We assess investment philosophy, risk management and consistency of risk-adjusted returns across market cycles." },
  { icon: Building2, title: "Governance & operations", text: "We review board oversight, internal controls, audited financials, valuation practices and operational resilience." },
  { icon: Lock, title: "Custody & transparency", text: "We confirm independent custody arrangements, fee disclosure and the quality and frequency of investor reporting." },
];

function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About us" title="Institutional discipline, made personal.">
        Alpha Wolf Goals is the direct-to-investor wealth management service of Alpha Wolf Technologies Inc., a licensed investment advisor.
      </PageHero>

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 lg:grid-cols-2">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald">Our heritage</p>
          <h2 className="mt-3 text-3xl font-bold text-midnight md:text-4xl">Built on the platform financial institutions trust.</h2>
          <p className="mt-5 text-muted-foreground">Alpha Wolf Technologies Inc. builds investment management technology used by financial institutions. Alpha Wolf Goals brings that same institutional infrastructure, research and risk discipline directly to individual investors.</p>
          <p className="mt-4 text-muted-foreground">Alpha Wolf Goals is not a separate company. It is a service operated by Alpha Wolf Technologies Inc. under its licence as an investment advisor, which means every recommendation we make is held to regulatory standards.</p>
        </div>
        <img src={aboutOffice} alt="Office overlooking an African coastal financial district at sunset" width={1536} height={1024} loading="lazy" className="w-full rounded-3xl shadow-elegant" />
      </section>

      <section className="bg-deep text-midnight-foreground">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-24 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald">Fiduciary duty</p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">Your interests come first. Always.</h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-2">
            {[
              { i: Scale, t: "Acting in your best interest", d: "As a licensed investment advisor, we are bound to recommend only what is suitable for your goals and risk profile." },
              { i: FileSearch, t: "Independent selection", d: "We are not an asset manager. We select funds across licensed managers, free from the pressure to sell in-house products." },
              { i: Users, t: "Suitability assessment", d: "Every investor completes a risk profile so recommendations reflect their horizon, capacity and comfort with risk." },
              { i: BadgeCheck, t: "Full disclosure", d: "Fees, risks and fund documents are disclosed clearly before you invest — no hidden charges." },
            ].map(({ i: I, t, d }) => (
              <div key={t} className="glass-dark rounded-2xl p-6"><I className="size-6 text-emerald" /><h3 className="mt-4 text-lg font-semibold">{t}</h3><p className="mt-2 text-sm text-midnight-foreground/75">{d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald">Due diligence</p>
          <h2 className="mt-3 text-3xl font-bold text-midnight md:text-4xl">Our 4-pillar selection process</h2>
          <p className="mt-4 text-muted-foreground">Before any fund reaches the app, its licensed asset management company must pass all four pillars — and is reviewed on an ongoing basis.</p>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((p, i) => (
            <div key={p.title} className="glass rounded-3xl p-7">
              <span className="font-display text-sm font-bold text-emerald">Pillar 0{i + 1}</span>
              <p.icon className="mt-4 size-7 text-primary" />
              <h3 className="mt-4 text-lg font-semibold text-midnight">{p.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{p.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-secondary/60">
        <div className="mx-auto grid max-w-7xl gap-6 px-6 py-24 md:grid-cols-2">
          <div className="glass rounded-3xl p-8">
            <Target className="size-7 text-primary" />
            <h2 className="mt-4 text-2xl font-bold text-midnight">Goal-based investment philosophy</h2>
            <p className="mt-3 text-muted-foreground">We start with what you're investing for, not with products. Each goal gets its own horizon, target and fund mix — so short-term needs stay stable while long-term goals can pursue growth.</p>
          </div>
          <div className="glass rounded-3xl p-8">
            <Landmark className="size-7 text-primary" />
            <h2 className="mt-4 text-2xl font-bold text-midnight">Independent custodian asset segregation</h2>
            <p className="mt-3 text-muted-foreground">Fund assets are held by independent custodian institutions, legally segregated from the assets of the fund manager and of Alpha Wolf Technologies Inc. Your investments remain protected and ring-fenced.</p>
          </div>
        </div>
      </section>
    </>
  );
}
