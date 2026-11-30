export function Orbs() {
  return (
    <>
      <span className="awm-orb" style={{ top: -120, right: -80, width: 420, height: 420, background: "radial-gradient(circle, hsl(var(--awm-gold)/0.55), transparent 70%)" }} />
      <span className="awm-orb" style={{ top: 120, left: -120, width: 480, height: 480, background: "radial-gradient(circle, hsl(var(--awm-teal)/0.40), transparent 70%)", animationDelay: "-6s" }} />
    </>
  );
}
