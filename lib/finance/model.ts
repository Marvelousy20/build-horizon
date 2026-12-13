/**
 * Decimal-safe money and manual forecast arithmetic.
 * Amounts are integer minor units (kobo, cents, pence). Blank inputs stay null.
 * Null is never coerced to zero. This module performs no network calls.
 */

export const CURRENCIES = [
  { code: "NGN", label: "Nigerian naira" },
  { code: "USD", label: "US dollar" },
  { code: "GBP", label: "Pound sterling" },
  { code: "EUR", label: "Euro" },
] as const;

export type CurrencyCode = (typeof CURRENCIES)[number]["code"];

export const NEAR_TERM_MONTHS = 3;

export const CALCULATION_ASSUMPTIONS = [
  "Remaining cost adds unpaid commitments, estimated uncommitted work and remaining contingency. Those three amounts must not describe the same work.",
  "Estimated final cost adds paid-to-date to remaining cost.",
  "A blank amount stays unknown. It is not treated as zero.",
  "Monthly closing cash equals opening cash plus inflows minus planned outflows.",
  "The funding gap is the largest cash deficit across the modeled months. It is not remaining cost, and a cost overrun is not the same thing as a funding shortfall.",
  "Near-term cash is the lowest closing balance in the first three modeled months, or across a shorter horizon. Its impact is the scenario position minus the baseline position.",
  "New funding changes cash. It changes construction cost only by the fees and revised cost you enter.",
  "A deferral moves cash between months. It changes final cost only by the fees and revised cost you enter.",
  "Schedule impact stays unknown unless you enter it. A blank schedule field does not mean the date is unchanged, and it does not mean a delay is feasible or safe.",
  "Deposits, credits, retentions and taxes are not split automatically. Enter figures on the basis you intend, and leave a field blank when the treatment is still ambiguous.",
  "The arithmetic does not replace a quantity surveyor, accountant or finance review.",
] as const;

const CURRENCY_LOCALE: Record<CurrencyCode, string> = {
  NGN: "en-NG",
  USD: "en-US",
  GBP: "en-GB",
  EUR: "en-IE",
};

export type MoneyParse =
  | { ok: true; minor: number | null }
  | { ok: false; message: string };

export interface CostInput {
  paidToDateMinor: number | null;
  unpaidCommitmentsMinor: number | null;
  uncommittedWorkMinor: number | null;
  remainingContingencyMinor: number | null;
  approvedBudgetMinor: number | null;
}

export interface MonthInput {
  label: string;
  inflowMinor: number | null;
  outflowMinor: number | null;
}

export interface CashMonthResult {
  label: string;
  openingMinor: number | null;
  inflowMinor: number | null;
  outflowMinor: number | null;
  closingMinor: number | null;
  status: "computed" | "blocked";
  blockedReason: string | null;
}

export interface ShortfallResult {
  status: "shortfall" | "none" | "unavailable";
  label: string | null;
  closingMinor: number | null;
  reason: string | null;
}

export interface FundingGapResult {
  status: "deficit" | "none" | "unavailable";
  minor: number | null;
  reason: string | null;
}

export interface CashFlowResult {
  months: CashMonthResult[];
  firstShortfall: ShortfallResult;
  fundingGap: FundingGapResult;
}

export interface CostResult {
  remainingCostMinor: number | null;
  estimatedFinalCostMinor: number | null;
  costVarianceMinor: number | null;
  remainingReason: string | null;
  finalReason: string | null;
  varianceReason: string | null;
}

export type RecoveryKind = "additional_funding" | "supplier_deferral" | "scope_deferral";

export interface RecoveryInput {
  kind: RecoveryKind;
  fundingMinor: number | null;
  fundingMonthIndex: number | null;
  deferredAmountMinor: number | null;
  deferFromIndex: number | null;
  deferToIndex: number | null;
  feesMinor: number | null;
  revisedCostChangeMinor: number | null;
  scheduleImpactMonths: number | null;
  targetCompletionDate: string | null;
}

export interface FieldIssue {
  field: string;
  message: string;
}

export interface CompletionResult {
  status: "unknown" | "dated";
  baselineDate: string | null;
  scenarioDate: string | null;
  impactMonths: number | null;
  reason: string | null;
}

export interface NearTermResult {
  baselineClosingMinor: number | null;
  scenarioClosingMinor: number | null;
  baselineLabel: string | null;
  scenarioLabel: string | null;
  impactMinor: number | null;
  reason: string | null;
}

export interface ScenarioResult {
  issues: FieldIssue[];
  baselineCost: CostResult;
  scenarioCost: CostResult;
  totalCostImpactMinor: number | null;
  totalCostImpactReason: string | null;
  baselineCash: CashFlowResult;
  scenarioCash: CashFlowResult | null;
  nearTerm: NearTermResult;
  completion: CompletionResult;
}

const TOO_LARGE = "Enter a smaller amount. This preview only calculates figures that fit in a safe integer.";
const INVALID_AMOUNT = "Enter a nonnegative amount with up to two decimal places.";
const INVALID_SIGNED = "Enter an amount with up to two decimal places. Use a leading minus for a reduction.";

export function isCurrencyCode(value: string): value is CurrencyCode {
  return CURRENCIES.some((currency) => currency.code === value);
}

export function parseMoneyInput(raw: string): MoneyParse {
  return parseAmount(raw, false);
}

export function parseSignedMoneyInput(raw: string): MoneyParse {
  return parseAmount(raw, true);
}

export function parseScheduleMonths(raw: string): { ok: true; months: number | null } | { ok: false; message: string } {
  const trimmed = raw.trim();
  if (trimmed === "") return { ok: true, months: null };
  if (!/^-?\d+$/.test(trimmed)) {
    return { ok: false, message: "Enter whole months, or leave the field blank if the schedule effect is unknown." };
  }
  const months = Number(trimmed);
  if (!Number.isSafeInteger(months) || months < -120 || months > 120) {
    return { ok: false, message: "Enter a schedule change between −120 and 120 months." };
  }
  return { ok: true, months };
}

export function formatMinor(minor: number, currency: CurrencyCode): string {
  const negative = minor < 0;
  const absolute = Math.abs(minor);
  const whole = Math.trunc(absolute / 100);
  const fraction = absolute % 100;
  const locale = CURRENCY_LOCALE[currency];
  const grouped = new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(whole);
  const sample = new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    currencyDisplay: "narrowSymbol",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).formatToParts(0);
  const symbol = sample.find((part) => part.type === "currency")?.value ?? currency;
  const body = `${symbol}${grouped}.${String(fraction).padStart(2, "0")}`;
  return negative ? `-${body}` : body;
}

export function formatIsoDate(iso: string): string | null {
  const parsed = parseIsoDate(iso);
  if (!parsed) return null;
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(parsed);
}

export function addCalendarMonths(isoDate: string, months: number): string | null {
  const parsed = parseIsoDate(isoDate);
  if (!parsed || !Number.isSafeInteger(months)) return null;
  const day = parsed.getUTCDate();
  const target = new Date(Date.UTC(parsed.getUTCFullYear(), parsed.getUTCMonth() + months, 1));
  const lastDay = new Date(Date.UTC(target.getUTCFullYear(), target.getUTCMonth() + 1, 0)).getUTCDate();
  const result = new Date(Date.UTC(target.getUTCFullYear(), target.getUTCMonth(), Math.min(day, lastDay)));
  return result.toISOString().slice(0, 10);
}

export function monthLabels(count: number, firstMonth: string | null): string[] {
  return Array.from({ length: count }, (_, index) => monthLabel(index, firstMonth));
}

export function calculateCost(input: CostInput): CostResult {
  const remainingParts = [
    input.unpaidCommitmentsMinor,
    input.uncommittedWorkMinor,
    input.remainingContingencyMinor,
  ];
  const remaining = sumOptional(remainingParts);
  const remainingReason =
    remaining.reason ??
    (remaining.total === null
      ? "Remaining cost needs unpaid commitments, estimated uncommitted work and remaining contingency. A blank field stays unknown."
      : null);
  const final =
    remaining.total === null || input.paidToDateMinor === null
      ? null
      : addPair(input.paidToDateMinor, remaining.total);
  const finalReason =
    final === null
      ? remaining.total === null
        ? "Estimated final cost needs remaining cost."
        : input.paidToDateMinor === null
          ? "Estimated final cost needs paid-to-date. A blank field stays unknown."
          : "These amounts are too large to add safely."
      : null;
  const variance =
    final === null || input.approvedBudgetMinor === null ? null : addPair(final, -input.approvedBudgetMinor);
  const varianceReason =
    variance === null
      ? "Cost variance needs both estimated final cost and the approved budget."
      : null;

  return {
    remainingCostMinor: remaining.total,
    estimatedFinalCostMinor: final,
    costVarianceMinor: variance,
    remainingReason: remaining.total === null ? remainingReason : null,
    finalReason,
    varianceReason: variance === null ? varianceReason : null,
  };
}

export function calculateCashFlow(openingMinor: number | null, months: MonthInput[]): CashFlowResult {
  const computed: CashMonthResult[] = [];
  let opening = openingMinor;
  let priorBlocked = openingMinor === null;

  months.forEach((month, index) => {
    if (index === 0 && openingMinor === null) {
      computed.push(blockedMonth(month, "Opening cash is blank, so the cash series cannot start."));
      return;
    }
    if (priorBlocked) {
      computed.push(blockedMonth(month, "An earlier month is incomplete, so this closing balance is unknown."));
      return;
    }
    if (opening === null || month.inflowMinor === null || month.outflowMinor === null) {
      priorBlocked = true;
      computed.push(
        blockedMonth(
          month,
          month.inflowMinor === null || month.outflowMinor === null
            ? "This month is missing an inflow or an outflow."
            : "Opening cash for this month is unknown.",
        ),
      );
      return;
    }
    const inflowStep = addPair(opening, month.inflowMinor);
    const closing = inflowStep === null ? null : addPair(inflowStep, -month.outflowMinor);
    if (closing === null) {
      priorBlocked = true;
      computed.push(blockedMonth(month, "These amounts are too large to calculate safely."));
      return;
    }
    computed.push({
      label: month.label,
      openingMinor: opening,
      inflowMinor: month.inflowMinor,
      outflowMinor: month.outflowMinor,
      closingMinor: closing,
      status: "computed",
      blockedReason: null,
    });
    opening = closing;
  });

  return {
    months: computed,
    firstShortfall: firstShortfall(computed, openingMinor, months.length),
    fundingGap: fundingGap(computed, months.length),
  };
}

export function calculateScenario(
  cost: CostInput,
  openingMinor: number | null,
  months: MonthInput[],
  recovery: RecoveryInput,
): ScenarioResult {
  const baselineCost = calculateCost(cost);
  const baselineCash = calculateCashFlow(openingMinor, months);
  const issues = recoveryIssues(months, recovery);
  const impact = costImpact(recovery);
  const scenarioCost = applyCostImpact(baselineCost, impact.minor);
  const adjusted = issues.length === 0 ? adjustMonths(months, recovery) : { months: null, issues };
  const scenarioCash =
    adjusted.months === null ? null : calculateCashFlow(openingMinor, adjusted.months);
  const mergedIssues = [...issues, ...adjusted.issues.filter((issue) => !issues.some((item) => item.field === issue.field))];

  return {
    issues: mergedIssues,
    baselineCost,
    scenarioCost,
    totalCostImpactMinor: impact.minor,
    totalCostImpactReason: impact.reason,
    baselineCash,
    scenarioCash,
    nearTerm: nearTerm(baselineCash, scenarioCash, mergedIssues),
    completion: completion(recovery),
  };
}

export function isIsoDate(value: string): boolean {
  return parseIsoDate(value) !== null;
}

function parseAmount(raw: string, allowSign: boolean): MoneyParse {
  const trimmed = raw.trim();
  if (trimmed === "") return { ok: true, minor: null };
  let body = trimmed.replace(/[\s\u00a0]/g, "");
  let sign = 1;
  if (allowSign && body.startsWith("-")) {
    sign = -1;
    body = body.slice(1);
  }
  if (body.startsWith("+") || body.startsWith("-")) {
    return { ok: false, message: allowSign ? INVALID_SIGNED : INVALID_AMOUNT };
  }
  if (body.includes(",")) {
    if (!/^\d{1,3}(,\d{3})+(\.\d{1,2})?$/.test(body)) {
      return { ok: false, message: "Use commas only as thousands separators." };
    }
    body = body.replace(/,/g, "");
  }
  if (!/^\d+(\.\d{1,2})?$/.test(body)) {
    return { ok: false, message: allowSign ? INVALID_SIGNED : INVALID_AMOUNT };
  }
  const [whole, fraction = ""] = body.split(".");
  if (whole.length > 13) return { ok: false, message: TOO_LARGE };
  const minor = BigInt(whole) * BigInt(100) + BigInt(fraction.padEnd(2, "0"));
  const signed = minor * BigInt(sign);
  if (signed > BigInt(Number.MAX_SAFE_INTEGER) || signed < BigInt(Number.MIN_SAFE_INTEGER)) {
    return { ok: false, message: TOO_LARGE };
  }
  return { ok: true, minor: Number(signed) };
}

function parseIsoDate(value: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(Date.UTC(year, month - 1, day));
  if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) {
    return null;
  }
  return date;
}

function monthLabel(index: number, firstMonth: string | null): string {
  if (!firstMonth || !/^\d{4}-\d{2}$/.test(firstMonth)) return `Month ${index + 1}`;
  const year = Number(firstMonth.slice(0, 4));
  const month = Number(firstMonth.slice(5, 7));
  if (month < 1 || month > 12) return `Month ${index + 1}`;
  const date = new Date(Date.UTC(year, month - 1 + index, 1));
  return new Intl.DateTimeFormat("en-GB", { month: "short", year: "numeric", timeZone: "UTC" }).format(date);
}

function sumOptional(values: Array<number | null>): { total: number | null; reason: string | null } {
  if (values.some((value) => value === null)) return { total: null, reason: null };
  const total = values.reduce<number | null>((sum, value) => (sum === null || value === null ? null : addPair(sum, value)), 0);
  if (total === null) return { total: null, reason: "These amounts are too large to add safely." };
  return { total, reason: null };
}

function addPair(left: number, right: number): number | null {
  const total = left + right;
  return Number.isSafeInteger(total) ? total : null;
}

function blockedMonth(month: MonthInput, reason: string): CashMonthResult {
  return {
    label: month.label,
    openingMinor: null,
    inflowMinor: month.inflowMinor,
    outflowMinor: month.outflowMinor,
    closingMinor: null,
    status: "blocked",
    blockedReason: reason,
  };
}

function firstShortfall(months: CashMonthResult[], openingMinor: number | null, count: number): ShortfallResult {
  if (count === 0) {
    return { status: "unavailable", label: null, closingMinor: null, reason: "Add at least one month before a shortfall can be identified." };
  }
  if (openingMinor === null) {
    return { status: "unavailable", label: null, closingMinor: null, reason: "Opening cash is blank, so the first shortfall month is unknown." };
  }
  for (const month of months) {
    if (month.status === "blocked") {
      return {
        status: "unavailable",
        label: null,
        closingMinor: null,
        reason: "The cash series is incomplete, so the first shortfall month is unknown.",
      };
    }
    if (month.closingMinor !== null && month.closingMinor < 0) {
      return { status: "shortfall", label: month.label, closingMinor: month.closingMinor, reason: null };
    }
  }
  return { status: "none", label: null, closingMinor: null, reason: null };
}

function fundingGap(months: CashMonthResult[], count: number): FundingGapResult {
  if (count === 0 || months.some((month) => month.closingMinor === null)) {
    return {
      status: "unavailable",
      minor: null,
      reason: "The funding gap needs a closing balance for every modeled month.",
    };
  }
  const lowest = months.reduce((min, month) => Math.min(min, month.closingMinor ?? 0), 0);
  if (lowest >= 0) return { status: "none", minor: 0, reason: null };
  return { status: "deficit", minor: Math.abs(lowest), reason: null };
}

function costImpact(recovery: RecoveryInput): { minor: number | null; reason: string | null } {
  if (recovery.feesMinor === null || recovery.revisedCostChangeMinor === null) {
    return {
      minor: null,
      reason: "Enter fees and a revised cost change, including 0 where there is no change. Blank is unknown, not zero.",
    };
  }
  const total = addPair(recovery.feesMinor, recovery.revisedCostChangeMinor);
  if (total === null) return { minor: null, reason: "These amounts are too large to add safely." };
  return { minor: total, reason: null };
}

function applyCostImpact(baseline: CostResult, impactMinor: number | null): CostResult {
  if (impactMinor === null) {
    return {
      remainingCostMinor: null,
      estimatedFinalCostMinor: null,
      costVarianceMinor: null,
      remainingReason: "Scenario cost stays unknown until fees and the revised cost change are both entered.",
      finalReason: "Scenario final cost stays unknown until the cost impact is known.",
      varianceReason: "Scenario cost variance stays unknown until the scenario final cost is known.",
    };
  }
  const remaining = baseline.remainingCostMinor === null ? null : addPair(baseline.remainingCostMinor, impactMinor);
  const final = baseline.estimatedFinalCostMinor === null ? null : addPair(baseline.estimatedFinalCostMinor, impactMinor);
  const approvedBudget =
    baseline.estimatedFinalCostMinor === null || baseline.costVarianceMinor === null
      ? null
      : addPair(baseline.estimatedFinalCostMinor, -baseline.costVarianceMinor);
  const variance = final === null || approvedBudget === null ? null : addPair(final, -approvedBudget);
  return {
    remainingCostMinor: remaining,
    estimatedFinalCostMinor: final,
    costVarianceMinor: variance,
    remainingReason:
      remaining === null ? "Scenario remaining cost needs a complete baseline remaining cost." : null,
    finalReason: final === null ? "Scenario final cost needs a complete baseline final cost." : null,
    varianceReason: variance === null ? "Scenario cost variance needs the approved budget and the scenario final cost." : null,
  };
}

function recoveryIssues(months: MonthInput[], recovery: RecoveryInput): FieldIssue[] {
  if (recovery.kind === "additional_funding") return fundingIssues(months, recovery);
  return deferralIssues(months, recovery);
}

function fundingIssues(months: MonthInput[], recovery: RecoveryInput): FieldIssue[] {
  const issues: FieldIssue[] = [];
  if (recovery.fundingMinor === null || recovery.fundingMinor <= 0) {
    issues.push({ field: "funding", message: "Enter the additional funding as a positive amount." });
  }
  if (recovery.fundingMonthIndex === null || recovery.fundingMonthIndex < 0 || recovery.fundingMonthIndex >= months.length) {
    issues.push({ field: "fundingMonth", message: "Choose the month that receives the funding." });
  } else if (months[recovery.fundingMonthIndex]?.inflowMinor === null) {
    issues.push({
      field: "fundingMonth",
      message: "Enter that month's inflow, or 0 if this funding is the only inflow.",
    });
  }
  return issues;
}

function deferralIssues(months: MonthInput[], recovery: RecoveryInput): FieldIssue[] {
  const issues: FieldIssue[] = [];
  const label = recovery.kind === "scope_deferral" ? "scope amount" : "deferred amount";
  if (recovery.deferredAmountMinor === null || recovery.deferredAmountMinor <= 0) {
    issues.push({ field: "deferredAmount", message: `Enter the ${label} to move between months.` });
  }
  if (!validIndex(recovery.deferFromIndex, months.length)) {
    issues.push({ field: "deferFrom", message: "Choose the month the cash currently leaves." });
  }
  if (!validIndex(recovery.deferToIndex, months.length)) {
    issues.push({ field: "deferTo", message: "Choose the month the cash moves to. Add a month if the horizon is too short." });
  }
  if (
    recovery.deferFromIndex !== null &&
    recovery.deferToIndex !== null &&
    recovery.deferFromIndex === recovery.deferToIndex
  ) {
    issues.push({ field: "deferTo", message: "Choose a different month. A deferral has to move cash in time." });
  }
  if (validIndex(recovery.deferFromIndex, months.length) && recovery.deferredAmountMinor !== null) {
    const outflow = months[recovery.deferFromIndex].outflowMinor;
    if (outflow === null) {
      issues.push({ field: "deferFrom", message: "Enter that month's outflow, or 0 if nothing is planned yet." });
    } else if (recovery.deferredAmountMinor > outflow) {
      issues.push({ field: "deferredAmount", message: "The amount moved is larger than that month's outflow." });
    }
  }
  if (validIndex(recovery.deferToIndex, months.length) && months[recovery.deferToIndex].outflowMinor === null) {
    issues.push({ field: "deferTo", message: "Enter the destination month's outflow, or 0 if nothing else is planned." });
  }
  return issues;
}

function adjustMonths(months: MonthInput[], recovery: RecoveryInput): { months: MonthInput[] | null; issues: FieldIssue[] } {
  if (recovery.kind === "additional_funding") {
    const index = recovery.fundingMonthIndex;
    if (index === null || recovery.fundingMinor === null || months[index]?.inflowMinor === null) {
      return { months: null, issues: [] };
    }
    const next = months.map((month) => ({ ...month }));
    const inflow = addPair(next[index].inflowMinor ?? 0, recovery.fundingMinor);
    if (inflow === null) return { months: null, issues: [{ field: "funding", message: "The funding amount is too large to add." }] };
    next[index] = { ...next[index], inflowMinor: inflow };
    return { months: next, issues: [] };
  }
  const from = recovery.deferFromIndex;
  const to = recovery.deferToIndex;
  const amount = recovery.deferredAmountMinor;
  if (from === null || to === null || amount === null || months[from]?.outflowMinor === null || months[to]?.outflowMinor === null) {
    return { months: null, issues: [] };
  }
  const reduced = addPair(months[from].outflowMinor ?? 0, -amount);
  const increased = addPair(months[to].outflowMinor ?? 0, amount);
  if (reduced === null || increased === null) {
    return { months: null, issues: [{ field: "deferredAmount", message: "The moved amount is too large to calculate." }] };
  }
  const next = months.map((month) => ({ ...month }));
  next[from] = { ...next[from], outflowMinor: reduced };
  next[to] = { ...next[to], outflowMinor: increased };
  return { months: next, issues: [] };
}

function nearTerm(baseline: CashFlowResult, scenario: CashFlowResult | null, issues: FieldIssue[]): NearTermResult {
  const baselineLow = lowestClosing(baseline.months);
  if (baseline.months.length === 0) {
    return emptyNearTerm("Add at least one month.");
  }
  if (issues.length > 0 || scenario === null) {
    return {
      baselineClosingMinor: baselineLow.minor,
      scenarioClosingMinor: null,
      baselineLabel: baselineLow.label,
      scenarioLabel: null,
      impactMinor: null,
      reason: "Near-term cash impact stays unknown until the scenario cash series can be calculated.",
    };
  }
  const scenarioLow = lowestClosing(scenario.months);
  if (baselineLow.minor === null || scenarioLow.minor === null) {
    return {
      baselineClosingMinor: baselineLow.minor,
      scenarioClosingMinor: scenarioLow.minor,
      baselineLabel: baselineLow.label,
      scenarioLabel: scenarioLow.label,
      impactMinor: null,
      reason: "Near-term cash needs a closing balance for each month in the first three modeled months.",
    };
  }
  const impact = addPair(scenarioLow.minor, -baselineLow.minor);
  return {
    baselineClosingMinor: baselineLow.minor,
    scenarioClosingMinor: scenarioLow.minor,
    baselineLabel: baselineLow.label,
    scenarioLabel: scenarioLow.label,
    impactMinor: impact,
    reason: impact === null ? "The cash difference is too large to calculate safely." : null,
  };
}

function lowestClosing(months: CashMonthResult[]): { minor: number | null; label: string | null } {
  const window = months.slice(0, NEAR_TERM_MONTHS);
  if (window.length === 0 || window.some((month) => month.closingMinor === null)) {
    return { minor: null, label: null };
  }
  let lowest = window[0];
  for (const month of window) {
    if ((month.closingMinor ?? 0) < (lowest.closingMinor ?? 0)) lowest = month;
  }
  return { minor: lowest.closingMinor, label: lowest.label };
}

function emptyNearTerm(reason: string): NearTermResult {
  return {
    baselineClosingMinor: null,
    scenarioClosingMinor: null,
    baselineLabel: null,
    scenarioLabel: null,
    impactMinor: null,
    reason,
  };
}

function completion(recovery: RecoveryInput): CompletionResult {
  if (recovery.scheduleImpactMonths === null) {
    return {
      status: "unknown",
      baselineDate: recovery.targetCompletionDate,
      scenarioDate: null,
      impactMonths: null,
      reason: "Schedule impact was left blank, so the completion-date effect stays unknown.",
    };
  }
  if (recovery.targetCompletionDate === null) {
    return {
      status: "unknown",
      baselineDate: null,
      scenarioDate: null,
      impactMonths: recovery.scheduleImpactMonths,
      reason: "Enter a target completion date to turn the schedule change into a date.",
    };
  }
  if (!isIsoDate(recovery.targetCompletionDate)) {
    return {
      status: "unknown",
      baselineDate: null,
      scenarioDate: null,
      impactMonths: recovery.scheduleImpactMonths,
      reason: "The target completion date is not a valid calendar date.",
    };
  }
  const scenarioDate = addCalendarMonths(recovery.targetCompletionDate, recovery.scheduleImpactMonths);
  if (!scenarioDate) {
    return {
      status: "unknown",
      baselineDate: recovery.targetCompletionDate,
      scenarioDate: null,
      impactMonths: recovery.scheduleImpactMonths,
      reason: "The shifted completion date could not be calculated.",
    };
  }
  return {
    status: "dated",
    baselineDate: recovery.targetCompletionDate,
    scenarioDate,
    impactMonths: recovery.scheduleImpactMonths,
    reason: null,
  };
}

function validIndex(index: number | null, length: number): index is number {
  return index !== null && index >= 0 && index < length;
}
