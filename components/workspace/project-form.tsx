"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { MoneyField, SelectField, TextField } from "@/components/ui/fields";
import { useProjects } from "@/components/workspace/project-context";
import type { Project } from "@/lib/domain/types";
import { CURRENCIES, formatMinor } from "@/lib/finance/model";
import { emptyProjectForm, validateProjectForm, type ProjectFormValues } from "@/lib/projects/validation";

export function ProjectForm({ project }: { project?: Project }) {
  const router = useRouter();
  const store = useProjects();
  const [values, setValues] = useState<ProjectFormValues>(() => (project ? toForm(project) : emptyProjectForm));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<string | null>(null);
  const currencyChanged = Boolean(project && values.currency !== project.currency);

  function update(key: keyof ProjectFormValues, value: string) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!store.ready) {
      setStatus("Project storage is still being read.");
      return;
    }
    const { draft, errors: nextErrors } = validateProjectForm(values);
    setErrors(nextErrors);
    if (!draft) {
      setStatus("The project was not saved. Correct the marked fields.");
      return;
    }
    try {
      if (project) {
        store.update(project.id, draft);
        setStatus("Saved in this browser. Nothing was sent to a server.");
      } else {
        const created = store.create(draft);
        router.push(`/app/projects/${created.id}/overview`);
      }
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "The project could not be stored.");
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="max-w-4xl">
      <div className="grid gap-5 md:grid-cols-2">
        <TextField id="project-name" label="Project name" hint="A name you will recognise. This is stored only in this browser." error={errors.name} value={values.name} onChange={(event) => update("name", event.target.value)} required />
        <TextField id="project-location" label="Location" hint="Optional. A city or site is enough." error={errors.location} value={values.location} onChange={(event) => update("location", event.target.value)} />
        <SelectField id="project-currency" label="Currency" hint="All amounts for this project use this currency. They are not converted." error={errors.currency} value={values.currency} onChange={(event) => update("currency", event.target.value)}>
          {CURRENCIES.map((currency) => (
            <option key={currency.code} value={currency.code}>{currency.code} — {currency.label}</option>
          ))}
        </SelectField>
        <TextField id="project-reporting" label="Reporting date" type="date" hint="The date these setup figures refer to. Leave blank if you have not chosen one." error={errors.reportingDate} value={values.reportingDate} onChange={(event) => update("reportingDate", event.target.value)} />
        <MoneyField id="project-budget" label="Approved budget" hint="Leave blank if it is not settled. Blank is stored as unknown, not zero." error={errors.approvedBudget} value={values.approvedBudget} onChange={(event) => update("approvedBudget", event.target.value)} />
        <MoneyField id="project-funding" label="Available funding" hint="Cash and undrawn funding you can use, if known. This is not a forecast of future receipts." error={errors.availableFunding} value={values.availableFunding} onChange={(event) => update("availableFunding", event.target.value)} />
        <TextField id="project-start" label="Start date" type="date" hint="Optional." error={errors.startDate} value={values.startDate} onChange={(event) => update("startDate", event.target.value)} />
        <TextField id="project-completion" label="Target completion" type="date" hint="Optional. Must not be earlier than the start date." error={errors.targetCompletionDate} value={values.targetCompletionDate} onChange={(event) => update("targetCompletionDate", event.target.value)} />
      </div>
      {currencyChanged && project ? (
        <p className="mt-4 text-[14px] leading-6 text-rust">
          Currency was changed. The amounts above keep the same numbers and will be labelled in {values.currency}. This preview does not convert from {project.currency}.
        </p>
      ) : null}
      <div className="mt-5 flex flex-wrap gap-3">
        <Button type="submit">{project ? "Save project" : "Create project"}</Button>
      </div>
      <p className="mt-3 text-[14px] leading-6" role="status">{status}</p>
      {project ? <p className="mt-2 text-[13px] text-steel">Current approved budget: {project.approvedBudgetMinor === null ? "Not available" : formatMinor(project.approvedBudgetMinor, project.currency)}.</p> : null}
    </form>
  );
}

function toForm(project: Project): ProjectFormValues {
  return {
    name: project.name,
    location: project.location ?? "",
    currency: project.currency,
    approvedBudget: minorToInput(project.approvedBudgetMinor),
    startDate: project.startDate ?? "",
    targetCompletionDate: project.targetCompletionDate ?? "",
    reportingDate: project.reportingDate ?? "",
    availableFunding: minorToInput(project.availableFundingMinor),
  };
}

function minorToInput(minor: number | null): string {
  if (minor === null) return "";
  const whole = Math.trunc(minor / 100);
  const fraction = String(minor % 100).padStart(2, "0");
  return `${whole}.${fraction}`;
}
