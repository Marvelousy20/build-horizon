import type { Metadata } from "next";
import { EvidenceDiagram } from "@/components/marketing/diagrams";
import { MarketingFrame, PageIntro } from "@/components/marketing/marketing-frame";
import { FramePhoto } from "@/components/marketing/photos";

export const metadata: Metadata = { title: "How it works" };

const steps = [
  ["01", "Bring the records together", "A review starts from the approved budget or bill of quantities, purchase orders, invoices, payments, progress reports and funding records."],
  ["02", "Reconcile the sources", "The same obligation is not added once as a commitment, again as an invoice and a third time as a payment. Conflicts, duplicates, currency differences, tax or retention ambiguities, scope changes and missing evidence are flagged."],
  ["03", "Confirm what is known", "A developer, quantity surveyor, project manager or accountant confirms, corrects or rejects a line. The original reading stays beside the correction."],
  ["04", "Forecast the finish", "The forecast separates paid cost, remaining commitments, uncommitted work and contingency, then sets that against available funding and the monthly cash balance."],
  ["05", "Compare recovery options", "Additional funding, a supplier deferral and an eligible scope deferral are compared on total cost, near-term cash and the completion date as separate measures. The comparison does not recommend an action or decide that a deferral is possible."],
];

export default function HowItWorksPage() {
  return (
    <MarketingFrame>
      <PageIntro
        eyebrow="Method"
        title="From scattered records to a funding decision."
        lede="Five steps sit between the site file and a decision about the money still required to finish."
      />
      <div className="mx-auto grid max-w-[1320px] lg:grid-cols-12">
        <ol className="lg:col-span-7">
          {steps.map(([number, title, body]) => (
            <li key={number} className="grid grid-cols-[3.5rem_1fr] gap-3 border-b border-mist px-5 py-6 md:px-8 xl:px-14">
              <span className="font-mono text-[13px] text-rust">{number}</span>
              <div>
                <h2 className="text-[28px] leading-tight">{title}</h2>
                <p className="mt-2 text-[16px] leading-7">{body}</p>
              </div>
            </li>
          ))}
        </ol>
        <aside className="border-b border-mist lg:col-span-5 lg:border-b-0 lg:border-l">
          <div className="px-5 py-6 md:px-8">
            <FramePhoto />
          </div>
          <EvidenceDiagram />
        </aside>
      </div>
    </MarketingFrame>
  );
}
