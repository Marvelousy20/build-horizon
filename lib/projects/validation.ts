import type { ProjectDraft } from "../domain/types";
import { isCurrencyCode, isIsoDate, parseMoneyInput, type CurrencyCode } from "../finance/model";

export interface ProjectFormValues {
  name: string;
  location: string;
  currency: string;
  approvedBudget: string;
  startDate: string;
  targetCompletionDate: string;
  reportingDate: string;
  availableFunding: string;
}

export const emptyProjectForm: ProjectFormValues = {
  name: "",
  location: "",
  currency: "NGN",
  approvedBudget: "",
  startDate: "",
  targetCompletionDate: "",
  reportingDate: "",
  availableFunding: "",
};

export function validateProjectForm(values: ProjectFormValues): { draft: ProjectDraft | null; errors: Record<string, string> } {
  const errors: Record<string, string> = {};
  const name = values.name.trim();
  if (!name) errors.name = "Enter a project name.";
  else if (name.length > 120) errors.name = "Use a project name of 120 characters or fewer.";

  const location = values.location.trim();
  if (location.length > 160) errors.location = "Use a location of 160 characters or fewer.";

  if (!isCurrencyCode(values.currency)) errors.currency = "Choose a currency. Amounts are not converted.";

  const budget = readMoney(values.approvedBudget, "approvedBudget", errors);
  const funding = readMoney(values.availableFunding, "availableFunding", errors);
  const startDate = readDate(values.startDate, "startDate", errors);
  const targetCompletionDate = readDate(values.targetCompletionDate, "targetCompletionDate", errors);
  const reportingDate = readDate(values.reportingDate, "reportingDate", errors);

  if (startDate && targetCompletionDate && startDate > targetCompletionDate) {
    errors.targetCompletionDate = "Target completion must be on or after the start date.";
  }

  if (Object.keys(errors).length > 0 || !isCurrencyCode(values.currency)) {
    return { draft: null, errors };
  }

  const currency: CurrencyCode = values.currency;
  return {
    draft: {
      name,
      location: location || null,
      currency,
      approvedBudgetMinor: budget,
      startDate,
      targetCompletionDate,
      reportingDate,
      availableFundingMinor: funding,
    },
    errors,
  };
}

function readMoney(raw: string, field: string, errors: Record<string, string>): number | null {
  const parsed = parseMoneyInput(raw);
  if (!parsed.ok) {
    errors[field] = parsed.message;
    return null;
  }
  return parsed.minor;
}

function readDate(raw: string, field: string, errors: Record<string, string>): string | null {
  const value = raw.trim();
  if (!value) return null;
  if (!isIsoDate(value)) {
    errors[field] = "Enter a valid date.";
    return null;
  }
  return value;
}
