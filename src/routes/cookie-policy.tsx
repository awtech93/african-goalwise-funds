import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";
import { SITE } from "@/components/site/config";

export const Route = createFileRoute("/cookie-policy")({
  head: () => ({
    meta: [
      { title: "Cookie Policy — Alpha Wolf Goals" },
      { name: "description", content: "How Alpha Wolf Goals uses cookies and similar technologies on its website and web portal." },
      { property: "og:title", content: "Cookie Policy — Alpha Wolf Goals" },
      { property: "og:description", content: "How Alpha Wolf Goals uses cookies and similar technologies on its website and web portal." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <LegalPage title="Cookie Policy" updated="November 30, 2026">
      <p>This Cookie Policy explains how Alpha Wolf Technologies Inc. uses cookies and similar technologies on the Alpha Wolf Goals website and web portal.</p>
      <h2>What are cookies?</h2>
      <p>Cookies are small text files stored on your device that help websites work and remember your preferences.</p>
      <h2>Cookies we use</h2>
      <ul><li><strong>Strictly necessary:</strong> required for security, sign-in and core features.</li><li><strong>Preferences:</strong> remember settings such as language.</li><li><strong>Analytics:</strong> help us understand how visitors use the site so we can improve it.</li></ul>
      <h2>Managing cookies</h2>
      <p>You can block or delete cookies in your browser settings. Blocking strictly necessary cookies may stop parts of the service from working.</p>
      <h2>Contact</h2>
      <p>Questions about this document can be sent to <a className="font-semibold text-primary" href={`mailto:${SITE.email}`}>{SITE.email}</a>, by phone at {SITE.phone}, or by post to Alpha Wolf Technologies Inc., {SITE.address}.</p>
    </LegalPage>
  );
}
