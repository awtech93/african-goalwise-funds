import { Localized, useLanguage } from "@/lib/i18n/LanguageProvider";
import type { ReactNode } from "react";

export interface LegalSection {
  heading: string;
  body: ReactNode;
}

interface LegalDocumentProps {
  eyebrow: string;
  title: string;
  italicWord?: string;
  intro: ReactNode;
  lastUpdated: string;
  sections: LegalSection[];
  contactEmail?: string;
}

export const LegalDocument: (p: LegalDocumentProps) => ReactNode = ({
  eyebrow,
  title,
  italicWord,
  intro,
  lastUpdated,
  sections,
  contactEmail = "legal@awtech.org",
}) => {
  const { t } = useLanguage();
  const displayTitle = t(title);
  const displayItalic = italicWord ? t(italicWord) : "";
  return <Localized>{(
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <span
          className="awm-orb"
          style={{
            top: -120,
            right: -80,
            width: 420,
            height: 420,
            background: "radial-gradient(circle, hsl(var(--awm-gold)/0.55), transparent 70%)",
          }}
        />
        <span
          className="awm-orb"
          style={{
            top: 120,
            left: -120,
            width: 480,
            height: 480,
            background: "radial-gradient(circle, hsl(var(--awm-teal)/0.40), transparent 70%)",
            animationDelay: "-6s",
          }}
        />
        <div className="relative mx-auto max-w-5xl px-5 md:px-10 pt-20 md:pt-28 pb-14 md:pb-20">
          <div className="awm-eyebrow mb-5">{eyebrow}</div>
          <h1 className="awm-h1 awm-display" style={{ transitionDelay: "60ms" }}>
            {displayItalic && displayTitle.includes(displayItalic) ? (
              <>
                {displayTitle.split(displayItalic)[0]}
                <span className="awm-italic" style={{ color: "#f0c660" }}>
                  {displayItalic}
                </span>
                {displayTitle.split(displayItalic)[1]}
              </>
            ) : (
              displayTitle
            )}
          </h1>
          <p
            className="awm-lede mt-6 md:mt-8 max-w-3xl"
            style={{ transitionDelay: "120ms" }}
          >
            {intro}
          </p>
          <div
            className="mt-8 inline-flex items-center gap-3 awm-glass px-4 py-2 rounded-full text-[12.5px] text-[#0b1721]/70"
            style={{ transitionDelay: "180ms" }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ background: "hsl(var(--awm-mint))" }}
            />
            Last updated · {lastUpdated}
          </div>
        </div>
      </section>

      {/* Body */}
      <section className="relative pb-24 md:pb-32">
        <div className="mx-auto max-w-5xl px-5 md:px-10 grid md:grid-cols-[220px_1fr] gap-10 md:gap-16">
          {/* TOC */}
          <aside className="hidden md:block">
            <div className="sticky top-28">
              <div className="awm-eyebrow mb-4">On this page</div>
              <nav className="flex flex-col gap-2.5">
                {sections.map((s, i) => (
                  <a
                    key={i}
                    href={`#section-${i + 1}`}
                    className="text-[13.5px] text-[#0b1721]/70 hover:text-[#004f71] transition-colors leading-snug"
                  >
                    <span className="text-[#004f71]/60 mr-2 font-mono text-[11px]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {s.heading}
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          {/* Content */}
          <article className="awm-glass p-7 md:p-12 rounded-[28px]">
            <div className="space-y-12">
              {sections.map((s, i) => (
                <section key={i} id={`section-${i + 1}`} className="scroll-mt-28">
                  <div className="awm-eyebrow mb-3">
                    Section {String(i + 1).padStart(2, "0")}
                  </div>
                  <h2 className="awm-h3 text-[#0b1721] mb-4" style={{ fontSize: "1.55rem" }}>
                    {s.heading}
                  </h2>
                  <div className="text-[15px] leading-[1.75] text-[#0b1721]/80 space-y-4 legal-prose">
                    {s.body}
                  </div>
                </section>
              ))}
            </div>

            {/* Contact strip */}
            <div className="mt-14 pt-8 border-t border-[hsl(var(--awm-border))]">
              <div className="awm-eyebrow mb-2">Get in touch</div>
              <p className="text-[15px] text-[#0b1721]/80">
                Questions about this document? Reach our team at{" "}
                <a
                  href={`mailto:${contactEmail}`}
                  className="text-[#004f71] font-medium awm-underline"
                >
                  {contactEmail}
                </a>
                .
              </p>
            </div>
          </article>
        </div>
      </section>

      <style>{`
        .legal-prose ul { list-style: none; padding-left: 0; }
        .legal-prose ul > li {
          position: relative;
          padding-left: 22px;
        }
        .legal-prose ul > li::before {
          content: "";
          position: absolute;
          left: 4px;
          top: 0.7em;
          width: 8px;
          height: 1px;
          background: hsl(var(--awm-gold));
        }
        .legal-prose strong { color: #0b1721; font-weight: 600; }
        .legal-prose a { color: #004f71; text-decoration: underline; text-underline-offset: 3px; }
      `}</style>
    </>
  )}</Localized>;
};

