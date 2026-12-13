import type { Metadata } from "next";
import { MarketingFrame, PageIntro } from "@/components/marketing/marketing-frame";
import { ButtonLink } from "@/components/ui/button";
import { SUPPORT_EMAIL } from "@/lib/content/brand";

export const metadata: Metadata = {
  title: "Pricing",
  description: `A fixed fee for a first project review, then a monthly subscription for each active project. Fees are quoted for the project. Write to ${SUPPORT_EMAIL}.`,
};

const rows = [
  ["Billing basis", "Fixed fee for one project review", "Monthly subscription for each active project"],
  ["Fee", "Quoted for the project", "Quoted for the project"],
  ["Who it is for", "A developer preparing a funding decision on a live residential project", "The same project while construction and funding are still moving"],
  ["Records", "Budget or BOQ, orders, invoices, payments, progress and funding", "Updates to those records"],
  ["Reconciliation and confirmation", "Included in the review", "Included while the project is active"],
  ["Cost to complete and cash runway", "Included in the review", "Updated while the project is active"],
  ["Recovery scenarios", "Compared in the review", "Further comparisons while the project is active"],
  ["Shortfall alerts", "The baseline is set in the review", "Issued while the project is monitored"],
];

export default function PricingPage() {
  return (
    <MarketingFrame>
      <PageIntro
        eyebrow="Pricing"
        title="A review first. A subscription only while the project is active."
        lede={`The commercial model is a fixed fee for the first project review, then a monthly subscription per active project for updated forecasts, alerts and scenario comparisons. Fees are quoted for the project. Write to ${SUPPORT_EMAIL}. Card payments are not taken on this website.`}
      />
      <div className="mx-auto max-w-[1320px] px-5 py-8 md:px-8 xl:px-14">
        <p className="mb-3 text-[13px] text-steel">The table scrolls horizontally when the columns do not fit.</p>
        <div className="table-scroll">
          <table>
            <caption className="sr-only">Inclusions for the initial review and the monthly active-project subscription. Fees are quoted for the project.</caption>
            <thead>
              <tr>
                <th scope="col"> </th>
                <th scope="col">Initial project review</th>
                <th scope="col">Monthly active project</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(([label, review, monthly]) => (
                <tr key={label}>
                  <th scope="row" className="font-sans font-medium normal-case tracking-normal">{label}</th>
                  <td>{review}</td>
                  <td>{monthly}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <ButtonLink href="/contact" variant="outline">Contact</ButtonLink>
          <ButtonLink href="/app" variant="quiet">Explore the workspace</ButtonLink>
        </div>
      </div>
    </MarketingFrame>
  );
}
