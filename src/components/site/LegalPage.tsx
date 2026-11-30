import type { ReactNode } from "react";
import { PageHero } from "./PageHero";

export function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <>
      <PageHero eyebrow="Legal" title={title}>Last updated: {updated}</PageHero>
      <article className="mx-auto max-w-3xl space-y-6 px-6 py-20 text-muted-foreground [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-midnight [&_li]:ml-5 [&_li]:list-disc">
        {children}
      </article>
    </>
  );
}
