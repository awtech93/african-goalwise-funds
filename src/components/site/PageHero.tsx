import type { ReactNode } from "react";

export function PageHero({ eyebrow, title, children }: { eyebrow: string; title: ReactNode; children?: ReactNode }) {
  return (
    <section className="bg-deep relative overflow-hidden text-midnight-foreground">
      <div className="bg-hero absolute inset-0 opacity-70" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-6 py-20 md:py-28">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald">{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-bold md:text-6xl">{title}</h1>
        {children && <div className="mt-6 max-w-2xl text-lg text-midnight-foreground/80">{children}</div>}
      </div>
    </section>
  );
}
