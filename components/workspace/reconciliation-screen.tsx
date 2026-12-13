"use client";

import { useState } from "react";
import { ScreenHeader } from "@/components/workspace/project-gate";
import type { ReconciliationMatchStatus } from "@/lib/domain/types";

const filters: { id: ReconciliationMatchStatus | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "matched", label: "Matched" },
  { id: "unmatched", label: "Unmatched" },
  { id: "conflicting", label: "Conflicting" },
  { id: "missing", label: "Missing" },
  { id: "confirmed", label: "Confirmed" },
];

export function ReconciliationScreenBody() {
  const [filter, setFilter] = useState<(typeof filters)[number]["id"]>("all");
  const active = filters.find((item) => item.id === filter)?.label ?? "All";

  return (
    <div>
      <ScreenHeader
        title="Reconciliation"
        lede="Budget lines sit beside the orders, invoices, payments and progress evidence that belong to them."
      />
      <div role="tablist" aria-label="Record filter" className="flex flex-wrap gap-2">
        {filters.map((item) => (
          <button key={item.id} type="button" role="tab" aria-selected={filter === item.id} className={`min-h-11 border px-3 text-[14px] ${filter === item.id ? "border-petrol bg-petrol text-chalk" : "border-mist bg-paper"}`} onClick={() => setFilter(item.id)}>
            {item.label}
          </button>
        ))}
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,1.4fr)_minmax(16rem,0.8fr)]">
        <div className="table-scroll max-h-[28rem]">
          <table>
            <caption className="px-3 py-2 text-left text-[13px] text-steel">
              {active} records. The table scrolls if the columns do not fit. Source references appear only when a future service supplies them.
            </caption>
            <thead>
              <tr>
                <th scope="col">Budget line</th>
                <th scope="col">Order</th>
                <th scope="col">Invoice</th>
                <th scope="col">Payment</th>
                <th scope="col">Progress</th>
                <th scope="col">Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan={6}>
                  No {filter === "all" ? "" : `${active.toLowerCase()} `}lines are listed for this project.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <aside className="border border-mist bg-paper p-4">
          <h2 className="text-[18px] font-medium">What a reviewed line holds</h2>
          <p className="mt-2 text-[14px] leading-6">The budget item, the related order, invoice, payment and progress note, and whether those sources agree. A correction keeps the original reading beside it.</p>
        </aside>
      </div>
      <section className="mt-6 border-t border-mist pt-4">
        <h2 className="text-[18px] font-medium">Review rules</h2>
        <p className="mt-2 max-w-3xl text-[14px] leading-6 text-steel">These distinctions keep one piece of work from being counted more than once.</p>
        <dl className="mt-3 border-t border-mist">
          {[
            ["Commitment", "An obligation that has not yet been paid. It is not added again when the invoice or the payment arrives."],
            ["Invoice", "An amount billed against an obligation. It is not the same as cash leaving the account."],
            ["Payment", "Cash that has left. It is not evidence of physical progress on its own."],
            ["Flags", "Duplicates, currency differences, tax or retention ambiguities, scope changes and missing evidence are meant to be flagged rather than resolved silently."],
          ].map(([term, body]) => (
            <div key={term} className="grid gap-1 border-b border-mist py-3 md:grid-cols-[11rem_1fr]">
              <dt className="text-[14px] font-medium">{term}</dt>
              <dd className="text-[14px] leading-6">{body}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
