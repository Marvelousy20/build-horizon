import type { Metadata } from "next";
import Link from "next/link";
import { billingGateway } from "@/lib/gateways/preview-gateways";

export const metadata: Metadata = { title: "Billing" };

export default function BillingPage() {
  const billing = billingGateway.describe();
  return (
    <div className="max-w-3xl">
      <p className="eyebrow">Billing</p>
      <h1 className="mt-2 text-[32px] font-medium leading-none">No invoice and no checkout</h1>
      <p className="mt-4 text-[16px] leading-7">
        The intended commercial model is a fixed fee for a first project review, then a monthly subscription for each active project. The subscription is meant to cover updated forecasts, shortfall alerts and scenario comparisons.
      </p>
      <p className="mt-3 text-[16px] leading-7">Prices have not been approved. {billing.reason} This page will not show a mock invoice or a successful payment.</p>
      <dl className="mt-6 border-t border-mist">
        <div className="grid gap-1 border-b border-mist py-3 md:grid-cols-[12rem_1fr]">
          <dt className="text-[14px] font-medium">Initial review</dt>
          <dd className="text-[15px] leading-6">One project. Records, reconciliation, a cost-to-complete view and recovery comparisons. Fixed fee, price not yet available.</dd>
        </div>
        <div className="grid gap-1 border-b border-mist py-3 md:grid-cols-[12rem_1fr]">
          <dt className="text-[14px] font-medium">Active project</dt>
          <dd className="text-[15px] leading-6">Monthly, per project that remains active. Price not yet available.</dd>
        </div>
        <div className="grid gap-1 border-b border-mist py-3 md:grid-cols-[12rem_1fr]">
          <dt className="text-[14px] font-medium">Checkout</dt>
          <dd className="text-[15px] leading-6">Unavailable.</dd>
        </div>
      </dl>
      <div className="mt-5 flex flex-wrap gap-4">
        <Link href="/pricing" className="underline decoration-mist underline-offset-4">Pricing basis</Link>
        <Link href="/contact" className="underline decoration-mist underline-offset-4">Contact</Link>
      </div>
    </div>
  );
}
