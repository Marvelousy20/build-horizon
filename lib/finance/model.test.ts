import assert from "node:assert/strict";
import test from "node:test";
import {
  addCalendarMonths,
  calculateCashFlow,
  calculateCost,
  calculateScenario,
  formatMinor,
  parseMoneyInput,
  parseSignedMoneyInput,
  type CostInput,
  type MonthInput,
  type RecoveryInput,
} from "./model.ts";

const blankCost = (): CostInput => ({
  paidToDateMinor: null,
  unpaidCommitmentsMinor: null,
  uncommittedWorkMinor: null,
  remainingContingencyMinor: null,
  approvedBudgetMinor: null,
});

test("blank cost inputs stay unknown instead of becoming zero", () => {
  const result = calculateCost({
    ...blankCost(),
    paidToDateMinor: 0,
    unpaidCommitmentsMinor: null,
    uncommittedWorkMinor: 0,
    remainingContingencyMinor: 0,
  });
  assert.equal(result.remainingCostMinor, null);
  assert.equal(result.estimatedFinalCostMinor, null);
  assert.equal(result.costVarianceMinor, null);
});

test("remaining cost and estimated final cost use mutually exclusive categories", () => {
  const result = calculateCost({
    paidToDateMinor: 1_000_000,
    unpaidCommitmentsMinor: 200_000,
    uncommittedWorkMinor: 300_000,
    remainingContingencyMinor: 50_000,
    approvedBudgetMinor: 1_500_000,
  });
  assert.equal(result.remainingCostMinor, 550_000);
  assert.equal(result.estimatedFinalCostMinor, 1_550_000);
  assert.equal(result.costVarianceMinor, 50_000);
});

test("a negative closing balance identifies the first shortfall and the funding gap", () => {
  const result = calculateCashFlow(100_000, [
    month("Month 1", 0, 150_000),
    month("Month 2", 20_000, 10_000),
  ]);
  assert.equal(result.months[0]?.closingMinor, -50_000);
  assert.equal(result.months[1]?.closingMinor, -40_000);
  assert.equal(result.firstShortfall.status, "shortfall");
  assert.equal(result.firstShortfall.label, "Month 1");
  assert.equal(result.fundingGap.status, "deficit");
  assert.equal(result.fundingGap.minor, 50_000);
});

test("a complete series with no negative closing has no funding gap", () => {
  const result = calculateCashFlow(80_000, [month("Month 1", 10_000, 25_000), month("Month 2", 0, 5_000)]);
  assert.equal(result.months[1]?.closingMinor, 60_000);
  assert.equal(result.firstShortfall.status, "none");
  assert.equal(result.fundingGap.status, "none");
  assert.equal(result.fundingGap.minor, 0);
});

test("a missing inflow blocks that month and every month after it", () => {
  const result = calculateCashFlow(100_000, [
    month("Month 1", 0, 10_000),
    month("Month 2", null, 10_000),
    month("Month 3", 0, 0),
  ]);
  assert.equal(result.months[0]?.closingMinor, 90_000);
  assert.equal(result.months[1]?.status, "blocked");
  assert.equal(result.months[2]?.status, "blocked");
  assert.equal(result.months[2]?.closingMinor, null);
  assert.equal(result.firstShortfall.status, "unavailable");
  assert.equal(result.fundingGap.status, "unavailable");
  assert.equal(result.fundingGap.minor, null);
});

test("additional funding can remove a shortfall without reducing construction cost", () => {
  const cost: CostInput = {
    paidToDateMinor: 500_000,
    unpaidCommitmentsMinor: 100_000,
    uncommittedWorkMinor: 50_000,
    remainingContingencyMinor: 0,
    approvedBudgetMinor: 650_000,
  };
  const months = [month("Month 1", 0, 25_000)];
  const result = calculateScenario(cost, 10_000, months, {
    ...emptyRecovery("additional_funding"),
    fundingMinor: 20_000,
    fundingMonthIndex: 0,
    feesMinor: 0,
    revisedCostChangeMinor: 0,
  });
  assert.equal(result.issues.length, 0);
  assert.equal(result.baselineCash.firstShortfall.status, "shortfall");
  assert.equal(result.scenarioCash?.months[0]?.closingMinor, 5_000);
  assert.equal(result.scenarioCash?.firstShortfall.status, "none");
  assert.equal(result.totalCostImpactMinor, 0);
  assert.equal(result.scenarioCost.estimatedFinalCostMinor, result.baselineCost.estimatedFinalCostMinor);
});

test("funding fees and an explicit cost change alter cost separately from liquidity", () => {
  const result = calculateScenario(sampleCost(), 0, [month("Month 1", 0, 0)], {
    ...emptyRecovery("additional_funding"),
    fundingMinor: 80_000,
    fundingMonthIndex: 0,
    feesMinor: 5_000,
    revisedCostChangeMinor: -20_000,
  });
  assert.equal(result.totalCostImpactMinor, -15_000);
  assert.equal(result.scenarioCost.estimatedFinalCostMinor, (result.baselineCost.estimatedFinalCostMinor ?? 0) - 15_000);
  assert.equal(result.scenarioCash?.months[0]?.inflowMinor, 80_000);
});

test("blank fees keep the cost impact unknown", () => {
  const result = calculateScenario(sampleCost(), 10_000, [month("Month 1", 0, 0)], {
    ...emptyRecovery("additional_funding"),
    fundingMinor: 5_000,
    fundingMonthIndex: 0,
    feesMinor: null,
    revisedCostChangeMinor: 0,
  });
  assert.equal(result.totalCostImpactMinor, null);
  assert.equal(result.scenarioCost.estimatedFinalCostMinor, null);
  assert.equal(result.scenarioCash?.months[0]?.inflowMinor, 5_000);
});

test("supplier deferral moves cash timing and leaves cost unchanged when no cost change is entered as zero", () => {
  const months = [month("Month 1", 0, 80_000), month("Month 2", 100_000, 0)];
  const result = calculateScenario(sampleCost(), 50_000, months, {
    ...emptyRecovery("supplier_deferral"),
    deferredAmountMinor: 40_000,
    deferFromIndex: 0,
    deferToIndex: 1,
    feesMinor: 0,
    revisedCostChangeMinor: 0,
    scheduleImpactMonths: 0,
    targetCompletionDate: "2026-06-30",
  });
  assert.equal(result.issues.length, 0);
  assert.equal(result.baselineCash.firstShortfall.label, "Month 1");
  assert.equal(result.scenarioCash?.months[0]?.outflowMinor, 40_000);
  assert.equal(result.scenarioCash?.months[0]?.closingMinor, 10_000);
  assert.equal(result.scenarioCash?.months[1]?.outflowMinor, 40_000);
  assert.equal(result.scenarioCash?.firstShortfall.status, "none");
  assert.equal(result.baselineCash.fundingGap.minor, 30_000);
  assert.equal(result.scenarioCash?.fundingGap.status, "none");
  assert.equal(result.totalCostImpactMinor, 0);
  assert.equal(result.completion.status, "dated");
  assert.equal(result.completion.scenarioDate, "2026-06-30");
  assert.equal(result.nearTerm.baselineClosingMinor, -30_000);
  assert.equal(result.nearTerm.scenarioClosingMinor, 10_000);
  assert.equal(result.nearTerm.impactMinor, 40_000);
});

test("deferral is rejected when it exceeds the source month outflow", () => {
  const result = calculateScenario(sampleCost(), 10_000, [month("Month 1", 0, 5_000), month("Month 2", 0, 0)], {
    ...emptyRecovery("supplier_deferral"),
    deferredAmountMinor: 8_000,
    deferFromIndex: 0,
    deferToIndex: 1,
    feesMinor: 0,
    revisedCostChangeMinor: 0,
  });
  assert.equal(result.scenarioCash, null);
  assert.ok(result.issues.some((issue) => issue.field === "deferredAmount"));
});

test("scope deferral can change final cost only through the entered revision", () => {
  const result = calculateScenario(sampleCost(), 40_000, [month("Month 1", 0, 30_000), month("Month 2", 0, 0)], {
    ...emptyRecovery("scope_deferral"),
    deferredAmountMinor: 12_000,
    deferFromIndex: 0,
    deferToIndex: 1,
    feesMinor: 1_000,
    revisedCostChangeMinor: -25_000,
    scheduleImpactMonths: null,
    targetCompletionDate: "2026-11-30",
  });
  assert.equal(result.totalCostImpactMinor, -24_000);
  assert.equal(result.scenarioCash?.months[0]?.outflowMinor, 18_000);
  assert.equal(result.scenarioCash?.months[1]?.outflowMinor, 12_000);
  assert.equal(result.completion.status, "unknown");
  assert.equal(result.completion.scenarioDate, null);
});

test("schedule impact shifts the completion date without assuming a blank field is zero", () => {
  assert.equal(addCalendarMonths("2026-01-31", 1), "2026-02-28");
  assert.equal(addCalendarMonths("2024-01-31", 1), "2024-02-29");
  assert.equal(addCalendarMonths("2026-02-31", 1), null);
  const dated = calculateScenario(sampleCost(), null, [], {
    ...emptyRecovery("scope_deferral"),
    scheduleImpactMonths: 2,
    targetCompletionDate: "2026-01-31",
  });
  assert.equal(dated.completion.scenarioDate, "2026-03-31");
  const unknown = calculateScenario(sampleCost(), null, [], {
    ...emptyRecovery("scope_deferral"),
    scheduleImpactMonths: null,
    targetCompletionDate: "2026-01-31",
  });
  assert.equal(unknown.completion.status, "unknown");
});

test("money parsing preserves minor units and rejects blanks as zero", () => {
  assert.deepEqual(parseMoneyInput(""), { ok: true, minor: null });
  assert.deepEqual(parseMoneyInput("0"), { ok: true, minor: 0 });
  assert.deepEqual(parseMoneyInput("10.5"), { ok: true, minor: 1_050 });
  assert.deepEqual(parseMoneyInput("1,234.56"), { ok: true, minor: 123_456 });
  assert.equal(parseMoneyInput("-1").ok, false);
  assert.equal(parseMoneyInput("10.555").ok, false);
  assert.deepEqual(parseSignedMoneyInput("-20.5"), { ok: true, minor: -2_050 });
  assert.equal(formatMinor(123_456_789, "NGN"), "₦1,234,567.89");
  assert.equal(formatMinor(-105_000, "NGN"), "-₦1,050.00");
  assert.equal(formatMinor(0, "USD"), "$0.00");
});

function month(label: string, inflowMinor: number | null, outflowMinor: number | null): MonthInput {
  return { label, inflowMinor, outflowMinor };
}

function sampleCost(): CostInput {
  return {
    paidToDateMinor: 200_000,
    unpaidCommitmentsMinor: 80_000,
    uncommittedWorkMinor: 40_000,
    remainingContingencyMinor: 10_000,
    approvedBudgetMinor: 300_000,
  };
}

function emptyRecovery(kind: RecoveryInput["kind"]): RecoveryInput {
  return {
    kind,
    fundingMinor: null,
    fundingMonthIndex: null,
    deferredAmountMinor: null,
    deferFromIndex: null,
    deferToIndex: null,
    feesMinor: null,
    revisedCostChangeMinor: null,
    scheduleImpactMonths: null,
    targetCompletionDate: null,
  };
}
