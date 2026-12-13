import type { Metadata } from "next";
import { LegalLayout } from "@/components/marketing/legal-layout";
import { MarketingFrame, PageIntro } from "@/components/marketing/marketing-frame";
import { BRAND_DOMAIN, BRAND_NAME, SUPPORT_EMAIL } from "@/lib/content/brand";

export const metadata: Metadata = {
  title: "Privacy",
  description: `How ${BRAND_NAME} handles information you enter on ${BRAND_DOMAIN}.`,
};

const sections = [
  {
    id: "scope",
    title: "Scope",
    body: [
      `This notice describes ${BRAND_DOMAIN}, operated as ${BRAND_NAME}. It covers the public pages, the project workspace in your browser, and messages you send to ${SUPPORT_EMAIL}.`,
    ],
  },
  {
    id: "information",
    title: "Information you can enter",
    body: [
      "If you create a project, the name, optional location, currency, optional budget and funding figures, and optional dates are stored in this browser. Scenario notes you add are stored the same way. Clearing the site data in your browser removes them.",
      `The contact form collects your name, email address, subject and message so they can be sent to ${SUPPORT_EMAIL}. When a delivery service is configured, the message is sent to that service and is treated as delivered only if the service accepts it. Otherwise the form opens your email application with the message addressed to ${SUPPORT_EMAIL}, and it is delivered when you send it.`,
    ],
  },
  {
    id: "files",
    title: "Files",
    body: [
      "The document screen can show the name, size and category of a file you select. The file is not transmitted and is not written into application storage. Leaving or refreshing the page clears that list.",
    ],
  },
  {
    id: "use",
    title: "How information is used",
    body: [
      `Project details stored in the browser are used to label the workspace on that device. Contact details are used to reply to you. ${BRAND_NAME} does not sell personal information and does not run advertising or analytics cookies on this site.`,
    ],
  },
  {
    id: "worksheets",
    title: "Worksheets",
    body: [
      "Cost, cash and scenario worksheets calculate from figures you type. They do not read your files, and a blank amount is left unknown rather than treated as zero.",
    ],
  },
  {
    id: "requests",
    title: "Requests",
    body: [
      `To ask about the information described here, write to ${SUPPORT_EMAIL}.`,
    ],
  },
];

export default function PrivacyPage() {
  return (
    <MarketingFrame>
      <PageIntro
        eyebrow="Privacy"
        title="What stays on this device, and what you send by email."
        lede={`Project setup you save remains in your browser. A message reaches ${BRAND_NAME} when it is accepted for delivery to ${SUPPORT_EMAIL}.`}
      />
      <LegalLayout sections={sections} />
    </MarketingFrame>
  );
}
