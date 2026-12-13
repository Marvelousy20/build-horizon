import type { DocumentCategory } from "../documents/selection";
import type { CurrencyCode, RecoveryKind } from "../finance/model";

export type { CurrencyCode, RecoveryKind, DocumentCategory };

export type IsoDate = string;
export type IsoDateTime = string;

export type ProjectStatus = "local_draft";

export interface ProjectDraft {
  name: string;
  location: string | null;
  currency: CurrencyCode;
  approvedBudgetMinor: number | null;
  startDate: IsoDate | null;
  targetCompletionDate: IsoDate | null;
  reportingDate: IsoDate | null;
  availableFundingMinor: number | null;
}

export interface Project extends ProjectDraft {
  id: string;
  status: ProjectStatus;
  createdAt: IsoDateTime;
  updatedAt: IsoDateTime;
}

export type ExtractionStatus = "not_requested" | "pending" | "extracted" | "failed";
export type ReviewStatus = "unreviewed" | "confirmed" | "corrected" | "rejected";

export interface SourceReference {
  sourceId: string;
  documentId: string;
  version: string | null;
  locator: string | null;
}

/** Document record produced by a document service. Selecting a file in the browser does not create one. */
export interface DocumentReference {
  id: string;
  projectId: string;
  category: DocumentCategory;
  filename: string;
  mediaType: string | null;
  byteSize: number | null;
  currency: CurrencyCode | null;
  documentDate: IsoDate | null;
  version: string | null;
  locator: string | null;
  extractionStatus: ExtractionStatus;
  reviewStatus: ReviewStatus;
  source: SourceReference | null;
}

export interface BudgetLine {
  id: string;
  projectId: string;
  code: string | null;
  description: string;
  approvedMinor: number | null;
  currency: CurrencyCode;
  source: SourceReference | null;
}

export interface Commitment {
  id: string;
  projectId: string;
  budgetLineId: string | null;
  supplier: string | null;
  committedMinor: number | null;
  currency: CurrencyCode;
  source: SourceReference | null;
}

export interface InvoiceRecord {
  id: string;
  projectId: string;
  budgetLineId: string | null;
  commitmentId: string | null;
  invoiceNumber: string | null;
  invoicedMinor: number | null;
  currency: CurrencyCode;
  source: SourceReference | null;
}

export interface Payment {
  id: string;
  projectId: string;
  invoiceId: string | null;
  commitmentId: string | null;
  paidMinor: number | null;
  currency: CurrencyCode;
  paidOn: IsoDate | null;
  source: SourceReference | null;
}

export interface ProgressRecord {
  id: string;
  projectId: string;
  budgetLineId: string | null;
  description: string | null;
  percentComplete: number | null;
  asOf: IsoDate | null;
  source: SourceReference | null;
}

export type ReconciliationIssueKind =
  | "duplicate"
  | "currency_difference"
  | "tax_or_retention_ambiguity"
  | "scope_change"
  | "missing_evidence"
  | "conflict";

export type ReconciliationMatchStatus = "matched" | "unmatched" | "conflicting" | "missing" | "confirmed";

export interface ReconciliationIssue {
  id: string;
  projectId: string;
  kind: ReconciliationIssueKind;
  status: ReconciliationMatchStatus;
  summary: string;
  budgetLineId: string | null;
  commitmentId: string | null;
  invoiceId: string | null;
  paymentId: string | null;
  progressRecordId: string | null;
  sources: SourceReference[];
}

export interface CashFlowMonth {
  period: string;
  openingMinor: number | null;
  inflowMinor: number | null;
  outflowMinor: number | null;
  closingMinor: number | null;
  currency: CurrencyCode;
}

export interface ForecastVersion {
  id: string;
  projectId: string;
  asOf: IsoDate | null;
  currency: CurrencyCode;
  approvedBudgetMinor: number | null;
  paidToDateMinor: number | null;
  unpaidCommitmentsMinor: number | null;
  uncommittedWorkMinor: number | null;
  contingencyMinor: number | null;
  estimatedFinalCostMinor: number | null;
  costVarianceMinor: number | null;
  availableFundingMinor: number | null;
  remainingCashRequirementMinor: number | null;
  fundingGapMinor: number | null;
  cashFlow: CashFlowMonth[];
  basis: string | null;
}

export interface Scenario {
  id: string;
  projectId: string;
  name: string;
  kind: RecoveryKind;
  baselineForecastId: string | null;
  assumptionsNote: string | null;
  feesMinor: number | null;
  revisedCostChangeMinor: number | null;
  scheduleImpactMonths: number | null;
  createdAt: IsoDateTime;
}

export type DecisionStatus = "draft" | "pending_review" | "approved" | "rejected" | "unavailable";

export interface Decision {
  id: string;
  projectId: string;
  scenarioId: string | null;
  status: DecisionStatus;
  rationale: string | null;
  evidence: SourceReference[];
  approverRole: string | null;
  decidedAt: IsoDateTime | null;
  forecastVersionId: string | null;
}

export type ReviewerRole = "developer" | "quantity_surveyor" | "project_manager" | "accountant";
export type ReviewAction = "confirm" | "correct" | "reject" | "note";

export interface Review {
  id: string;
  projectId: string;
  subjectType: "budget_line" | "commitment" | "invoice" | "payment" | "progress" | "forecast";
  subjectId: string;
  role: ReviewerRole;
  action: ReviewAction;
  note: string | null;
  createdAt: IsoDateTime;
}

export interface ScenarioNote {
  id: string;
  projectId: string;
  body: string;
  createdAt: IsoDateTime;
}

export type ServiceResult<T> =
  | { status: "ready"; data: T }
  | { status: "empty"; reason: string }
  | { status: "unavailable"; reason: string };
