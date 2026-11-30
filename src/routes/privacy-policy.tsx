import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";
import { SITE } from "@/components/site/config";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Alpha Wolf Goals" },
      { name: "description", content: "How Alpha Wolf Technologies Inc. collects, uses and protects personal data for the Alpha Wolf Goals service." },
      { property: "og:title", content: "Privacy Policy — Alpha Wolf Goals" },
      { property: "og:description", content: "How Alpha Wolf Technologies Inc. collects, uses and protects personal data for the Alpha Wolf Goals service." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <LegalPage title="Privacy Policy" updated="November 30, 2026">
      <p>This Privacy Policy explains how Alpha Wolf Technologies Inc. ("we", "us"), a licensed investment advisor, handles personal data when you use Alpha Wolf Goals, our wealth management service, through our website, mobile apps and web portal.</p>
      <h2>Data we collect</h2>
      <ul><li>Identity and contact details, such as name, date of birth, ID documents, address, phone and email.</li><li>Know-your-customer (KYC) and suitability information, including income, investment experience, goals and risk profile.</li><li>Transaction and account data, including investments, contributions and redemptions.</li><li>Technical data such as device, app usage and cookies.</li></ul>
      <h2>How we use it</h2>
      <ul><li>To open and manage your account and verify your identity.</li><li>To assess suitability and provide investment advice, including through TIM, our AI wealth advisor.</li><li>To process transactions with licensed asset management companies and independent custodians.</li><li>To meet legal, regulatory, anti-money-laundering and reporting obligations.</li><li>To improve and secure our services.</li></ul>
      <h2>Sharing</h2>
      <p>We share data only as needed with licensed asset management companies, custodians, identity verification and payment providers, regulators and authorities where required by law. We do not sell your personal data.</p>
      <h2>Security and retention</h2>
      <p>We use encryption, access controls and monitoring to protect your data and retain it for as long as required by law and regulation applicable to investment advisors.</p>
      <h2>Your rights</h2>
      <p>Subject to applicable law, you may request access to, correction of, or deletion of your data, and object to certain processing.</p>
      <h2>Contact</h2>
      <p>Questions about this document can be sent to <a className="font-semibold text-primary" href={`mailto:${SITE.email}`}>{SITE.email}</a>, by phone at {SITE.phone}, or by post to Alpha Wolf Technologies Inc., {SITE.address}.</p>
    </LegalPage>
  );
}
