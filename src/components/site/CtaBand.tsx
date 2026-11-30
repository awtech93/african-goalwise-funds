import { AppPhone } from "./AppShowcase";
import { StoreButtons } from "./StoreButtons";

export function CtaBand() {
  return (
    <section id="download" className="scroll-mt-24 px-5 py-24 md:px-10">
      <div className="awm-glass-dark awm-reveal relative mx-auto grid max-w-6xl items-center gap-10 overflow-hidden p-10 md:grid-cols-[1.2fr_1fr] md:p-16">
        <span className="awm-orb" style={{ top: -100, right: -60, width: 380, height: 380, background: "radial-gradient(circle, hsl(var(--awm-gold)/0.5), transparent 70%)" }} />
        <div className="relative">
          <div className="awm-eyebrow mb-5 !text-[12px] !text-[#d6a93a]">Download the app</div>
          <h2 className="awm-h2 !text-[#f7f3ec]">Your goals, <span className="awm-italic !text-[#f0c660]">in your pocket</span>.</h2>
          <p className="mt-5 max-w-md text-[16px] text-[#f7f3ec]/70">Open an account in minutes. Invest from $10.</p>
          <StoreButtons variant="gold" className="mt-8" />
        </div>
        <div className="relative mx-auto w-full max-w-[240px]" style={{ animation: "awm-float 9s ease-in-out infinite" }}>
          <AppPhone className="[transform:rotate(-4deg)]" />
        </div>
      </div>
    </section>
  );
}
