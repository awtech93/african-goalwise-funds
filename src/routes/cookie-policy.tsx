import { createFileRoute } from "@tanstack/react-router";
import { LegalDocument } from "@/components/site/LegalDocument";

export const Route = createFileRoute("/cookie-policy")({
  head: () => ({
    meta: [
      { title: "Cookie Policy — Alpha Wolf Goals" },
      { name: "description", content: "How Alpha Wolf Technologies uses cookies and similar technologies." },
      { property: "og:title", content: "Cookie Policy — Alpha Wolf Goals" },
      { property: "og:description", content: "How Alpha Wolf Technologies uses cookies and similar technologies." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
      <LegalDocument
        eyebrow="Legal · Cookies"
        title="A small file with a clear job."
        italicWord="clear"
        lastUpdated="June 14, 2026"
        intro={
          <>
            We use cookies and similar technologies to keep our sites secure, remember
            who you are between visits, understand how our products are used, and improve
            the experience over time. This page explains what they do and how you stay in
            control.
          </>
        }
        sections={[
          {
            heading: "What cookies are",
            body: (
              <p>
                Cookies are small text files stored on your device by your browser.
                Similar technologies include local storage, session storage, pixels, SDK
                identifiers in our mobile apps and on‑device tokens used by our robotics
                control consoles. For simplicity, we call all of them "cookies" in this
                policy.
              </p>
            ),
          },
          {
            heading: "Categories we use",
            body: (
              <ul>
                <li>
                  <strong>Strictly necessary</strong> — sign‑in sessions, security
                  challenges, load balancing, fraud prevention, AWG transaction integrity.
                  These cannot be turned off if you want to use the Services.
                </li>
                <li>
                  <strong>Preferences</strong> — language, currency, partner tenant,
                  accessibility settings and last viewed goal or product.
                </li>
                <li>
                  <strong>Analytics</strong> — anonymized usage events that help us
                  understand which features are useful and where users get stuck.
                </li>
                <li>
                  <strong>Performance</strong> — measuring load times, error rates and API
                  latency from your region so we can keep the platform fast.
                </li>
                <li>
                  <strong>Marketing</strong> — limited measurement of demo requests and
                  partner inbound campaigns. We do not run third‑party advertising
                  retargeting inside the AWG portal.
                </li>
              </ul>
            ),
          },
          {
            heading: "Third parties",
            body: (
              <p>
                A small number of trusted processors set cookies on our behalf, including
                our authentication provider, our analytics tooling and our fraud and
                security vendors. They are bound by contract to use cookie data only to
                deliver the service we engaged them for.
              </p>
            ),
          },
          {
            heading: "How long they last",
            body: (
              <ul>
                <li>
                  <strong>Session cookies</strong> are cleared when you close your browser
                  or app.
                </li>
                <li>
                  <strong>Persistent cookies</strong> last from a few days up to 13 months
                  before they expire or are refreshed.
                </li>
              </ul>
            ),
          },
          {
            heading: "Managing your choices",
            body: (
              <>
                <p>
                  You can accept or reject non‑essential cookies from the banner shown on
                  your first visit, and change your mind at any time from the cookie
                  settings link in our footer.
                </p>
                <p>
                  You can also manage cookies directly in your browser. Disabling strictly
                  necessary cookies will break sign‑in and may prevent transactions from
                  completing.
                </p>
              </>
            ),
          },
          {
            heading: "Mobile and robotics clients",
            body: (
              <p>
                Our mobile apps use device identifiers and on‑device storage instead of
                browser cookies. Our robotics control consoles use hardware‑bound tokens
                that authenticate each command. These are governed by the same principles
                described above.
              </p>
            ),
          },
          {
            heading: "Do Not Track",
            body: (
              <p>
                Because there is no industry consensus on how Do Not Track signals should
                be honored, we currently rely on the cookie banner and your in‑product
                preferences instead.
              </p>
            ),
          },
          {
            heading: "Changes",
            body: (
              <p>
                We may update this policy as our products and processors evolve. The "last
                updated" date at the top reflects the most recent revision.
              </p>
            ),
          },
          {
            heading: "Contact",
            body: (
              <p>
                Questions? Email{" "}
                <a href="mailto:privacy@awtech.org">privacy@awtech.org</a>.
              </p>
            ),
          },
        ]}
        contactEmail="privacy@awtech.org"
      />
  );
}
