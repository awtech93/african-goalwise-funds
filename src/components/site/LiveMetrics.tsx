import { useEffect, useState } from "react";

const METRICS = [
  { label: "Assets under advisory", value: 4.8, prefix: "XAF ", suffix: "B+", decimals: 1 },
  { label: "Active goal investors", value: 12500, suffix: "+", decimals: 0 },
  { label: "Licensed asset managers", value: 14, suffix: "", decimals: 0 },
  { label: "Regulated funds available", value: 38, suffix: "", decimals: 0 },
];

export function LiveMetrics() {
  const [t, setT] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setT(1); return; }
    let raf = 0; const start = performance.now();
    const tick = (now: number) => { const p = Math.min(1, (now - start) / 1400); setT(1 - Math.pow(1 - p, 3)); if (p < 1) raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {METRICS.map((m) => (
        <div key={m.label} className="glass rounded-2xl p-5">
          <p className="font-display text-3xl font-bold text-midnight md:text-4xl">
            {m.prefix}{(m.value * t).toLocaleString("en-US", { minimumFractionDigits: m.decimals, maximumFractionDigits: m.decimals })}{m.suffix}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">{m.label}</p>
        </div>
      ))}
    </div>
  );
}
