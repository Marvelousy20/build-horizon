import type { Metadata } from "next";
import { MarketingFrame, PageIntro } from "@/components/marketing/marketing-frame";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = { title: "Pricing" };

const rows = [
  ["Billing basis", "Fixed fee for one project review", "Monthly subscription for each active project"],
  ["Price", "Not yet available", "Not yet available"],
  ["Who it is for", "A developer preparing a funding decision on a live residential project", "The same project while construction and funding are still moving"],
  ["Records", "Budget or BOQ, orders, invoices, payments, progress and funding", "Updates to those records"],
  ["Reconciliation and confirmation", "Included in the planned review", "Included while the project is active"],
  ["Cost to complete and cash runway", "Included in the planned review", "Updated in the planned subscription"],
  ["Recovery scenarios", "Compared in the planned review", "Further comparisons while the project is active"],
  ["Shortfall alerts", "Not the purpose of the first review", "Planned as part of active monitoring"],
  ["Checkout", "Not available", "Not available"],
];

export default function PricingPage() {
  return (
    <MarketingFrame>
      <PageIntro
        eyebrow="Pricing"
        title="A review first. A subscription only while the project is active."
        lede="The commercial model is a fixed fee for the first project review, then a monthly subscription per active project for updated forecasts, alerts and scenario comparisons. No price has been approved, and this website cannot take payment."
      />
      <div className="mx-auto max-w-[1320px] px-5 py-8 md:px-8 xl:px-14">
        <p className="mb-3 text-[13px] text-steel">The table scrolls horizontally when the columns do not fit.</p>
        <div className="table-scroll">
          <table>
            <caption className="sr-only">Planned inclusions for the initial review and the monthly active-project subscription. Prices are not available.</caption>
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
