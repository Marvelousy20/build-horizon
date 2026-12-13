import type {
  Decision,
  DocumentReference,
  ForecastVersion,
  Project,
  ProjectDraft,
  ReconciliationIssue,
  ReconciliationMatchStatus,
  ScenarioNote,
  ServiceResult,
} from "./types";

/**
 * Integration boundary for a future project API.
 * The local implementation stores non-sensitive setup metadata in the browser.
 * It must not be replaced with a client that calls an invented endpoint.
 */
export interface ProjectRepository {
  list(): Promise<Project[]>;
  get(id: string): Promise<Project | null>;
  create(draft: ProjectDraft): Promise<Project>;
  update(id: string, draft: ProjectDraft): Promise<Project>;
  delete(id: string): Promise<void>;
}

/** Future document service. Local file selection is not an implementation of this interface. */
export interface DocumentRepository {
  list(projectId: string): Promise<ServiceResult<DocumentReference[]>>;
}

export interface ReconciliationRepository {
  list(projectId: string, filter: ReconciliationMatchStatus | "all"): Promise<ServiceResult<ReconciliationIssue[]>>;
}

export interface ForecastRepository {
  current(projectId: string): Promise<ServiceResult<ForecastVersion>>;
  compare(projectId: string, fromVersionId: string, toVersionId: string): Promise<ServiceResult<ForecastVersion[]>>;
}

export interface DecisionRepository {
  list(projectId: string): Promise<ServiceResult<Decision[]>>;
}

export interface ScenarioNoteRepository {
  list(projectId: string): Promise<ScenarioNote[]>;
  add(projectId: string, body: string): Promise<ScenarioNote>;
  remove(projectId: string, noteId: string): Promise<void>;
  removeProject(projectId: string): Promise<void>;
}

export interface ContactMessage {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export type ContactSubmission =
  | { status: "accepted" }
  | { status: "email"; href: string }
  | { status: "error"; reason: string };

export interface ContactGateway {
  submit(message: ContactMessage): Promise<ContactSubmission>;
}

export interface BillingGateway {
  describe(): { checkout: "unavailable"; reason: string };
}
