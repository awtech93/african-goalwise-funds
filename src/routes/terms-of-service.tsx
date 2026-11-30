import { createFileRoute } from "@tanstack/react-router";
import { LegalDocument } from "@/components/site/LegalDocument";

export const Route = createFileRoute("/terms-of-service")({
  head: () => ({
    meta: [
      { title: "Terms of Service — Alpha Wolf Goals" },
      { name: "description", content: "The terms governing the use of Alpha Wolf Technologies services, including Alpha Wolf Goals." },
      { property: "og:title", content: "Terms of Service — Alpha Wolf Goals" },
      { property: "og:description", content: "The terms governing the use of Alpha Wolf Technologies services, including Alpha Wolf Goals." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
      <LegalDocument
        eyebrow="Legal · Terms"
        title="The rules that keep us honest."
        italicWord="honest"
        lastUpdated="June 14, 2026"
        intro={
          <>
            These Terms govern your access to Alpha Wolf Technologies' Services — our
            websites, mobile apps, APIs and the AI and robotics systems we deploy with
            partners. By using any Service you agree to these Terms. Specific products
            (AWG, credit, insurance, agriculture robotics, defense robotics) may also be
            covered by additional product agreements; where they conflict, the product
            agreement wins.
          </>
        }
        sections={[
          {
            heading: "Who can use Alpha Wolf",
            body: (
              <>
                <p>
                  You must be at least 18 years old, legally able to enter a contract, and
                  permitted to use our Services in your country. Some Services (credit,
                  defense, robotics deployments) require additional licensing, KYC or
                  enterprise contracts before access is granted.
                </p>
              </>
            ),
          },
          {
            heading: "Your account",
            body: (
              <ul>
                <li>Provide accurate information and keep it current.</li>
                <li>Protect your credentials, passkeys and device.</li>
                <li>
                  You are responsible for all activity on your account; tell us
                  immediately at security@awtech.org if you suspect compromise.
                </li>
                <li>
                  We may suspend or close accounts that violate these Terms or applicable
                  law.
                </li>
              </ul>
            ),
          },
          {
            heading: "Acceptable use",
            body: (
              <>
                <p>You will not:</p>
                <ul>
                  <li>Use the Services for fraud, money laundering or sanctions evasion.</li>
                  <li>
                    Attempt to reverse engineer, jailbreak or weaponize any robotics unit,
                    firmware, drone, model weight or API beyond its licensed purpose.
                  </li>
                  <li>Interfere with safety systems, kill‑switches or audit logs.</li>
                  <li>
                    Use our AI outputs to generate disallowed content, including illegal
                    surveillance, harassment or autonomous targeting outside of
                    sanctioned defense operations.
                  </li>
                  <li>Probe, scan or stress‑test our infrastructure without permission.</li>
                </ul>
              </>
            ),
          },
          {
            heading: "Financial services (AWG, credit, insurance)",
            body: (
              <>
                <p>
                  AWG provides goal‑based investing infrastructure powered by AI portfolio
                  generation. Investments carry risk: prices fluctuate, past performance
                  does not guarantee future results, and you may lose value. Credit and
                  insurance decisions are produced by our underwriting models in
                  partnership with licensed institutions; final approval, premium and
                  payout terms remain the partner's responsibility. Where required, you
                  will sign a separate product agreement with the licensed partner before
                  funds move.
                </p>
              </>
            ),
          },
          {
            heading: "Robotics, agriculture and defense deployments",
            body: (
              <p>
                Robotics units, drones and autonomous platforms are licensed (not sold)
                under separate Deployment Agreements that cover operating envelope,
                geographic restrictions, maintenance, firmware updates, indemnities and
                end‑user training. You must operate each unit only within its certified
                envelope and applicable law, including aviation, maritime,
                telecommunications and defense export controls.
              </p>
            ),
          },
          {
            heading: "Intellectual property",
            body: (
              <p>
                Alpha Wolf and its licensors retain all rights in the Services, including
                software, models, weights, firmware, training data, designs, brand assets
                and documentation. We grant you a limited, non‑exclusive, non‑transferable
                license to use the Services for their intended purpose. You retain
                ownership of the content and data you submit, and grant us the license we
                need to operate, secure and improve the Services for you.
              </p>
            ),
          },
          {
            heading: "Beta features and AI outputs",
            body: (
              <p>
                Some features are labeled "beta", "preview" or "research". They are
                provided as‑is and may change or be removed at any time. AI outputs can be
                wrong; you remain responsible for validating any decision based on them,
                particularly for financial, medical, agronomic or safety‑critical use.
              </p>
            ),
          },
          {
            heading: "Fees, payments and refunds",
            body: (
              <p>
                Fees for each Service are disclosed at the point of purchase or in your
                partner contract. Unless required by law or expressly stated, fees are
                non‑refundable. We may change pricing for ongoing subscriptions with at
                least 30 days' notice.
              </p>
            ),
          },
          {
            heading: "Suspension and termination",
            body: (
              <p>
                We may suspend or terminate access immediately if we reasonably believe
                continued access creates legal, security or safety risk, or if you
                materially breach these Terms. You may close your account at any time;
                certain records will be retained as required by financial and aviation
                regulators.
              </p>
            ),
          },
          {
            heading: "Disclaimers",
            body: (
              <p>
                To the maximum extent allowed by law, the Services are provided "as is"
                and "as available", without warranties of any kind — express, implied or
                statutory — including merchantability, fitness for a particular purpose,
                non‑infringement and uninterrupted operation.
              </p>
            ),
          },
          {
            heading: "Limitation of liability",
            body: (
              <p>
                To the maximum extent allowed by law, Alpha Wolf and its affiliates will
                not be liable for indirect, incidental, special, consequential or punitive
                damages, lost profits, lost data or business interruption. Our aggregate
                liability for any claim arising from the Services is capped at the
                greater of (a) the fees you paid us for the affected Service in the 12
                months before the claim and (b) USD 100.
              </p>
            ),
          },
          {
            heading: "Indemnity",
            body: (
              <p>
                You will defend and indemnify Alpha Wolf against claims arising from your
                misuse of the Services, your breach of these Terms or your violation of
                law, except to the extent the claim results from our own gross negligence
                or willful misconduct.
              </p>
            ),
          },
          {
            heading: "Governing law and disputes",
            body: (
              <p>
                These Terms are governed by the laws of the State of Delaware, USA,
                without regard to conflict‑of‑laws rules. Disputes will be resolved by
                confidential arbitration seated in Wilmington, Delaware, except that
                either party may seek injunctive relief in any competent court to protect
                intellectual property or confidential information. Where local consumer
                law gives you stronger rights, those rights prevail.
              </p>
            ),
          },
          {
            heading: "Changes",
            body: (
              <p>
                We may update these Terms. Material changes will be announced at least 14
                days in advance. Continued use after the effective date means you accept
                the updated Terms.
              </p>
            ),
          },
          {
            heading: "Contact",
            body: (
              <p>
                Questions about these Terms? Email{" "}
                <a href="mailto:legal@awtech.org">legal@awtech.org</a>.
              </p>
            ),
          },
        ]}
        contactEmail="legal@awtech.org"
      />
  );
}
