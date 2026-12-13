import type { Metadata } from "next";
import Link from "next/link";
import { SUPPORT_EMAIL } from "@/lib/content/brand";

export const metadata: Metadata = { title: "Billing" };

export default function BillingPage() {
  return (
    <div className="max-w-3xl">
      <p className="eyebrow">Billing</p>
      <h1 className="mt-2 text-[32px] font-medium leading-none">A review, then an active project</h1>
      <p className="mt-4 text-[16px] leading-7">
        The first project review is a fixed fee. Monitoring a project that remains active is a monthly subscription for updated forecasts, shortfall alerts and scenario comparisons.
      </p>
      <p className="mt-3 text-[16px] leading-7">
        Fees are quoted for the project. Write to <a className="underline decoration-mist underline-offset-4" href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>. Card payments are not taken on this website.
      </p>
      <dl className="mt-6 border-t border-mist">
        <div className="grid gap-1 border-b border-mist py-3 md:grid-cols-[12rem_1fr]">
          <dt className="text-[14px] font-medium">Initial review</dt>
          <dd className="text-[15px] leading-6">One project. Records, reconciliation, a cost-to-complete view and recovery comparisons. Fixed fee, quoted for the project.</dd>
        </div>
        <div className="grid gap-1 border-b border-mist py-3 md:grid-cols-[12rem_1fr]">
          <dt className="text-[14px] font-medium">Active project</dt>
          <dd className="text-[15px] leading-6">Monthly, for each project that remains active. Quoted for the project.</dd>
        </div>
      </dl>
      <div className="mt-5 flex flex-wrap gap-4">
        <Link href="/pricing" className="underline decoration-mist underline-offset-4">Pricing basis</Link>
        <Link href="/contact" className="underline decoration-mist underline-offset-4">Contact</Link>
      </div>
    </div>
  );
}
