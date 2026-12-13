import type { Metadata } from "next";
import { CostCashDiagram } from "@/components/marketing/diagrams";
import { MarketingFrame, PageIntro } from "@/components/marketing/marketing-frame";

export const metadata: Metadata = { title: "Features" };

const features = [
  {
    eyebrow: "Reconciliation",
    title: "Source-linked, not a second ledger.",
    body: "Each figure points back to a document, a version and a page, sheet or row. A reviewer can confirm or correct it without losing the original.",
    visual: <RuleList items={[["Matched", "The sources agree and a reviewer can confirm them."], ["Unmatched", "A line has no counterpart yet."], ["Conflicting", "Two sources disagree."], ["Missing", "Evidence the review expected is absent."]]} />,
  },
  {
    eyebrow: "Commitments",
    title: "An order is not an invoice, and an invoice is not a payment.",
    body: "Commitments are obligations not yet paid. Invoices are amounts billed. Payments are cash that has left. Progress is physical evidence, not something inferred from the bank. Keeping them apart is how double counting is avoided.",
    visual: <RuleList items={[["Commitment", "Contracted, still unpaid."], ["Invoice", "Billed against that obligation."], ["Payment", "Cash already settled."], ["Progress", "What the site report says was built."]]} />,
  },
  {
    eyebrow: "Cost to complete",
    title: "Remaining cost is the work still ahead.",
    body: "It adds unpaid commitments, estimated uncommitted work and remaining contingency, provided those amounts do not describe the same work. Estimated final cost then adds paid-to-date. A missing input blocks the result.",
    visual: <Formula />,
  },
  {
    eyebrow: "Cash runway",
    title: "Timing can break a project that is still inside its budget.",
    body: "Closing cash for a month is opening cash plus inflows minus planned outflows. The first negative month is the shortfall. The funding gap is the deepest deficit in the horizon, and it is not the cost overrun.",
    visual: <CostCashDiagram />,
  },
  {
    eyebrow: "Forecast changes",
    title: "A movement should name the driver.",
    body: "The movement between two forecast versions is attributed to a cause: a new commitment, a scope change, a funding receipt or a correction.",
    visual: <RuleList items={[["New commitment", "A contract that was not in the earlier version."], ["Scope change", "Work added or removed, with the cost effect entered."], ["Funding receipt", "Cash in, kept apart from construction cost."], ["Correction", "A reviewed change to an earlier reading."]]} />,
  },
  {
    eyebrow: "Recovery",
    title: "Three options, three different effects.",
    body: "New funding changes liquidity. A supplier deferral changes when cash leaves and may add cost if the supplier charges for it. A scope deferral can change both timing and final cost, and it is not a suggestion to delay safety-critical or legally required work.",
    visual: <RuleList items={[["Additional funding", "Cash improves. Cost changes only if you enter fees or a revision."], ["Supplier deferral", "Outflows move. Feasibility is not checked."], ["Scope deferral", "Timing and, if you enter it, cost and schedule."]]} />,
  },
];

export default function FeaturesPage() {
  return (
    <MarketingFrame>
      <PageIntro
        eyebrow="Capabilities"
        title="The measures a funding decision actually needs."
        lede="Remaining cost, cash timing and recovery options, kept as separate measures so a funding decision can see which one moved."
      />
      {features.map((feature, index) => (
        <section key={feature.title} className="border-b border-mist">
          <div className="mx-auto grid max-w-[1320px] lg:grid-cols-12">
            <div className={`px-5 py-8 md:px-8 lg:col-span-6 lg:py-10 xl:px-14 ${index % 2 === 1 ? "lg:col-start-7" : ""}`}>
              <p className="eyebrow">{feature.eyebrow}</p>
              <h2 className="section-title mt-3">{feature.title}</h2>
              <p className="mt-4 text-[16px] leading-7">{feature.body}</p>
            </div>
            <div className={`border-t border-mist lg:col-span-6 lg:border-t-0 ${index % 2 === 1 ? "lg:col-start-1 lg:row-start-1 lg:border-r" : "lg:border-l"}`}>
              {feature.visual}
            </div>
          </div>
        </section>
      ))}
    </MarketingFrame>
  );
}

function RuleList({ items }: { items: string[][] }) {
  return (
    <ul className="h-full bg-paper">
      {items.map(([title, body]) => (
        <li key={title} className="grid gap-1 border-b border-mist px-5 py-4 last:border-b-0 md:grid-cols-[11rem_1fr] md:px-6">
          <span className="text-[15px] font-medium">{title}</span>
          <span className="text-[14px] leading-6 text-steel">{body}</span>
        </li>
      ))}
    </ul>
  );
}

function Formula() {
  const lines = [
    ["Remaining cost", "Unpaid commitments + uncommitted work + contingency"],
    ["Estimated final cost", "Paid to date + remaining cost"],
    ["Funding gap", "Largest negative closing balance in the modeled months"],
  ];
  return (
    <ul className="h-full bg-paper">
      {lines.map(([title, body]) => (
        <li key={title} className="border-b border-mist px-5 py-5 last:border-b-0">
          <p className="text-[14px] text-steel">{title}</p>
          <p className="nums mt-1 text-[16px]">{body}</p>
        </li>
      ))}
    </ul>
  );
}
