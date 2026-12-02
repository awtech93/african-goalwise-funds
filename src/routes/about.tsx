import { Localized } from "@/lib/i18n/LanguageProvider";
import { createFileRoute } from "@tanstack/react-router";
import { BadgeCheck, Building2, Eye, Gauge, Landmark, Lock, Scale, Target } from "lucide-react";
import aboutBuilding from "@/assets/about-building.jpg";
import contactLounge from "@/assets/contact-lounge.jpg";
import { Orbs } from "@/components/site/Orbs";
import { CtaBand } from "@/components/site/CtaBand";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — Alpha Wolf Goals" },
      { name: "description", content: "A service of Alpha Wolf Technologies Inc., a licensed investment advisor offering regulated mutual funds across Africa." },
      { property: "og:title", content: "About Alpha Wolf Goals" },
      { property: "og:description", content: "Institutional discipline, fiduciary duty, regulated funds." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

const d = (ms: number) => ({ transitionDelay: `${ms}ms` });

const PILLARS = [
  { icon: BadgeCheck, t: "Licensing", d: "Verified licence and clean regulatory record." },
  { icon: Gauge, t: "Performance", d: "Consistent risk-adjusted returns across cycles." },
  { icon: Building2, t: "Governance", d: "Audited accounts, strong controls, sound operations." },
  { icon: Eye, t: "Transparency", d: "Clear fees, independent custody, regular reporting." },
];

function AboutPage() {
  return <Localized>{(
    <>
      <section className="relative overflow-hidden">
        <Orbs />
        <div className="relative mx-auto max-w-6xl px-5 pb-16 pt-12 md:px-10 md:pt-20">
          <div className="awm-eyebrow awm-reveal mb-6 !text-[12px]">About us</div>
          <h1 className="awm-h1 awm-reveal max-w-4xl" style={d(80)}>Institutional discipline, made <span className="awm-italic">personal</span>.</h1>
          <p className="awm-lede awm-reveal mt-7 max-w-xl" style={d(160)}>Alpha Wolf Goals is a goal-based investment service from Alpha Wolf Technologies Inc., a licensed investment advisor, offering regulated mutual funds across Africa, each matched to its own horizon, target and risk profile.</p>
          <div className="awm-reveal awm-zoom mt-14 overflow-hidden rounded-[32px] shadow-[var(--awm-shadow-lg)]" style={d(240)}>
            <img src={aboutBuilding} alt="Modern office building at golden hour" width={1536} height={1024} fetchPriority="high" className="aspect-[21/9] w-full object-cover" />
          </div>
        </div>
      </section>

      {/* Heritage + fiduciary bento */}
      <section className="mx-auto max-w-6xl px-5 py-20 md:px-10">
        <div className="grid gap-5 md:grid-cols-3">
          <div className="awm-glass awm-bento awm-reveal p-9 md:col-span-2">
            <div className="awm-eyebrow mb-6 !text-[11px]">Heritage</div>
            <h2 className="font-[family-name:var(--awm-font-display)] text-[2rem] leading-[1.1]">Built on the platform <span className="awm-italic">institutions</span> trust.</h2>
            <p className="mt-4 max-w-lg text-[15px] text-[#0b1721]/65">Alpha Wolf Technologies powers investment management for financial institutions. Alpha Wolf Goals brings that same rigour to you.</p>
          </div>
          <div className="awm-glass-dark awm-reveal relative overflow-hidden p-9" style={d(100)}>
            <Scale className="size-8 text-[#d6a93a]" />
            <h2 className="mt-8 font-[family-name:var(--awm-font-display)] text-[1.8rem] leading-[1.1] !text-[#f7f3ec]">Fiduciary by licence.</h2>
            <p className="mt-3 text-[14.5px] text-[#f7f3ec]/70">We act in your best interest. Always.</p>
          </div>
          <div className="awm-glass awm-bento awm-reveal p-9" style={d(150)}>
            <Target className="size-7 text-[#004f71]" />
            <h3 className="awm-h3 mt-6">Goal-based philosophy</h3>
            <p className="mt-2 text-[14.5px] text-[#0b1721]/60">Every goal gets its own horizon, target and fund mix.</p>
          </div>
          <div className="awm-reveal awm-zoom relative overflow-hidden rounded-[22px] md:col-span-2" style={d(200)}>
            <img src={contactLounge} alt="Client advisory lounge" width={1536} height={1024} loading="lazy" className="h-full min-h-[260px] w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#003040]/85 to-transparent" />
            <div className="absolute inset-y-0 left-0 flex max-w-sm flex-col justify-center p-9 text-[#f7f3ec]">
              <Lock className="size-7 text-[#d6a93a]" />
              <h3 className="mt-5 font-[family-name:var(--awm-font-display)] text-[1.8rem] leading-[1.1] !text-[#f7f3ec]">Independent custody.</h3>
              <p className="mt-2 text-[14.5px] text-[#f7f3ec]/75">Assets are held by independent custodians, segregated from managers and from us.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="px-5 py-12 md:px-10">
        <div className="awm-glass-dark awm-reveal relative mx-auto max-w-6xl overflow-hidden p-10 md:p-16">
          <span className="awm-orb" style={{ top: -140, left: -80, width: 420, height: 420, background: "radial-gradient(circle, hsl(var(--awm-teal-600)/0.7), transparent 70%)" }} />
          <div className="relative">
            <div className="awm-eyebrow mb-4 !text-[12px] !text-[#d6a93a]">Due diligence</div>
            <h2 className="awm-h2 max-w-2xl !text-[#f7f3ec]">Four pillars. <span className="awm-italic !text-[#f0c660]">Every</span> manager.</h2>
            <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {PILLARS.map((p, i) => (
                <div key={p.t} className="awm-reveal rounded-[22px] border border-[#f7f3ec]/12 bg-[#f7f3ec]/[0.04] p-7 transition-colors hover:bg-[#f7f3ec]/[0.08]" style={d(i * 110)}>
                  <div className="flex items-center justify-between">
                    <p.icon className="size-6 text-[#d6a93a]" />
                    <span className="font-mono text-[11px] text-[#f7f3ec]/40">0{i + 1}</span>
                  </div>
                  <h3 className="mt-8 text-[1.15rem] font-semibold !text-[#f7f3ec]" style={{ fontFamily: "var(--awm-font-body)" }}>{p.t}</h3>
                  <p className="mt-2 text-[14px] text-[#f7f3ec]/65">{p.d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-24 text-center md:px-10">
        <Landmark className="awm-reveal mx-auto size-8 text-[#d6a93a]" />
        <p className="awm-reveal mt-8 font-[family-name:var(--awm-font-display)] text-[clamp(1.8rem,3.4vw,2.8rem)] leading-[1.15]" style={d(100)}>
          “We only offer <span className="awm-italic">regulated</span> mutual funds from licensed asset managers across Africa.”
        </p>
      </section>

      <CtaBand />
    </>
  )}</Localized>;
}
