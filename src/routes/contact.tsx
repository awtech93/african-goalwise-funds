import { Localized, useLanguage } from "@/lib/i18n/LanguageProvider";
import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { Orbs } from "@/components/site/Orbs";
import { Mail, MapPin, Phone } from "lucide-react";
import contactLounge from "@/assets/contact-lounge.jpg";
import { SITE } from "@/components/site/config";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Alpha Wolf Goals" },
      { name: "description", content: "Reach Alpha Wolf Goals support by phone, email or inquiry form." },
      { property: "og:title", content: "Contact Alpha Wolf Goals" },
      { property: "og:description", content: "Talk to our team." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

const CATEGORIES = ["Fund Inquiries", "Account & KYC", "Advisory Guidance", "General Support"] as const;

const schema = z.object({
  name: z.string().trim().min(1, "Enter your name").max(100),
  email: z.string().trim().email("Enter a valid email").max(255),
  message: z.string().trim().min(10, "At least 10 characters").max(1000),
});

const FAQ = [
  { q: "Are the funds regulated?", a: "Yes. We only offer regulated mutual funds from licensed asset management companies across Africa." },
  { q: "Who operates Alpha Wolf Goals?", a: "Alpha Wolf Technologies Inc., a licensed investment advisor." },
  { q: "Where is my money held?", a: "With independent custodians, segregated from fund managers and from us." },
  { q: "How much do I need to start?", a: "It depends on the fund. Many start from XAF 10,000." },
  { q: "Are returns guaranteed?", a: "No. Fund values can rise or fall." },
];

function ContactPage() {
  const { t } = useLanguage();
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("Fund Inquiries");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const res = schema.safeParse({ name: fd.get("name"), email: fd.get("email"), message: fd.get("message") });
    if (!res.success) {
      const errs: Record<string, string> = {};
      for (const i of res.error.issues) errs[String(i.path[0])] = i.message;
      setErrors(errs);
      return;
    }
    setErrors({});
    const d = res.data;
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(`[${t(category)}] ${d.name}`)}&body=${encodeURIComponent(`${d.message}\n\n${d.name} · ${d.email}`)}`;
    setSent(true);
  }

  const field = "mt-2 w-full rounded-2xl border border-[hsl(var(--awm-border))] bg-white/70 px-4 py-3 text-[15px] outline-hidden focus:border-[#004f71]";

  return <Localized>{(
    <>
      <section className="relative overflow-hidden">
        <Orbs />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pb-12 pt-12 md:px-10 md:pt-20 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <div className="awm-eyebrow awm-reveal mb-6 !text-[12px]">Contact</div>
            <h1 className="awm-contact-h1 awm-display awm-reveal" style={{ transitionDelay: "80ms" }}>Let's talk about your <span className="awm-italic">goals</span>.</h1>
            <p className="awm-lede awm-reveal mt-6 max-w-md" style={{ transitionDelay: "160ms" }}>Our team replies within one business day.</p>
          </div>
          <div className="awm-reveal awm-zoom overflow-hidden rounded-[32px] shadow-[var(--awm-shadow-lg)]" style={{ transitionDelay: "200ms" }}>
            <img src={contactLounge} alt="Alpha Wolf Goals advisory lounge" width={1536} height={1024} fetchPriority="high" className="aspect-[4/3] w-full object-cover" />
          </div>
        </div>
        <div className="relative mx-auto grid max-w-6xl gap-4 px-5 pb-8 sm:grid-cols-3 md:px-10">
          {[
            { i: Phone, t: "Phone", v: SITE.phone, h: SITE.phoneHref },
            { i: Mail, t: "Email", v: SITE.email, h: `mailto:${SITE.email}` },
            { i: MapPin, t: "Office", v: SITE.address },
          ].map(({ i: I, t, v, h }, n) => {
            const inner = (<><span className="flex size-11 items-center justify-center rounded-2xl bg-[#004f71] text-[#f7f3ec]"><I className="size-5" /></span><p className="mt-5 text-[12px] uppercase tracking-[0.16em] text-[#004f71]">{t}</p><p className="mt-1.5 text-[15px] font-medium">{v}</p></>);
            return h
              ? <a key={t} href={h} className="awm-glass awm-bento awm-reveal p-6" style={{ transitionDelay: `${n * 90}ms` }}>{inner}</a>
              : <div key={t} className="awm-glass awm-reveal p-6" style={{ transitionDelay: `${n * 90}ms` }}>{inner}</div>;
          })}
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-5 pb-24 pt-12 md:grid-cols-2 md:px-10">
        <div className="awm-glass-strong awm-reveal p-7 md:p-9">
          <h2 className="awm-h3">Send an inquiry</h2>
          <div className="mt-6 flex flex-wrap gap-2" role="radiogroup" aria-label="Inquiry type">
            {CATEGORIES.map((c) => (
              <button key={c} type="button" role="radio" aria-checked={c === category} onClick={() => setCategory(c)}
                className={cn("rounded-full border px-4 py-2 text-[13px] transition-colors", c === category ? "border-[#004f71] bg-[#004f71] text-[#f7f3ec]" : "border-[hsl(var(--awm-border))] bg-white/60 hover:border-[#004f71]/40")}>{c}</button>
            ))}
          </div>
          {sent ? (
            <p className="mt-8 text-[15px] text-[#0b1721]/75">Your email app should open with your message. If not, write to <a className="text-[#004f71] underline" href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
          ) : (
            <form onSubmit={onSubmit} noValidate className="mt-6 space-y-4">
              <label className="block text-[13px] text-[#0b1721]/70">Name<input name="name" maxLength={100} className={field} />{errors["name"] && <span className="text-[12px] text-destructive">{errors["name"]}</span>}</label>
              <label className="block text-[13px] text-[#0b1721]/70">Email<input name="email" type="email" maxLength={255} className={field} />{errors["email"] && <span className="text-[12px] text-destructive">{errors["email"]}</span>}</label>
              <label className="block text-[13px] text-[#0b1721]/70">Message<textarea name="message" rows={4} maxLength={1000} className={field} />{errors["message"] && <span className="text-[12px] text-destructive">{errors["message"]}</span>}</label>
              <button type="submit" className="awm-btn awm-btn-primary">Send</button>
            </form>
          )}
        </div>
        <div className="awm-reveal" style={{ transitionDelay: "120ms" }}>
          <h2 className="awm-h3">Questions</h2>
          <Accordion type="single" collapsible className="mt-4">
            {FAQ.map((f, i) => (
              <AccordionItem key={f.q} value={`f${i}`} className="border-[hsl(var(--awm-border))]">
                <AccordionTrigger className="text-left text-[15px] font-medium hover:no-underline">{f.q}</AccordionTrigger>
                <AccordionContent className="text-[14.5px] text-[#0b1721]/65">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </>
  )}</Localized>;
}
