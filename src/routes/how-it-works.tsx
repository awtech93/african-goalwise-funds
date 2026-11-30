import { createFileRoute } from "@tanstack/react-router";
import { BarChart3, Bot, FileCheck2, Landmark, Smartphone, Target } from "lucide-react";
import appScreens from "@/assets/app-screens.jpg";
import { PageHero } from "@/components/site/PageHero";
import { StoreButtons } from "@/components/site/StoreButtons";

export const Route = createFileRoute("/how-it-works")({
  head: () => ({
    meta: [
      { title: "How It Works — Alpha Wolf Goals" },
      { name: "description", content: "From download to your first investment: how Alpha Wolf Goals helps you invest in regulated mutual funds across Africa." },
      { property: "og:title", content: "How It Works — Alpha Wolf Goals" },
      { property: "og:description", content: "Download, verify, set a goal and invest in regulated mutual funds." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HowPage,
});

const STEPS = [
  { icon: Smartphone, title: "Download the app", text: "Install Alpha Wolf Goals from the App Store or Google Play, or sign in on our web portal." },
  { icon: FileCheck2, title: "Complete your KYC", text: "Verify your identity with a national ID, proof of address and a live selfie. It takes a few minutes." },
  { icon: Target, title: "Define your goals", text: "Tell us what you're investing for — a home, education, retirement or a safety net — and your timeline." },
  { icon: Bot, title: "Get a recommendation", text: "TIM and our advisory framework match you with suitable regulated funds based on your goal and risk profile." },
  { icon: Landmark, title: "Fund your account", text: "Invest a lump sum or set up recurring contributions. Your money goes to funds held by independent custodians." },
  { icon: BarChart3, title: "Track and adjust", text: "Follow every goal's progress, receive statements and rebalance as your life changes." },
];

function HowPage() {
  return (
    <>
      <PageHero eyebrow="How it works" title="From first download to your first fund — simply.">
        A clear, guided journey designed around your goals, with regulated funds at every step.
      </PageHero>
      <section className="mx-auto max-w-5xl px-6 py-24">
        <ol className="relative space-y-6 border-l-2 border-border pl-8">
          {STEPS.map((s, i) => (
            <li key={s.title} className="glass relative rounded-2xl p-6">
              <span className="absolute -left-[3.05rem] top-6 flex size-9 items-center justify-center rounded-full bg-primary font-display text-sm font-bold text-primary-foreground">{i + 1}</span>
              <div className="flex items-start gap-4">
                <s.icon className="mt-1 size-5 shrink-0 text-emerald" />
                <div><h2 className="text-xl font-semibold text-midnight">{s.title}</h2><p className="mt-1 text-muted-foreground">{s.text}</p></div>
              </div>
            </li>
          ))}
        </ol>
      </section>
      <section className="bg-midnight px-6 py-20 text-midnight-foreground">
        <div className="mx-auto max-w-7xl text-center">
          <img src={appScreens} alt="Alpha Wolf Goals app screens" width={1536} height={1024} loading="lazy" className="mx-auto w-full max-w-5xl rounded-3xl" />
          <h2 className="mt-12 text-3xl font-bold md:text-4xl">Ready to begin?</h2>
          <StoreButtons dark className="mt-6 justify-center" />
        </div>
      </section>
    </>
  );
}
