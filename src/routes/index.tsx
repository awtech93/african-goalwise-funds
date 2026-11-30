import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import heroPhone from "@/assets/hero-phone.jpg";
import { StoreButtons } from "@/components/site/StoreButtons";
import { Orbs } from "@/components/site/Orbs";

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

const FUNDS = [
  { name: "Money Market", note: "Preserve capital", risk: "Low" },
  { name: "Balanced", note: "Steady growth", risk: "Moderate" },
  { name: "Equity Growth", note: "Long-term wealth", risk: "Higher" },
  { name: "Specialized & Ethical", note: "Invest by values", risk: "Varies" },
];

const STEPS = ["Download the app", "Verify your identity", "Choose a goal & invest"];

function Index() {
  return (
    <>
      <section className="relative overflow-hidden">
        <Orbs />
        <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 pt-16 md:grid-cols-[1.15fr_1fr] md:px-10 md:pt-24">
          <div>
            <div className="awm-eyebrow mb-6 !text-[12px]">Licensed investment advisor</div>
            <h1 className="awm-h1">
              Invest in your goals, <span className="awm-italic">wisely</span>.
            </h1>
            <p className="awm-lede mt-7 max-w-md">
              Regulated mutual funds from licensed asset managers across Africa.
            </p>
            <StoreButtons className="mt-9" />
            <Link to="/" hash="funds" className="mt-4 inline-flex items-center gap-2 text-[14.5px] font-medium text-[#004f71]">
              Explore Mutual Funds <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="awm-glass-strong mx-auto w-full max-w-sm overflow-hidden !rounded-[28px] p-2">
            <img src={heroPhone} alt="Alpha Wolf Goals app" width={1024} height={1152} fetchPriority="high" className="w-full rounded-[22px]" />
          </div>
        </div>
      </section>

      <section id="funds" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 md:px-10">
        <div className="awm-eyebrow mb-4 !text-[12px]">Regulated mutual funds</div>
        <h2 className="awm-h2 max-w-xl">One goal. The <span className="awm-italic">right</span> fund.</h2>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FUNDS.map((f, i) => (
            <div key={f.name} className="awm-glass awm-bento p-7">
              <span className="font-mono text-[11px] text-[#004f71]/60">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="awm-h3 mt-8">{f.name}</h3>
              <p className="mt-1.5 text-[14px] text-[#0b1721]/60">{f.note}</p>
              <p className="mt-6 text-[12px] uppercase tracking-[0.16em] text-[#004f71]">Risk · {f.risk}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 md:px-10">
        <div className="grid gap-10 md:grid-cols-[1fr_1.4fr] md:items-end">
          <h2 className="awm-h2">Start in <span className="awm-italic">three</span> steps.</h2>
          <ol className="grid gap-4 sm:grid-cols-3">
            {STEPS.map((s, i) => (
              <li key={s} className="border-t border-[hsl(var(--awm-border))] pt-5">
                <span className="font-mono text-[11px] text-[#d6a93a]">0{i + 1}</span>
                <p className="mt-2 text-[15px] font-medium">{s}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="download" className="scroll-mt-24 px-5 py-20 md:px-10">
        <div className="awm-glass-dark relative mx-auto max-w-6xl overflow-hidden p-10 md:p-16">
          <div className="grid gap-8 md:grid-cols-[1.3fr_1fr] md:items-end">
            <h2 className="awm-h2 !text-[#f7f3ec]">Your goals, <span className="awm-italic !text-[#f0c660]">in your pocket</span>.</h2>
            <StoreButtons variant="gold" className="md:justify-end" />
          </div>
        </div>
      </section>
    </>
  );
}
