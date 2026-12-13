"use client";

import { useState, type FormEvent } from "react";
import { CashFlowChart } from "@/components/finance/cash-flow-chart";
import { signedMoney } from "@/components/finance/figures";
import { createMonthDrafts, MonthEditor, type MonthDraft } from "@/components/finance/month-editor";
import { Button } from "@/components/ui/button";
import { MoneyField, SelectField, TextField } from "@/components/ui/fields";
import {
  calculateScenario,
  CURRENCIES,
  formatIsoDate,
  formatMinor,
  isCurrencyCode,
  monthLabels,
  parseMoneyInput,
  parseScheduleMonths,
  parseSignedMoneyInput,
  type CurrencyCode,
  type MonthInput,
  type RecoveryKind,
  type ScenarioResult,
} from "@/lib/finance/model";

interface ScenarioValues {
  currency: CurrencyCode;
  paid: string;
  unpaid: string;
  uncommitted: string;
  contingency: string;
  approved: string;
  opening: string;
  firstMonth: string;
  months: MonthDraft[];
  kind: RecoveryKind;
  funding: string;
  fundingMonth: string;
  deferred: string;
  deferFrom: string;
  deferTo: string;
  fees: string;
  revised: string;
  schedule: string;
  completion: string;
}

const kinds: { id: RecoveryKind; label: string; note: string }[] = [
  {
    id: "additional_funding",
    label: "Additional funding",
    note: "Funding changes cash in the month you choose. It does not reduce construction cost unless you enter a cost reduction. Fees increase cost only when you enter them.",
  },
  {
    id: "supplier_deferral",
    label: "Supplier payment deferral",
    note: "This moves an outflow from one modeled month to another. A supplier may refuse it. Nothing here checks the contract, and the move does not change final cost unless you enter fees or a revised cost.",
  },
  {
    id: "scope_deferral",
    label: "Eligible scope deferral",
    note: "Do not defer safety-critical or legally required work. The amount moved changes cash timing only. Final cost changes only by the fees and revised cost you enter. A blank schedule field stays unknown. This does not judge whether a delay is feasible or safe.",
  },
];

export function ScenarioWorkbench({
  idPrefix,
  currency = "NGN",
  lockCurrency = false,
  initialCompletion = "",
}: {
  idPrefix: string;
  currency?: CurrencyCode;
  lockCurrency?: boolean;
  initialCompletion?: string;
}) {
  const [values, setValues] = useState<ScenarioValues>(() => ({
    ...blank(currency),
    completion: initialCompletion,
  }));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [result, setResult] = useState<ScenarioResult | null>(null);
  const [snapshot, setSnapshot] = useState<string | null>(null);
  const activeCurrency = lockCurrency ? currency : values.currency;
  const stale = result !== null && snapshot !== JSON.stringify(values);
  const labels = monthLabels(values.months.length, values.firstMonth || null);
  const kind = kinds.find((item) => item.id === values.kind) ?? kinds[0];

  function update<K extends keyof ScenarioValues>(key: K, value: ScenarioValues[K]) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: Record<string, string> = {};
    const paid = readMoney(values.paid, "paid", nextErrors);
    const unpaid = readMoney(values.unpaid, "unpaid", nextErrors);
    const uncommitted = readMoney(values.uncommitted, "uncommitted", nextErrors);
    const contingency = readMoney(values.contingency, "contingency", nextErrors);
    const approved = readMoney(values.approved, "approved", nextErrors);
    const opening = readMoney(values.opening, "opening", nextErrors);
    const fees = readMoney(values.fees, "fees", nextErrors);
    const revised = readSigned(values.revised, "revised", nextErrors);
    const schedule = readSchedule(values.schedule, nextErrors);
    const funding = readMoney(values.funding, "funding", nextErrors);
    const deferred = readMoney(values.deferred, "deferred", nextErrors);
    const months = readMonths(values.months, values.firstMonth, nextErrors);
    if (!months || Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setResult(null);
      setSnapshot(null);
      return;
    }
    setErrors({});
    setResult(
      calculateScenario(
        {
          paidToDateMinor: paid,
          unpaidCommitmentsMinor: unpaid,
          uncommittedWorkMinor: uncommitted,
          remainingContingencyMinor: contingency,
          approvedBudgetMinor: approved,
        },
        opening,
        months,
        {
          kind: values.kind,
          fundingMinor: funding,
          fundingMonthIndex: values.fundingMonth === "" ? null : Number(values.fundingMonth),
          deferredAmountMinor: deferred,
          deferFromIndex: values.deferFrom === "" ? null : Number(values.deferFrom),
          deferToIndex: values.deferTo === "" ? null : Number(values.deferTo),
          feesMinor: fees,
          revisedCostChangeMinor: revised,
          scheduleImpactMonths: schedule,
          targetCompletionDate: values.completion || null,
        },
      ),
    );
    setSnapshot(JSON.stringify({ ...values, currency: activeCurrency }));
  }

  return (
    <form onSubmit={onSubmit} className="min-w-0 border border-mist bg-paper" noValidate>
      <div className="grid border-b border-mist lg:grid-cols-2">
        <div className="border-b border-mist px-4 py-4 lg:border-r lg:border-b-0 md:px-5">
          <p className="eyebrow">Baseline</p>
          <p className="mt-2 text-[14px] leading-6 text-steel">Current assumptions. Blank amounts stay unknown.</p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {lockCurrency ? (
              <p className="text-[14px] sm:col-span-2">Currency: <span className="nums">{activeCurrency}</span></p>
            ) : (
              <SelectField id={`${idPrefix}-currency`} label="Currency" value={values.currency} onChange={(event) => isCurrencyCode(event.target.value) && update("currency", event.target.value)}>
                {CURRENCIES.map((item) => (
                  <option key={item.code} value={item.code}>{item.code} — {item.label}</option>
                ))}
              </SelectField>
            )}
            <MoneyField id={`${idPrefix}-paid`} label="Paid to date" error={errors.paid} value={values.paid} onChange={(event) => update("paid", event.target.value)} />
            <MoneyField id={`${idPrefix}-unpaid`} label="Unpaid commitments" error={errors.unpaid} value={values.unpaid} onChange={(event) => update("unpaid", event.target.value)} />
            <MoneyField id={`${idPrefix}-uncommitted`} label="Uncommitted work" error={errors.uncommitted} value={values.uncommitted} onChange={(event) => update("uncommitted", event.target.value)} />
            <MoneyField id={`${idPrefix}-contingency`} label="Remaining contingency" error={errors.contingency} value={values.contingency} onChange={(event) => update("contingency", event.target.value)} />
            <MoneyField id={`${idPrefix}-approved`} label="Approved budget" error={errors.approved} value={values.approved} onChange={(event) => update("approved", event.target.value)} />
            <MoneyField id={`${idPrefix}-opening`} label="Opening cash" error={errors.opening} value={values.opening} onChange={(event) => update("opening", event.target.value)} />
            <TextField id={`${idPrefix}-completion`} label="Target completion" type="date" hint="Optional. Needed only to turn a schedule change into a date." error={errors.completion} value={values.completion} onChange={(event) => update("completion", event.target.value)} />
          </div>
        </div>
        <div className="px-4 py-4 md:px-5">
          <fieldset>
            <legend className="eyebrow">Proposed change</legend>
            <div className="mt-3 space-y-3">
              {kinds.map((item) => (
                <label key={item.id} className="flex min-h-11 items-start gap-3 border-b border-mist py-2">
                  <input type="radio" name={`${idPrefix}-kind`} className="mt-1" checked={values.kind === item.id} onChange={() => update("kind", item.id)} />
                  <span className="text-[15px]">{item.label}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <p className="mt-3 text-[14px] leading-6">{kind.note}</p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {values.kind === "additional_funding" ? (
              <>
                <MoneyField id={`${idPrefix}-funding`} label="Funding amount" error={errors.funding} value={values.funding} onChange={(event) => update("funding", event.target.value)} />
                <SelectField id={`${idPrefix}-funding-month`} label="Month received" error={errors.fundingMonth} value={values.fundingMonth} onChange={(event) => update("fundingMonth", event.target.value)}>
                  <option value="">Choose</option>
                  {labels.map((label, index) => (
                    <option key={label} value={index}>{label}</option>
                  ))}
                </SelectField>
              </>
            ) : (
              <>
                <MoneyField id={`${idPrefix}-deferred`} label="Amount to move" hint="Cash timing only. This is not automatically a cost saving." error={errors.deferred} value={values.deferred} onChange={(event) => update("deferred", event.target.value)} />
                <SelectField id={`${idPrefix}-from`} label="From month" error={errors.deferFrom} value={values.deferFrom} onChange={(event) => update("deferFrom", event.target.value)}>
                  <option value="">Choose</option>
                  {labels.map((label, index) => (
                    <option key={`from-${label}`} value={index}>{label}</option>
                  ))}
                </SelectField>
                <SelectField id={`${idPrefix}-to`} label="To month" error={errors.deferTo} value={values.deferTo} onChange={(event) => update("deferTo", event.target.value)}>
                  <option value="">Choose</option>
                  {labels.map((label, index) => (
                    <option key={`to-${label}`} value={index}>{label}</option>
                  ))}
                </SelectField>
              </>
            )}
            <MoneyField id={`${idPrefix}-fees`} label="Fees" hint="Enter 0 only if there are no fees. Blank stays unknown." error={errors.fees} value={values.fees} onChange={(event) => update("fees", event.target.value)} />
            <MoneyField id={`${idPrefix}-revised`} label="Revised cost change" hint="Positive increases final cost. A leading minus is a reduction. Blank stays unknown." error={errors.revised} value={values.revised} onChange={(event) => update("revised", event.target.value)} />
            <TextField id={`${idPrefix}-schedule`} label="Schedule impact, months" hint="Whole months. Leave blank if the date effect is unknown. Zero means you are stating there is no date change." error={errors.schedule} value={values.schedule} onChange={(event) => update("schedule", event.target.value)} inputMode="numeric" />
          </div>
        </div>
      </div>
      <div className="border-b border-mist px-4 py-4 md:px-5">
        <MonthEditor
          idPrefix={idPrefix}
          months={values.months}
          firstMonth={values.firstMonth}
          errors={errors}
          onFirstMonth={(value) => update("firstMonth", value)}
          onChange={(id, field, value) => update("months", values.months.map((month) => (month.id === id ? { ...month, [field]: value } : month)))}
          onAdd={() => update("months", [...values.months, { id: crypto.randomUUID(), inflow: "", outflow: "" }])}
          onRemove={(id) => update("months", values.months.filter((month) => month.id !== id))}
        />
      </div>
      <div className="flex flex-wrap gap-3 px-4 py-4 md:px-5">
        <Button type="submit">Calculate comparison</Button>
        <Button type="button" variant="quiet" disabled={!result} onClick={() => { setResult(null); setSnapshot(null); }}>Clear results</Button>
        <Button type="button" variant="quiet" onClick={() => { setValues({ ...blank(activeCurrency), completion: initialCompletion }); setErrors({}); setResult(null); setSnapshot(null); }}>Reset</Button>
      </div>
      <div className="border-t border-mist px-4 py-4 md:px-5" aria-live="polite">
        {stale ? <p className="mb-3 text-[14px] text-rust">The comparison uses the previous entries. Calculate again to update it.</p> : null}
        {result ? <Comparison result={result} currency={activeCurrency} idPrefix={idPrefix} /> : <p className="text-[14px] leading-6 text-steel">The comparison table stays empty until you calculate. No recovery option is recommended.</p>}
      </div>
    </form>
  );
}

function Comparison({ result, currency, idPrefix }: { result: ScenarioResult; currency: CurrencyCode; idPrefix: string }) {
  const rows = [
    row("Estimated final cost", money(result.baselineCost.estimatedFinalCostMinor, currency), money(result.scenarioCost.estimatedFinalCostMinor, currency), signedMoney(result.totalCostImpactMinor, currency), result.totalCostImpactReason),
    row("Near-term lowest cash", near(result.nearTerm.baselineClosingMinor, result.nearTerm.baselineLabel, currency), near(result.nearTerm.scenarioClosingMinor, result.nearTerm.scenarioLabel, currency), signedMoney(result.nearTerm.impactMinor, currency), result.nearTerm.reason),
    row("Funding gap", gap(result.baselineCash.fundingGap, currency), result.scenarioCash ? gap(result.scenarioCash.fundingGap, currency) : "Not available", gapDelta(result, currency), result.scenarioCash ? null : "Scenario cash was not calculated."),
    row("First shortfall month", shortfall(result.baselineCash), result.scenarioCash ? shortfall(result.scenarioCash) : "Not available", "Shown separately from cost", result.scenarioCash ? null : result.issues[0]?.message ?? "Scenario cash was not calculated."),
    row("Completion date", dateText(result.completion.baselineDate), result.completion.status === "dated" ? dateText(result.completion.scenarioDate) : "Not available", scheduleText(result), result.completion.reason),
  ];
  return (
    <div>
      {result.issues.length > 0 ? (
        <ul className="mb-4 list-disc pl-5 text-[14px] leading-6 text-risk">
          {result.issues.map((issue) => (
            <li key={`${issue.field}-${issue.message}`}>{issue.message}</li>
          ))}
        </ul>
      ) : null}
      <div className="table-scroll">
        <table>
          <caption className="px-3 py-2 text-left text-[13px] text-steel">
            Positive cost is an increase. Positive near-term cash means the scenario’s lowest early closing balance is higher. Scroll horizontally if needed.
          </caption>
          <thead>
            <tr>
              <th scope="col">Measure</th>
              <th scope="col">Baseline</th>
              <th scope="col">Scenario</th>
              <th scope="col">Difference</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((item) => (
              <tr key={item.measure}>
                <th scope="row" className="font-sans font-medium normal-case tracking-normal">{item.measure}</th>
                <td>{item.baseline}</td>
                <td>{item.scenario}</td>
                <td>
                  {item.difference}
                  {item.reason ? <span className="mt-1 block text-[13px] leading-5 text-steel">{item.reason}</span> : null}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-5 grid gap-5 xl:grid-cols-2">
        <div>
          <h4 className="mb-2 text-[15px] font-medium">Baseline cash</h4>
          <CashFlowChart months={result.baselineCash.months} currency={currency} labelId={`${idPrefix}-baseline-chart`} />
        </div>
        <div>
          <h4 className="mb-2 text-[15px] font-medium">Scenario cash</h4>
          <CashFlowChart months={result.scenarioCash?.months ?? null} currency={currency} labelId={`${idPrefix}-scenario-chart`} />
        </div>
      </div>
    </div>
  );
}

function row(measure: string, baseline: string, scenario: string, difference: string, reason: string | null) {
  return { measure, baseline, scenario, difference, reason };
}

function money(minor: number | null, currency: CurrencyCode): string {
  return minor === null ? "Not available" : formatMinor(minor, currency);
}

function near(minor: number | null, label: string | null, currency: CurrencyCode): string {
  if (minor === null) return "Not available";
  return `${formatMinor(minor, currency)}${label ? ` in ${label}` : ""}`;
}

function gap(value: ScenarioResult["baselineCash"]["fundingGap"], currency: CurrencyCode): string {
  if (value.status === "unavailable" || value.minor === null) return "Not available";
  if (value.status === "none") return `${formatMinor(0, currency)} deficit`;
  return `${formatMinor(value.minor, currency)} deficit`;
}

function gapDelta(result: ScenarioResult, currency: CurrencyCode): string {
  const base = result.baselineCash.fundingGap.minor;
  const next = result.scenarioCash?.fundingGap.minor ?? null;
  if (base === null || next === null) return "Not available";
  return `${signedMoney(next - base, currency)} change in the deficit`;
}

function shortfall(cash: ScenarioResult["baselineCash"]): string {
  if (cash.firstShortfall.status === "shortfall") return cash.firstShortfall.label ?? "Shortfall";
  if (cash.firstShortfall.status === "none") return "None in the modeled months";
  return "Not available";
}

function dateText(iso: string | null): string {
  return iso ? formatIsoDate(iso) ?? "Not available" : "Not available";
}

function scheduleText(result: ScenarioResult): string {
  if (result.completion.impactMonths === null) return "Unknown";
  if (result.completion.impactMonths === 0) return "No date change entered";
  const sign = result.completion.impactMonths > 0 ? "+" : "";
  return `${sign}${result.completion.impactMonths} months`;
}

function blank(currency: CurrencyCode): ScenarioValues {
  return {
    currency,
    paid: "",
    unpaid: "",
    uncommitted: "",
    contingency: "",
    approved: "",
    opening: "",
    firstMonth: "",
    months: createMonthDrafts(3),
    kind: "additional_funding",
    funding: "",
    fundingMonth: "",
    deferred: "",
    deferFrom: "",
    deferTo: "",
    fees: "",
    revised: "",
    schedule: "",
    completion: "",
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

function readSigned(raw: string, field: string, errors: Record<string, string>): number | null {
  const parsed = parseSignedMoneyInput(raw);
  if (!parsed.ok) {
    errors[field] = parsed.message;
    return null;
  }
  return parsed.minor;
}

function readSchedule(raw: string, errors: Record<string, string>): number | null {
  const parsed = parseScheduleMonths(raw);
  if (!parsed.ok) {
    errors.schedule = parsed.message;
    return null;
  }
  return parsed.months;
}

function readMonths(drafts: MonthDraft[], firstMonth: string, errors: Record<string, string>): MonthInput[] | null {
  const labels = monthLabels(drafts.length, firstMonth || null);
  let valid = true;
  const months = drafts.map((draft, index) => {
    const inflow = parseMoneyInput(draft.inflow);
    const outflow = parseMoneyInput(draft.outflow);
    if (!inflow.ok) {
      errors[`inflow-${draft.id}`] = inflow.message;
      valid = false;
    }
    if (!outflow.ok) {
      errors[`outflow-${draft.id}`] = outflow.message;
      valid = false;
    }
    return {
      label: labels[index] ?? `Month ${index + 1}`,
      inflowMinor: inflow.ok ? inflow.minor : null,
      outflowMinor: outflow.ok ? outflow.minor : null,
    };
  });
  return valid ? months : null;
}
