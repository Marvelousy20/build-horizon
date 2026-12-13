import type { Metadata } from "next";
import { LegalLayout } from "@/components/marketing/legal-layout";
import { MarketingFrame, PageIntro } from "@/components/marketing/marketing-frame";

export const metadata: Metadata = { title: "Terms" };

const sections = [
  {
    id: "status",
    title: "Status of these terms",
    body: [
      "These terms describe a frontend preview. They are not a commercial contract, they do not set a governing law, and they have not been through legal review. Production terms, including liability limits and payment terms, are not in force.",
    ],
  },
  {
    id: "purpose",
    title: "Purpose of the preview",
    body: [
      "You may use the pages to understand the intended product and to try the local workspace. The workspace is not a secure production system. Do not rely on it for a funding decision, a drawdown or a report to a lender.",
    ],
  },
  {
    id: "advice",
    title: "No professional advice",
    body: [
      "Nothing here is quantity-surveying, accounting, tax, legal or lending advice. A calculator result is arithmetic on assumptions you entered. It does not replace the people responsible for the project.",
    ],
  },
  {
    id: "calculator",
    title: "Calculator limits",
    body: [
      "Blank amounts stay unknown. The preview does not convert currencies, split retentions or taxes, or infer progress from payments. A funding gap is not a cost overrun. Missing inputs block the outputs that depend on them.",
    ],
  },
  {
    id: "safety",
    title: "Safety-critical work",
    body: [
      "Do not use the scenario comparison to justify deferring safety-critical or legally required work. The calculator does not know whether a delay is feasible, lawful or safe, and it will not decide that for you.",
    ],
  },
  {
    id: "no-service",
    title: "No accounts, uploads or payments",
    body: [
      "There is no login, no checkout and no document upload. Selecting a file does not transmit it. A contact message is not delivered. No service level or uptime is offered.",
    ],
  },
  {
    id: "use",
    title: "Acceptable use",
    body: [
      "Do not enter confidential client records, credentials or payment instruments. Do not attempt to treat the preview as an authority for a payment, a variation or a completion certificate.",
    ],
  },
  {
    id: "warranty",
    title: "No warranty",
    body: [
      "The preview is provided for explanation and local experimentation. Figures can be wrong if the assumptions are wrong. No accuracy, completeness or fitness for a particular project is warranted.",
    ],
  },
];

export default function TermsPage() {
  return (
    <MarketingFrame>
      <PageIntro
        eyebrow="Terms"
        title="Rules for a preview, not a contract to buy a forecast."
        lede="Use the site to understand the product. Do not use it as the basis for funding, payment or a decision to delay required work."
      />
      <LegalLayout sections={sections} />
    </MarketingFrame>
  );
}
