import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";
import { SITE } from "@/components/site/config";

export const Route = createFileRoute("/terms-of-service")({
  head: () => ({
    meta: [
      { title: "Terms of Service — Alpha Wolf Goals" },
      { name: "description", content: "Terms governing the use of the Alpha Wolf Goals service provided by Alpha Wolf Technologies Inc." },
      { property: "og:title", content: "Terms of Service — Alpha Wolf Goals" },
      { property: "og:description", content: "Terms governing the use of the Alpha Wolf Goals service provided by Alpha Wolf Technologies Inc." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <LegalPage title="Terms of Service" updated="November 30, 2026">
      <p>These Terms govern your use of Alpha Wolf Goals, a service provided by Alpha Wolf Technologies Inc., a licensed investment advisor. By creating an account or using the service, you agree to these Terms.</p>
      <h2>The service</h2>
      <p>Alpha Wolf Goals provides goal-based investment advice and facilitates access exclusively to regulated mutual funds managed by licensed asset management companies across Africa. We are not an asset manager and do not hold client fund assets, which are held by independent custodians.</p>
      <h2>Eligibility and account</h2>
      <ul><li>You must be of legal age and complete identity verification and a suitability assessment.</li><li>You are responsible for keeping your credentials secure and your information accurate.</li></ul>
      <h2>Investment risk</h2>
      <p>All investments carry risk, including loss of capital. The value of mutual fund units can fall as well as rise. Past performance and indicative returns are not guarantees of future results. Read each fund's prospectus before investing.</p>
      <h2>Fees</h2>
      <p>Applicable advisory and fund fees are disclosed in the app before you invest.</p>
      <h2>AI assistance</h2>
      <p>TIM provides information and suggestions within our licensed advisory framework. You remain responsible for your investment decisions.</p>
      <h2>Limitation of liability</h2>
      <p>To the extent permitted by law, we are not liable for market losses or for interruptions beyond our reasonable control.</p>
      <h2>Changes</h2>
      <p>We may update these Terms and will notify you of material changes.</p>
      <h2>Contact</h2>
      <p>Questions about this document can be sent to <a className="font-semibold text-primary" href={`mailto:${SITE.email}`}>{SITE.email}</a>, by phone at {SITE.phone}, or by post to Alpha Wolf Technologies Inc., {SITE.address}.</p>
    </LegalPage>
  );
}
