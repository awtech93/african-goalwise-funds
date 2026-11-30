import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { FundExplorer } from "@/components/site/FundExplorer";
import { FUND_CATEGORIES } from "@/components/site/funds";
import { StoreButtons } from "@/components/site/StoreButtons";

export const Route = createFileRoute("/mutual-funds")({
  head: () => ({
    meta: [
      { title: "Regulated Mutual Funds — Alpha Wolf Goals" },
      { name: "description", content: "Explore money market, balanced, equity growth and ethical mutual funds from licensed asset management companies across Africa." },
      { property: "og:title", content: "Regulated Mutual Funds — Alpha Wolf Goals" },
      { property: "og:description", content: "Goal-based categories of regulated mutual funds from licensed African asset managers." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: FundsPage,
});

function FundsPage() {
  return (
    <>
      <PageHero eyebrow="Regulated Mutual Funds" title="Only regulated funds. Only licensed managers.">
        Every fund on Alpha Wolf Goals is managed by a licensed asset management company in Africa and selected through our due diligence as a licensed investment advisor.
      </PageHero>
      <section className="mx-auto max-w-7xl px-6 py-20"><FundExplorer /></section>
      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="grid gap-6 md:grid-cols-2">
          {FUND_CATEGORIES.map((f) => (
            <article key={f.id} className="glass rounded-3xl p-8">
              <div className="flex items-start justify-between gap-4">
                <h2 className="text-2xl font-bold text-midnight">{f.name}</h2>
                <span className="shrink-0 rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-primary">Risk: {f.risk}</span>
              </div>
              <p className="mt-3 text-muted-foreground">{f.description}</p>
              <dl className="mt-6 grid grid-cols-2 gap-4 text-sm">
                <div><dt className="text-muted-foreground">Typical goal</dt><dd className="font-semibold">{f.goal}</dd></div>
                <div><dt className="text-muted-foreground">Suggested horizon</dt><dd className="font-semibold">{f.horizon}</dd></div>
              </dl>
              <ul className="mt-6 flex flex-wrap gap-2">
                {f.holdings.map((h) => <li key={h} className="flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs"><CheckCircle2 className="size-3.5 text-emerald" />{h}</li>)}
              </ul>
            </article>
          ))}
        </div>
        <div className="glass mt-10 flex flex-col items-start gap-6 rounded-3xl p-8 md:flex-row md:items-center md:justify-between">
          <p className="flex max-w-2xl gap-3 text-sm text-muted-foreground"><ShieldCheck className="size-5 shrink-0 text-emerald" />Indicative returns are historical ranges for each category, not guarantees. Review each fund's prospectus in the app before investing.</p>
          <StoreButtons />
        </div>
      </section>
    </>
  );
}
