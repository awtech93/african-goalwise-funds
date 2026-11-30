import { createFileRoute } from "@tanstack/react-router";
import { Orbs } from "@/components/site/Orbs";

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

const PRINCIPLES = [
  { t: "Institutional heritage", d: "Built on the investment platform Alpha Wolf Technologies provides to financial institutions." },
  { t: "Fiduciary duty", d: "As a licensed investment advisor, we act in your best interest." },
  { t: "Goal-based philosophy", d: "Every goal gets its own horizon, target and fund mix." },
  { t: "Independent custody", d: "Fund assets are held by independent custodians, segregated from managers and from us." },
];

const PILLARS = ["Licensing & regulatory standing", "Investment process & performance", "Governance & operations", "Custody & transparency"];

function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <Orbs />
        <div className="relative mx-auto max-w-5xl px-5 pb-16 pt-16 md:px-10 md:pt-24">
          <div className="awm-eyebrow mb-6 !text-[12px]">About us</div>
          <h1 className="awm-h1">Institutional discipline, made <span className="awm-italic">personal</span>.</h1>
          <p className="awm-lede mt-7 max-w-xl">Alpha Wolf Goals is a service of Alpha Wolf Technologies Inc., a licensed investment advisor.</p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-16 md:px-10">
        <div className="grid gap-4 sm:grid-cols-2">
          {PRINCIPLES.map((p) => (
            <div key={p.t} className="awm-glass p-8">
              <h2 className="awm-h3">{p.t}</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#0b1721]/65">{p.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-16 md:px-10">
        <div className="awm-glass-dark p-10 md:p-14">
          <div className="awm-eyebrow mb-4 !text-[12px] !text-[#d6a93a]">Due diligence</div>
          <h2 className="awm-h2 !text-[#f7f3ec]">Four pillars. <span className="awm-italic !text-[#f0c660]">Every</span> manager.</h2>
          <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map((p, i) => (
              <li key={p} className="border-t border-[#f7f3ec]/15 pt-5">
                <span className="font-mono text-[11px] text-[#d6a93a]">0{i + 1}</span>
                <p className="mt-2 text-[15px] text-[#f7f3ec]">{p}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
