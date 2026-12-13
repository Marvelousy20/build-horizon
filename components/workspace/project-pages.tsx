"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ManualForecast } from "@/components/finance/manual-forecast";
import { ScenarioWorkbench } from "@/components/finance/scenario-workbench";
import { Button } from "@/components/ui/button";
import { DecisionsScreenBody } from "@/components/workspace/decisions-screen";
import { DocumentsScreenBody } from "@/components/workspace/documents-screen";
import { MetricStrip, ProjectGate, ScreenHeader, serviceMetrics, setupMetrics } from "@/components/workspace/project-gate";
import { ProjectForm } from "@/components/workspace/project-form";
import { useProjects } from "@/components/workspace/project-context";
import { ReconciliationScreenBody } from "@/components/workspace/reconciliation-screen";
import type { Project } from "@/lib/domain/types";
import { formatIsoDate, formatMinor } from "@/lib/finance/model";

export function ProjectList() {
  const { ready, projects } = useProjects();
  if (!ready) return <p>Checking projects stored in this browser.</p>;
  return (
    <div>
      <ScreenHeader title="Projects" lede="No sample project is loaded. A project you create stores its name and setup figures in this browser only." />
      {projects.length === 0 ? (
        <div className="max-w-xl border-t border-mist pt-4">
          <p className="text-[16px] leading-7">No projects are stored in this browser.</p>
          <p className="mt-2 text-[15px] leading-6 text-steel">Next: create a project if you want to walk through the decision desk. Leave unknown money blank. Do not enter confidential records.</p>
          <div className="mt-4">
            <Link href="/app/projects/new" className="inline-flex min-h-11 items-center border border-petrol px-4 text-[15px]">Create a project</Link>
          </div>
        </div>
      ) : (
        <div className="border-t border-mist">
          {projects.map((project) => (
            <article key={project.id} className="grid gap-2 border-b border-mist py-4 md:grid-cols-[minmax(0,1.4fr)_repeat(3,minmax(0,0.7fr))]">
              <div>
                <h2 className="text-[20px] leading-tight">
                  <Link href={`/app/projects/${project.id}/overview`} className="underline decoration-mist underline-offset-4">{project.name}</Link>
                </h2>
                <p className="mt-1 text-[13px] text-steel">Local draft</p>
              </div>
              <p className="text-[14px]">{project.location ?? "Location not entered"}</p>
              <p className="text-[14px]">{project.reportingDate ? formatIsoDate(project.reportingDate) : "Reporting date not entered"}</p>
              <p className="nums text-[14px]">{project.currency} {project.approvedBudgetMinor === null ? "budget not available" : formatMinor(project.approvedBudgetMinor, project.currency)}</p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

export function OverviewScreen({ params }: { params: Promise<{ id: string }> }) {
  return <ProjectGate params={params}>{(project) => <OverviewBody project={project} />}</ProjectGate>;
}

export function DocumentsScreen({ params }: { params: Promise<{ id: string }> }) {
  return <ProjectGate params={params}>{() => <DocumentsScreenBody />}</ProjectGate>;
}

export function ReconciliationScreen({ params }: { params: Promise<{ id: string }> }) {
  return <ProjectGate params={params}>{() => <ReconciliationScreenBody />}</ProjectGate>;
}

export function ForecastScreen({ params }: { params: Promise<{ id: string }> }) {
  return (
    <ProjectGate params={params}>
      {(project) => (
        <div>
          <ScreenHeader title="Forecast" lede="Service figures stay unavailable. The illustration below uses only assumptions you enter, in the project currency, and it is not an AI forecast." />
          <h2 className="mb-2 text-[15px] font-medium">Forecast position</h2>
          <MetricStrip items={serviceMetrics(asOf(project))} />
          <div className="mt-5 border border-mist">
            <ManualForecast idPrefix={`forecast-${project.id}`} currency={project.currency} lockCurrency />
          </div>
        </div>
      )}
    </ProjectGate>
  );
}

export function ScenariosScreen({ params }: { params: Promise<{ id: string }> }) {
  return (
    <ProjectGate params={params}>
      {(project) => (
        <div>
          <ScreenHeader title="Scenarios" lede="Compare additional funding, a supplier deferral or an eligible scope deferral from assumptions you type. The result is not a recommendation." />
          <ScenarioWorkbench idPrefix={`scenario-${project.id}`} currency={project.currency} lockCurrency initialCompletion={project.targetCompletionDate ?? ""} />
        </div>
      )}
    </ProjectGate>
  );
}

export function DecisionsScreen({ params }: { params: Promise<{ id: string }> }) {
  return <ProjectGate params={params}>{(project) => <DecisionsScreenBody projectId={project.id} />}</ProjectGate>;
}

export function SettingsScreen({ params }: { params: Promise<{ id: string }> }) {
  return <ProjectGate params={params}>{(project) => <SettingsBody project={project} />}</ProjectGate>;
}

function OverviewBody({ project }: { project: Project }) {
  const missingMoney = project.approvedBudgetMinor === null && project.availableFundingMinor === null;
  return (
    <div>
      <p className="eyebrow">Local draft</p>
      <h1 className="mt-2 text-[32px] font-medium leading-none tracking-tight">{project.name}</h1>
      <p className="mt-3 max-w-3xl border-l-2 border-ember pl-3 text-[16px] leading-7">
        {missingMoney
          ? "Next: add the approved budget or available funding in Settings if you know them. Leave a figure blank when you do not. Forecast can then be used only as a manual illustration."
          : "Next: use Documents to select local files, or Forecast for a manual cash illustration. Reconciliation and the forecast service are not connected."}
      </p>
      <dl className="mt-5 grid gap-3 border-y border-mist py-4 sm:grid-cols-2 lg:grid-cols-4">
        <Fact term="Location" value={project.location ?? "Not entered"} />
        <Fact term="Currency" value={project.currency} />
        <Fact term="Start" value={project.startDate ? formatIsoDate(project.startDate) ?? "Not available" : "Not entered"} />
        <Fact term="Target completion" value={project.targetCompletionDate ? formatIsoDate(project.targetCompletionDate) ?? "Not available" : "Not entered"} />
      </dl>
      <h2 className="mb-2 mt-6 text-[15px] font-medium">Project setup figures</h2>
      <MetricStrip items={setupMetrics(project)} />
      <h2 className="mb-2 mt-6 text-[15px] font-medium">Forecast position</h2>
      <MetricStrip items={serviceMetrics(asOf(project))} />
    </div>
  );
}

function SettingsBody({ project }: { project: Project }) {
  const store = useProjects();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  return (
    <div>
      <ScreenHeader title="Settings" lede="Changes stay in this browser. Deleting the project removes its setup figures and scenario notes from this device." />
      <ProjectForm key={project.id} project={project} />
      <section className="mt-8 max-w-xl border-t border-mist pt-4">
        <h2 className="text-[18px] font-medium">Remove this project</h2>
        <p className="mt-2 text-[14px] leading-6 text-steel">This removes the copy stored in this browser.</p>
        <Button type="button" variant="quiet" className="mt-3" onClick={() => setOpen(true)}>Delete project</Button>
      </section>
      {open ? (
        <DeleteDialog
          name={project.name}
          onCancel={() => setOpen(false)}
          onConfirm={() => {
            store.remove(project.id);
            router.push("/app");
          }}
        />
      ) : null}
    </div>
  );
}

function Fact({ term, value }: { term: string; value: string }) {
  return (
    <div>
      <dt className="text-[12px] uppercase tracking-[0.08em] text-steel">{term}</dt>
      <dd className="mt-1 text-[15px]">{value}</dd>
    </div>
  );
}

function DeleteDialog({ name, onConfirm, onCancel }: { name: string; onConfirm: () => void; onCancel: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    dialog.showModal();
    return () => {
      if (dialog.open) dialog.close();
    };
  }, []);
  return (
    <dialog ref={ref} className="p-5" aria-labelledby="delete-title" onClose={onCancel}>
      <h2 id="delete-title" className="text-[22px] leading-tight">Delete {name} from this browser?</h2>
      <p className="mt-2 text-[15px] leading-6">The name, setup figures and scenario notes stored here will be removed.</p>
      <div className="mt-4 flex flex-wrap gap-3">
        <Button type="button" onClick={onConfirm}>Delete</Button>
        <Button type="button" variant="quiet" onClick={onCancel}>Cancel</Button>
      </div>
    </dialog>
  );
}

function asOf(project: Project): string {
  return project.reportingDate ? formatIsoDate(project.reportingDate) ?? "Not available" : "No reporting date entered";
}
