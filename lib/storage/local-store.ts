import type { Project, ProjectDraft, ScenarioNote } from "../domain/types";
import { isCurrencyCode, isIsoDate } from "../finance/model";

const PROJECT_KEY = "buildhorizon.projects.v1";
const NOTE_KEY = "buildhorizon.scenario-notes.v1";
export const PROJECT_EVENT = "buildhorizon-projects";
export const NOTE_EVENT = "buildhorizon-notes";
export const MAX_LOCAL_PROJECTS = 30;

export function subscribeProjects(onStoreChange: () => void): () => void {
  const handler = () => onStoreChange();
  window.addEventListener("storage", handler);
  window.addEventListener(PROJECT_EVENT, handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener(PROJECT_EVENT, handler);
  };
}

export function subscribeNotes(onStoreChange: () => void): () => void {
  const handler = () => onStoreChange();
  window.addEventListener("storage", handler);
  window.addEventListener(NOTE_EVENT, handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener(NOTE_EVENT, handler);
  };
}

export function readProjectSnapshot(): string {
  return window.localStorage.getItem(PROJECT_KEY) ?? "";
}

export function readNoteSnapshot(): string {
  return window.localStorage.getItem(NOTE_KEY) ?? "";
}

export function parseProjects(raw: string): Project[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isProject);
  } catch {
    return [];
  }
}

export function parseNotes(raw: string): ScenarioNote[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isNote);
  } catch {
    return [];
  }
}

export function createLocalProject(draft: ProjectDraft, existing: Project[]): Project {
  if (existing.length >= MAX_LOCAL_PROJECTS) {
    throw new Error(`This browser preview stores up to ${MAX_LOCAL_PROJECTS} projects. Delete one before adding another.`);
  }
  const now = new Date().toISOString();
  const project: Project = { ...draft, id: crypto.randomUUID(), status: "local_draft", createdAt: now, updatedAt: now };
  writeProjects([project, ...existing]);
  return project;
}

export function updateLocalProject(id: string, draft: ProjectDraft, existing: Project[]): Project {
  const current = existing.find((project) => project.id === id);
  if (!current) throw new Error("That project is not stored in this browser.");
  const next: Project = { ...current, ...draft, updatedAt: new Date().toISOString() };
  writeProjects(existing.map((project) => (project.id === id ? next : project)));
  return next;
}

export function deleteLocalProject(id: string, existing: Project[]): void {
  writeProjects(existing.filter((project) => project.id !== id));
  const notes = parseNotes(readNoteSnapshot()).filter((note) => note.projectId !== id);
  writeNotes(notes);
}

export function addLocalNote(projectId: string, body: string, existing: ScenarioNote[]): ScenarioNote {
  const note: ScenarioNote = {
    id: crypto.randomUUID(),
    projectId,
    body,
    createdAt: new Date().toISOString(),
  };
  writeNotes([note, ...existing]);
  return note;
}

export function removeLocalNote(noteId: string, existing: ScenarioNote[]): void {
  writeNotes(existing.filter((note) => note.id !== noteId));
}

function writeProjects(projects: Project[]): void {
  writeItem(PROJECT_KEY, JSON.stringify(projects));
  window.dispatchEvent(new Event(PROJECT_EVENT));
}

function writeNotes(notes: ScenarioNote[]): void {
  writeItem(NOTE_KEY, JSON.stringify(notes));
  window.dispatchEvent(new Event(NOTE_EVENT));
}

function writeItem(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    throw new Error("This browser could not store the change. Check that site storage is allowed.");
  }
}

function isProject(value: unknown): value is Project {
  if (!isRecord(value)) return false;
  return (
    typeof value.id === "string" &&
    value.id.length > 0 &&
    typeof value.name === "string" &&
    (value.location === null || typeof value.location === "string") &&
    typeof value.currency === "string" &&
    isCurrencyCode(value.currency) &&
    isMinor(value.approvedBudgetMinor) &&
    isDateOrNull(value.startDate) &&
    isDateOrNull(value.targetCompletionDate) &&
    isDateOrNull(value.reportingDate) &&
    isMinor(value.availableFundingMinor) &&
    value.status === "local_draft" &&
    typeof value.createdAt === "string" &&
    typeof value.updatedAt === "string"
  );
}

function isNote(value: unknown): value is ScenarioNote {
  if (!isRecord(value)) return false;
  return (
    typeof value.id === "string" &&
    typeof value.projectId === "string" &&
    typeof value.body === "string" &&
    typeof value.createdAt === "string"
  );
}

function isMinor(value: unknown): value is number | null {
  return value === null || (typeof value === "number" && Number.isSafeInteger(value) && value >= 0);
}

function isDateOrNull(value: unknown): value is string | null {
  return value === null || (typeof value === "string" && isIsoDate(value));
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}
