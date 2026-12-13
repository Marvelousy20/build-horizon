"use client";

import Link from "next/link";
import { use, type ReactNode } from "react";
import { useProjects } from "@/components/workspace/project-context";
import type { Project } from "@/lib/domain/types";
import { formatIsoDate, formatMinor } from "@/lib/finance/model";

export function ProjectGate({ params, children }: { params: Promise<{ id: string }>; children: (project: Project) => ReactNode }) {
  const { id } = use(params);
  const store = useProjects();
  if (!store.ready) return <p>Checking projects stored in this browser.</p>;
  const project = store.projects.find((item) => item.id === id);
  if (!project) {
    return (
      <div className="max-w-xl">
        <h1 className="text-[32px] font-medium leading-none">Project not stored here</h1>
        <p className="mt-3 text-[15px] leading-6">No project with this address is stored in this browser. Creating one does not recover a server record, because none exists.</p>
        <div className="mt-4 flex flex-wrap gap-4">
          <Link href="/app" className="underline decoration-mist underline-offset-4">All projects</Link>
          <Link href="/app/projects/new" className="underline decoration-mist underline-offset-4">New project</Link>
        </div>
      </div>
    );
  }
  return children(project);
}

export function ScreenHeader({ title, lede }: { title: string; lede?: string }) {
  return (
    <header className="mb-5 border-b border-mist pb-4">
      <h1 className="text-[32px] font-medium leading-none tracking-tight">{title}</h1>
      {lede ? <p className="mt-3 max-w-3xl text-[15px] leading-6 text-steel">{lede}</p> : null}
    </header>
  );
}

export function MetricStrip({ items }: { items: MetricItem[] }) {
  return (
    <div className="metric-strip">
      {items.map((item) => (
        <div key={item.label}>
          <p className="text-[12px] uppercase tracking-[0.08em] text-steel">{item.label}</p>
          <p className="nums mt-2 text-[18px] leading-tight">{item.value}</p>
          <p className="mt-2 text-[12px] leading-5 text-steel">{item.basis}</p>
          <p className="text-[12px] leading-5 text-steel">As of {item.asOf}</p>
        </div>
      ))}
    </div>
  );
}

export interface MetricItem {
  label: string;
  value: string;
  basis: string;
  asOf: string;
}

export function setupMetrics(project: Project): MetricItem[] {
  const asOf = project.reportingDate ? formatIsoDate(project.reportingDate) ?? "Not available" : "No reporting date entered";
  return [
    moneyMetric("Approved budget", project.approvedBudgetMinor, project.currency, "Entered in project setup on this device.", asOf, "No approved budget was entered."),
    moneyMetric("Available funding", project.availableFundingMinor, project.currency, "Entered in project setup on this device. Not a forecast of receipts.", asOf, "No available funding figure was entered."),
  ];
}

export function serviceMetrics(asOf: string): MetricItem[] {
  const reason = "Not available";
  const basis = "The forecast service is not connected, so this figure has no source.";
  return [
    "Paid to date",
    "Unpaid commitments",
    "Uncommitted work",
    "Contingency",
    "Estimated final cost",
    "Cost variance",
    "Remaining cash requirement",
    "Projected funding gap",
  ].map((label) => ({ label, value: reason, basis, asOf }));
}

function moneyMetric(label: string, minor: number | null, currency: Project["currency"], basis: string, asOf: string, missing: string): MetricItem {
  if (minor === null) return { label, value: "Not available", basis: missing, asOf };
  return { label, value: formatMinor(minor, currency), basis, asOf };
}
