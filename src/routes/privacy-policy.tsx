import { createFileRoute } from "@tanstack/react-router";
import { LegalDocument } from "@/components/site/LegalDocument";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Alpha Wolf Goals" },
      { name: "description", content: "How Alpha Wolf Technologies collects, uses and protects your data." },
      { property: "og:title", content: "Privacy Policy — Alpha Wolf Goals" },
      { property: "og:description", content: "How Alpha Wolf Technologies collects, uses and protects your data." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
      <LegalDocument
        eyebrow="Legal · Privacy"
        title="Your data, treated with care."
        italicWord="care"
        lastUpdated="June 14, 2026"
        intro={
          <>
            Alpha Wolf Technologies builds AI and robotics systems that handle sensitive
            information — money, identity, biometrics, location, sensor telemetry, and
            mission‑critical operational data. This Privacy Policy explains what we
            collect, why we collect it, and the boundaries we put around it across all of
            our products: Alpha Wolf Goals (AWG), our credit underwriting
            infrastructure, insurance telematics, agriculture AI‑robotics, and defense
            AI‑robotics platforms.
          </>
        }
        sections={[
          {
            heading: "Who we are",
            body: (
              <>
                <p>
                  Alpha Wolf Technologies Inc. ("Alpha Wolf", "we", "our", "us") is the
                  company behind a portfolio of AI and robotics products designed for
                  Africa and the global frontier. References to "Services" include our
                  websites (alphawolfgoals.com, awtech.org and partner subdomains), our
                  mobile applications, our embedded software running on connected
                  devices and robotics units, and the APIs we expose to partners.
                </p>
              </>
            ),
          },
          {
            heading: "Information we collect",
            body: (
              <>
                <p>
                  We only collect information that is necessary to deliver, secure, and
                  improve a specific Service. Categories include:
                </p>
                <ul>
                  <li>
                    <strong>Identity & KYC</strong> — name, date of birth, government ID,
                    selfie, address and tax identifiers when required by financial
                    regulation (AWG, credit, insurance).
                  </li>
                  <li>
                    <strong>Financial data</strong> — wallet balances, goal contributions,
                    portfolio allocations, transactions, loan history, repayment behavior
                    and bank/mobile‑money credentials shared by you.
                  </li>
                  <li>
                    <strong>Telematics & sensor data</strong> — vehicle, asset, fleet,
                    drone or agricultural equipment telemetry (GPS, speed, vibration,
                    moisture, imagery) used for insurance pricing, claims and operational
                    intelligence.
                  </li>
                  <li>
                    <strong>Robotics operational data</strong> — task logs, environmental
                    perception data, mission parameters and safety events recorded by
                    fielded robots and drones.
                  </li>
                  <li>
                    <strong>Device & usage data</strong> — device identifiers, IP
                    addresses, browser type, app interaction events and crash diagnostics.
                  </li>
                  <li>
                    <strong>Support & communications</strong> — messages you send us, demo
                    requests and recordings made with your consent.
                  </li>
                </ul>
              </>
            ),
          },
          {
            heading: "How we use information",
            body: (
              <>
                <ul>
                  <li>To operate and secure the Services you have requested.</li>
                  <li>
                    To underwrite credit, price insurance and personalize investment goals
                    using our AI models.
                  </li>
                  <li>
                    To enable robotics units and autonomous systems to perform the tasks
                    you or your organization have authorized.
                  </li>
                  <li>
                    To meet legal, regulatory, audit, anti‑money‑laundering and
                    counter‑terrorism obligations.
                  </li>
                  <li>
                    To improve model accuracy, safety performance and product quality —
                    using aggregated or de‑identified data where possible.
                  </li>
                  <li>
                    To communicate with you about your account, transactions, safety
                    incidents and material product changes.
                  </li>
                </ul>
              </>
            ),
          },
          {
            heading: "AI, automation and model training",
            body: (
              <>
                <p>
                  Many of our products use machine learning. We do not sell your personal
                  data, and we do not use the contents of your private financial accounts,
                  KYC documents or biometric identifiers to train general‑purpose foundation
                  models. Model training is scoped to the specific purpose you onboarded
                  for — for example, credit scoring models train on credit signals, not on
                  insurance telematics, and vice versa. Where feasible, we train on
                  aggregated or synthetic data.
                </p>
                <p>
                  When an automated decision (such as a credit decline or an insurance
                  premium) has a significant effect on you, you may request a human
                  review.
                </p>
              </>
            ),
          },
          {
            heading: "Robotics, drones and defense systems",
            body: (
              <>
                <p>
                  Our agriculture and defense robotics platforms operate under strict
                  controls. Mission data, perception data and weapon‑system telemetry (where
                  applicable) are processed only for the operator that deployed the unit
                  and the regulator with lawful oversight. Defense deployments are governed
                  by separate written agreements that override these public terms where
                  there is conflict.
                </p>
              </>
            ),
          },
          {
            heading: "How we share information",
            body: (
              <>
                <p>We share information only with:</p>
                <ul>
                  <li>
                    <strong>Financial institution partners</strong> who deliver products to
                    you under our white‑label infrastructure.
                  </li>
                  <li>
                    <strong>Regulated processors</strong> for payments, custody,
                    fund administration, identity verification and cloud hosting.
                  </li>
                  <li>
                    <strong>Insurance underwriters and reinsurers</strong> for pricing,
                    claims and fraud prevention.
                  </li>
                  <li>
                    <strong>Authorities</strong> when required by law, court order or
                    legitimate regulatory request.
                  </li>
                  <li>
                    <strong>Acquirers</strong> in the event of a merger, acquisition or
                    restructuring, subject to equivalent protections.
                  </li>
                </ul>
                <p>We never sell your personal data to advertisers or data brokers.</p>
              </>
            ),
          },
          {
            heading: "Security",
            body: (
              <p>
                We apply encryption in transit and at rest, hardware‑backed key
                management, role‑based access control, network segmentation between
                product lines, continuous monitoring, and independent penetration testing.
                Our robotics units use signed firmware, secure boot and authenticated
                command channels. No system is perfect — if we ever discover a breach
                affecting you, we will notify you and the relevant authority without undue
                delay.
              </p>
            ),
          },
          {
            heading: "Retention",
            body: (
              <p>
                We keep data only for as long as needed to deliver the Service, meet
                regulatory obligations (typically up to 10 years for financial records),
                resolve disputes and enforce our agreements. Telematics and robotics
                operational logs are minimized after their analytical purpose is complete.
              </p>
            ),
          },
          {
            heading: "Your rights",
            body: (
              <>
                <p>Depending on where you live, you may have the right to:</p>
                <ul>
                  <li>Access the personal data we hold about you.</li>
                  <li>Request correction of inaccurate data.</li>
                  <li>
                    Request deletion, subject to legal retention requirements.
                  </li>
                  <li>Object to or restrict certain processing.</li>
                  <li>Receive a portable copy of your data.</li>
                  <li>Withdraw consent at any time.</li>
                  <li>Lodge a complaint with your local data protection authority.</li>
                </ul>
                <p>Submit any request to privacy@awtech.org.</p>
              </>
            ),
          },
          {
            heading: "International transfers",
            body: (
              <p>
                Our infrastructure spans multiple regions across Africa and the rest of
                the world. When we transfer personal data across borders, we rely on
                appropriate safeguards including standard contractual clauses and
                in‑country data residency where regulators require it.
              </p>
            ),
          },
          {
            heading: "Children",
            body: (
              <p>
                Our Services are not directed to children under 18. Where a parent or
                guardian opens an AWG goal on behalf of a minor, the account is operated
                by the adult and the minor's data is processed only as part of that goal.
              </p>
            ),
          },
          {
            heading: "Changes to this Policy",
            body: (
              <p>
                We may update this Policy as our products evolve. Material changes will be
                announced in‑app and by email at least 14 days before they take effect.
              </p>
            ),
          },
          {
            heading: "Contact",
            body: (
              <p>
                Alpha Wolf Technologies Inc. — Data Protection Office. Email{" "}
                <a href="mailto:privacy@awtech.org">privacy@awtech.org</a>. Postal address
                available on request.
              </p>
            ),
          },
        ]}
        contactEmail="privacy@awtech.org"
      />
  );
}
