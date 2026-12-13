"use client";

import { useMemo, useState, type FormEvent } from "react";
import { CashFlowChart } from "@/components/finance/cash-flow-chart";
import { MoneyFigure } from "@/components/finance/figures";
import { createMonthDrafts, MonthEditor, type MonthDraft } from "@/components/finance/month-editor";
import { Button } from "@/components/ui/button";
import { MoneyField, SelectField } from "@/components/ui/fields";
import {
  CALCULATION_ASSUMPTIONS,
  calculateCashFlow,
  calculateCost,
  CURRENCIES,
  formatMinor,
  isCurrencyCode,
  monthLabels,
  parseMoneyInput,
  type CashFlowResult,
  type CostResult,
  type CurrencyCode,
  type MonthInput,
} from "@/lib/finance/model";

interface ForecastValues {
  currency: CurrencyCode;
  paid: string;
  unpaid: string;
  uncommitted: string;
  contingency: string;
  approved: string;
  opening: string;
  firstMonth: string;
  months: MonthDraft[];
}

const initialValues = (currency: CurrencyCode): ForecastValues => ({
  currency,
  paid: "",
  unpaid: "",
  uncommitted: "",
  contingency: "",
  approved: "",
  opening: "",
  firstMonth: "",
  months: createMonthDrafts(3),
});

export function ManualForecast({
  idPrefix,
  currency = "NGN",
  lockCurrency = false,
}: {
  idPrefix: string;
  currency?: CurrencyCode;
  lockCurrency?: boolean;
}) {
  const [values, setValues] = useState<ForecastValues>(() => initialValues(currency));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [result, setResult] = useState<{ cost: CostResult; cash: CashFlowResult; currency: CurrencyCode } | null>(null);
  const [snapshot, setSnapshot] = useState<string | null>(null);
  const stale = result !== null && snapshot !== JSON.stringify(values);
  const activeCurrency = lockCurrency ? currency : values.currency;

  const assumptionsId = useMemo(() => `${idPrefix}-assumptions`, [idPrefix]);

  function update<K extends keyof ForecastValues>(key: K, value: ForecastValues[K]) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  function calculate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: Record<string, string> = {};
    const paid = readMoney(values.paid, "paid", nextErrors);
    const unpaid = readMoney(values.unpaid, "unpaid", nextErrors);
    const uncommitted = readMoney(values.uncommitted, "uncommitted", nextErrors);
    const contingency = readMoney(values.contingency, "contingency", nextErrors);
    const approved = readMoney(values.approved, "approved", nextErrors);
    const opening = readMoney(values.opening, "opening", nextErrors);
    const months = readMonths(values.months, values.firstMonth, nextErrors);
    if (Object.keys(nextErrors).length > 0 || !months) {
      setErrors(nextErrors);
      setResult(null);
      setSnapshot(null);
      return;
    }
    setErrors({});
    setResult({
      currency: activeCurrency,
      cost: calculateCost({
        paidToDateMinor: paid,
        unpaidCommitmentsMinor: unpaid,
        uncommittedWorkMinor: uncommitted,
        remainingContingencyMinor: contingency,
        approvedBudgetMinor: approved,
      }),
      cash: calculateCashFlow(opening, months),
    });
    setSnapshot(JSON.stringify(values));
  }

  return (
    <form onSubmit={calculate} className="min-w-0 bg-paper" noValidate>
      <div className="border-b border-mist px-4 py-4 md:px-5">
        <p className="eyebrow">Worksheet</p>
        <h3 className="mt-2 text-[22px] font-medium leading-tight">Test the arithmetic yourself</h3>
        <p className="mt-2 max-w-[68ch] text-[14px] leading-6 text-steel">
          This adds the amounts you type. A blank field stays unknown, and the worksheet does not read documents. {lockCurrency ? `Amounts stay in ${activeCurrency}.` : "Choose one currency. Nothing is converted."}
        </p>
      </div>
      <div className="grid gap-5 px-4 py-4 md:grid-cols-2 md:px-5">
        {lockCurrency ? (
          <p className="text-[14px] md:col-span-2">Currency: <span className="nums">{activeCurrency}</span></p>
        ) : (
          <SelectField
            id={`${idPrefix}-currency`}
            label="Currency"
            value={values.currency}
            onChange={(event) => {
              if (isCurrencyCode(event.target.value)) update("currency", event.target.value);
            }}
          >
            {CURRENCIES.map((item) => (
              <option key={item.code} value={item.code}>
                {item.code} — {item.label}
              </option>
            ))}
          </SelectField>
        )}
        <MoneyField id={`${idPrefix}-paid`} label="Paid to date" hint="Cash already paid. Do not repeat it in the commitments below." error={errors.paid} value={values.paid} onChange={(event) => update("paid", event.target.value)} />
        <MoneyField id={`${idPrefix}-unpaid`} label="Unpaid commitments" hint="Contracted and not yet paid. Exclude amounts already in paid-to-date." error={errors.unpaid} value={values.unpaid} onChange={(event) => update("unpaid", event.target.value)} />
        <MoneyField id={`${idPrefix}-uncommitted`} label="Estimated uncommitted work" hint="Work still expected and not yet contracted." error={errors.uncommitted} value={values.uncommitted} onChange={(event) => update("uncommitted", event.target.value)} />
        <MoneyField id={`${idPrefix}-contingency`} label="Remaining contingency" hint="Risk allowance not already inside the estimates above." error={errors.contingency} value={values.contingency} onChange={(event) => update("contingency", event.target.value)} />
        <MoneyField id={`${idPrefix}-approved`} label="Approved budget" hint="Optional. Variance stays unknown without it." error={errors.approved} value={values.approved} onChange={(event) => update("approved", event.target.value)} />
        <MoneyField id={`${idPrefix}-opening`} label="Opening cash" hint="Cash available at the start of month 1." error={errors.opening} value={values.opening} onChange={(event) => update("opening", event.target.value)} />
      </div>
      <div className="border-t border-mist px-4 py-4 md:px-5">
        <MonthEditor
          idPrefix={idPrefix}
          months={values.months}
          firstMonth={values.firstMonth}
          errors={errors}
          onFirstMonth={(value) => update("firstMonth", value)}
          onChange={(id, field, value) =>
            update(
              "months",
              values.months.map((month) => (month.id === id ? { ...month, [field]: value } : month)),
            )
          }
          onAdd={() => update("months", [...values.months, { id: crypto.randomUUID(), inflow: "", outflow: "" }])}
          onRemove={(id) => update("months", values.months.filter((month) => month.id !== id))}
        />
      </div>
      <div className="flex flex-wrap gap-3 border-t border-mist px-4 py-4 md:px-5">
        <Button type="submit">Calculate</Button>
        <Button
          type="button"
          variant="quiet"
          onClick={() => {
            setResult(null);
            setSnapshot(null);
          }}
          disabled={!result}
        >
          Clear results
        </Button>
        <Button
          type="button"
          variant="quiet"
          onClick={() => {
            setValues(initialValues(activeCurrency));
            setErrors({});
            setResult(null);
            setSnapshot(null);
          }}
        >
          Reset
        </Button>
      </div>
      <div className="border-t border-mist px-4 py-4 md:px-5" aria-live="polite">
        {stale ? <p className="mb-3 text-[14px] text-rust">These figures use the previous entries. Calculate again to update them.</p> : null}
        {result ? (
          <ForecastResults cost={result.cost} cash={result.cash} currency={result.currency} />
        ) : (
          <p className="text-[14px] leading-6 text-steel">Results appear here after you calculate. Unknown inputs stay unavailable.</p>
        )}
      </div>
      <details className="border-t border-mist px-4 py-3 md:px-5">
        <summary className="min-h-11 cursor-pointer text-[14px]">Assumptions and limits</summary>
        <ul id={assumptionsId} className="mt-2 list-disc space-y-2 pl-5 text-[13px] leading-5 text-steel">
          {CALCULATION_ASSUMPTIONS.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </details>
    </form>
  );
}

function ForecastResults({ cost, cash, currency }: { cost: CostResult; cash: CashFlowResult; currency: CurrencyCode }) {
  const rows = [
    ["Remaining cost", cost.remainingCostMinor, cost.remainingReason],
    ["Estimated final cost", cost.estimatedFinalCostMinor, cost.finalReason],
    ["Cost variance", cost.costVarianceMinor, cost.varianceReason],
  ] as const;
  return (
    <div>
      <h4 className="text-[15px] font-medium">Cost and cash from these entries</h4>
      <dl className="mt-3 border-t border-mist">
        {rows.map(([label, minor, reason]) => (
          <div key={label} className="grid gap-1 border-b border-mist py-3 md:grid-cols-[14rem_1fr]">
            <dt className="text-[14px]">{label}</dt>
            <dd>
              <MoneyFigure minor={minor} currency={currency} reason={reason} />
              {label === "Cost variance" && minor !== null ? (
                <span className="mt-1 block text-[13px] text-steel">{minor > 0 ? "Above the approved budget." : minor < 0 ? "Below the approved budget." : "Level with the approved budget."}</span>
              ) : null}
            </dd>
          </div>
        ))}
        <div className="grid gap-1 border-b border-mist py-3 md:grid-cols-[14rem_1fr]">
          <dt className="text-[14px]">First shortfall month</dt>
          <dd>{shortfallText(cash)}</dd>
        </div>
        <div className="grid gap-1 border-b border-mist py-3 md:grid-cols-[14rem_1fr]">
          <dt className="text-[14px]">Funding gap</dt>
          <dd>
            {cash.fundingGap.status === "unavailable" ? (
              <MoneyFigure minor={null} currency={currency} reason={cash.fundingGap.reason} />
            ) : cash.fundingGap.status === "none" ? (
              <span>
                <span className="nums">{formatGap(0, currency)}</span>
                <span className="mt-1 block text-[13px] text-steel">No negative closing balance in the modeled months. This is not the remaining cost.</span>
              </span>
            ) : (
              <span>
                <span className="nums text-risk">{formatGap(cash.fundingGap.minor, currency)}</span>
                <span className="mt-1 block text-[13px] text-steel">Largest cash deficit in the modeled months. This is not a cost overrun.</span>
              </span>
            )}
          </dd>
        </div>
      </dl>
      {cost.remainingCostMinor !== null && cash.fundingGap.minor !== null ? (
        <p className="mt-3 text-[14px] leading-6">
          Remaining cost and the funding gap are both calculated, and they measure different things. One is the work still to fund. The other is the deepest cash deficit in this horizon.
        </p>
      ) : null}
      <div className="mt-4">
        <CashFlowChart months={cash.months} currency={currency} labelId="manual-cash-summary" />
      </div>
    </div>
  );
}

function shortfallText(cash: CashFlowResult): string {
  if (cash.firstShortfall.status === "shortfall") {
    return `${cash.firstShortfall.label} closes negative.`;
  }
  if (cash.firstShortfall.status === "none") return "No modeled month closes below zero.";
  return cash.firstShortfall.reason ?? "Not available";
}

function formatGap(minor: number | null, currency: CurrencyCode): string {
  return minor === null ? "Not available" : formatMinor(minor, currency);
}

function readMoney(raw: string, field: string, errors: Record<string, string>): number | null {
  const parsed = parseMoneyInput(raw);
  if (!parsed.ok) {
    errors[field] = parsed.message;
    return null;
  }
  return parsed.minor;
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
