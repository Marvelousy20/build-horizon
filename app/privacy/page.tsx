import type { Metadata } from "next";
import { LegalLayout } from "@/components/marketing/legal-layout";
import { MarketingFrame, PageIntro } from "@/components/marketing/marketing-frame";

export const metadata: Metadata = { title: "Privacy" };

const sections = [
  {
    id: "status",
    title: "Status of this notice",
    body: [
      "This notice describes the frontend preview you are using. It is not a production privacy policy, and it has not been through legal review. It does not create a customer relationship or claim a certification.",
    ],
  },
  {
    id: "what-this-is",
    title: "What this website is",
    body: [
      "BuildHorizon is a preview of a construction financial product. The pages explain remaining cost, funding runway and recovery comparisons. Accounts, document processing, forecasting services and payments are not connected.",
    ],
  },
  {
    id: "information",
    title: "Information you can enter",
    body: [
      "If you create a project, the name, optional location, currency, optional budget and funding figures, and optional dates are stored in local storage in this browser. Scenario notes you add are stored the same way.",
      "The contact form accepts a name, email, subject and message in the page only long enough to validate them. Submission is unavailable, so that message is not sent and is not stored by the site.",
    ],
  },
  {
    id: "files",
    title: "Files",
    body: [
      "The document screen can show the name, size and category of a file you select. The file is not uploaded, not parsed and not written into application storage. Refreshing or leaving the page clears that list. Do not select confidential records in this preview.",
    ],
  },
  {
    id: "not-collected",
    title: "What this preview does not do",
    body: [
      "It does not create an account, run a payment, or operate a document or forecast service. It does not set a tracking cookie for analytics, because no analytics tool is included. It does not claim a security certification, a hosting region or a retention schedule for a server that is not in use.",
    ],
  },
  {
    id: "future",
    title: "Intended later processing",
    body: [
      "A future service would need to store project records in order to reconcile them and produce forecasts. That processing is not active. A production notice would have to name the controller, the purposes, the recipients, the retention period and the rights available to you. Those details are not invented here.",
    ],
  },
  {
    id: "contact",
    title: "Requests",
    body: [
      "Privacy requests cannot be received through this website until a contact endpoint exists. The contact page explains that limitation.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <MarketingFrame>
      <PageIntro
        eyebrow="Privacy"
        title="What this preview holds, and what it does not."
        lede="Read this as a description of the current website. It is not counsel-reviewed production policy."
      />
      <LegalLayout sections={sections} />
    </MarketingFrame>
  );
}
