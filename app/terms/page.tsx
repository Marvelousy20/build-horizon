import type { Metadata } from "next";
import { LegalLayout } from "@/components/marketing/legal-layout";
import { MarketingFrame, PageIntro } from "@/components/marketing/marketing-frame";
import { BRAND_DOMAIN, BRAND_NAME, SUPPORT_EMAIL } from "@/lib/content/brand";

export const metadata: Metadata = {
  title: "Terms",
  description: `Terms for using ${BRAND_NAME} at ${BRAND_DOMAIN}.`,
};

const sections = [
  {
    id: "use",
    title: "Use of the site",
    body: [
      `You may use ${BRAND_DOMAIN} to understand remaining construction cost, funding runway and recovery options, and to keep project setup in your browser. An engagement for a reviewed forecast is arranged with ${BRAND_NAME} by email.`,
    ],
  },
  {
    id: "advice",
    title: "No professional advice",
    body: [
      "Nothing on the site is quantity-surveying, accounting, tax, legal or lending advice. A worksheet result is arithmetic on assumptions you entered. It does not replace the people responsible for the project.",
    ],
  },
  {
    id: "calculator",
    title: "Worksheet limits",
    body: [
      "Blank amounts stay unknown. The worksheets do not convert currencies, split retentions or taxes, or infer progress from payments. A funding gap is not a cost overrun. Missing inputs block the outputs that depend on them.",
    ],
  },
  {
    id: "safety",
    title: "Safety-critical work",
    body: [
      "Do not use a scenario comparison to justify deferring safety-critical or legally required work. The worksheet does not know whether a delay is feasible, lawful or safe, and it will not decide that for you.",
    ],
  },
  {
    id: "records",
    title: "Records and payment",
    body: [
      `Files you select on the document screen are not transmitted. The website does not take card payments. Fees are quoted for the project and agreed in correspondence with ${SUPPORT_EMAIL}.`,
    ],
  },
  {
    id: "conduct",
    title: "Acceptable use",
    body: [
      "Do not submit credentials, payment card numbers or records you are not willing to send by email. Do not treat a worksheet as authority for a payment, a variation or a completion certificate.",
    ],
  },
  {
    id: "warranty",
    title: "Figures follow the inputs",
    body: [
      `${BRAND_NAME} does not warrant that a worksheet matches the physical works, the contract or a lender's requirements. If the assumptions are wrong, the result is wrong. A reviewed forecast is a separate piece of work.`,
    ],
  },
  {
    id: "contact",
    title: "Contact",
    body: [
      `Questions about these terms go to ${SUPPORT_EMAIL}.`,
    ],
  },
];

export default function TermsPage() {
  return (
    <MarketingFrame>
      <PageIntro
        eyebrow="Terms"
        title="How to use the site, and what a worksheet is allowed to decide."
        lede="Use the pages and the workspace to examine remaining cost, cash timing and recovery options. Do not treat a worksheet as a payment instruction or a reason to delay required work."
      />
      <LegalLayout sections={sections} />
    </MarketingFrame>
  );
}
