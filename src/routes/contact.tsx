import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { SITE } from "@/components/site/config";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Alpha Wolf Goals" },
      { name: "description", content: "Reach Alpha Wolf Goals support by phone, email or our inquiry form. Answers to common investor questions." },
      { property: "og:title", content: "Contact Alpha Wolf Goals" },
      { property: "og:description", content: "Talk to our support and advisory team." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

const CATEGORIES = ["Fund Inquiries", "Account & KYC", "Advisory Guidance", "General Support"] as const;

const schema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  phone: z.string().trim().max(30).optional(),
  message: z.string().trim().min(10, "Please write at least 10 characters").max(1000),
});

const FAQ = [
  { q: "Are the funds on Alpha Wolf Goals regulated?", a: "Yes. We exclusively offer regulated mutual funds managed by licensed asset management companies across Africa, each selected through our 4-pillar due diligence process." },
  { q: "Who is behind Alpha Wolf Goals?", a: "Alpha Wolf Goals is a service of Alpha Wolf Technologies Inc., a licensed investment advisor. It is not a separate company." },
  { q: "Where is my money held?", a: "Fund assets are held by independent custodians, segregated from the fund manager's and from Alpha Wolf Technologies Inc.'s own assets." },
  { q: "How much do I need to start?", a: "Minimums depend on the fund, and many start from XAF 10,000. You can also set up recurring monthly contributions." },
  { q: "How do I withdraw my money?", a: "You can request a redemption in the app at any time. Settlement timelines depend on the fund type — money market funds are typically the fastest." },
  { q: "What documents do I need for KYC?", a: "A valid national ID or passport, a recent proof of address and a live selfie taken in the app." },
  { q: "Are returns guaranteed?", a: "No. Mutual funds carry market risk and their value can go up or down. Indicative returns are based on historical ranges, not promises." },
];

function ContactPage() {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("Fund Inquiries");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const raw = { name: fd.get("name"), email: fd.get("email"), phone: fd.get("phone") || undefined, message: fd.get("message") };
    const res = schema.safeParse(raw);
    if (!res.success) {
      const errs: Record<string, string> = {};
      for (const i of res.error.issues) errs[String(i.path[0])] = i.message;
      setErrors(errs);
      return;
    }
    setErrors({});
    const d = res.data;
    const body = `Name: ${d.name}\nEmail: ${d.email}\nPhone: ${d.phone ?? "-"}\n\n${d.message}`;
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(`[${category}] Inquiry from ${d.name}`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  const field = "mt-1.5 w-full rounded-xl border bg-card px-4 py-3 text-sm outline-hidden focus:border-primary focus:ring-3 focus:ring-ring/20";

  return (
    <>
      <PageHero eyebrow="Contact" title="We're here to help you invest with confidence.">Reach our support and advisory team through the channel that suits you.</PageHero>
      <section className="mx-auto -mt-10 grid max-w-7xl gap-5 px-6 md:grid-cols-3">
        {[
          { i: Phone, t: "Call us", v: SITE.phone, h: SITE.phoneHref },
          { i: Mail, t: "Email us", v: SITE.email, h: `mailto:${SITE.email}` },
          { i: MapPin, t: "Visit us", v: SITE.address },
        ].map(({ i: I, t, v, h }) => (
          <div key={t} className="relative rounded-2xl border bg-card p-6 shadow-elegant">
            <div className="flex size-11 items-center justify-center rounded-xl bg-secondary text-primary"><I className="size-5" /></div>
            <p className="mt-4 text-sm text-muted-foreground">{t}</p>
            {h ? <a href={h} className="font-display text-lg font-semibold text-midnight hover:text-primary">{v}</a> : <p className="font-display text-lg font-semibold text-midnight">{v}</p>}
          </div>
        ))}
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-24 lg:grid-cols-2">
        <div className="glass rounded-3xl p-8">
          <h2 className="text-2xl font-bold text-midnight">Send us an inquiry</h2>
          <p className="mt-1 text-sm text-muted-foreground">Choose a topic so the right team responds.</p>
          <div className="mt-6 grid grid-cols-2 gap-2" role="radiogroup" aria-label="Inquiry type">
            {CATEGORIES.map((c) => (
              <button key={c} type="button" role="radio" aria-checked={c === category} onClick={() => setCategory(c)}
                className={cn("rounded-xl border px-3 py-2.5 text-sm font-medium transition-colors", c === category ? "border-primary bg-primary text-primary-foreground" : "bg-card hover:border-primary/40")}>{c}</button>
            ))}
          </div>
          {sent ? (
            <div className="mt-6 rounded-2xl bg-secondary p-6 text-sm">Your email app should now open with your message ready to send. If it didn't, write to us at <a className="font-semibold text-primary" href={`mailto:${SITE.email}`}>{SITE.email}</a>.</div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm font-medium">Full name<input name="name" maxLength={100} className={field} />{errors["name"] && <span className="text-xs text-destructive">{errors["name"]}</span>}</label>
                <label className="block text-sm font-medium">Email<input name="email" type="email" maxLength={255} className={field} />{errors["email"] && <span className="text-xs text-destructive">{errors["email"]}</span>}</label>
              </div>
              <label className="block text-sm font-medium">Phone (optional)<input name="phone" maxLength={30} className={field} /></label>
              <label className="block text-sm font-medium">Message<textarea name="message" rows={5} maxLength={1000} className={field} />{errors["message"] && <span className="text-xs text-destructive">{errors["message"]}</span>}</label>
              <button type="submit" className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 font-semibold text-primary-foreground hover:bg-midnight">Send inquiry <Send className="size-4" /></button>
            </form>
          )}
        </div>
        <div>
          <h2 className="text-2xl font-bold text-midnight">Investor FAQ</h2>
          <Accordion type="single" collapsible className="mt-6 space-y-3">
            {FAQ.map((f, i) => (
              <AccordionItem key={f.q} value={`f${i}`} className="glass rounded-2xl border px-5">
                <AccordionTrigger className="text-left font-semibold text-midnight">{f.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </>
  );
}
