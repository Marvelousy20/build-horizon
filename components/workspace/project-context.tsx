"use client";

import { createContext, useContext, useMemo, useSyncExternalStore, type ReactNode } from "react";
import type { Project, ProjectDraft, ScenarioNote } from "@/lib/domain/types";
import {
  addLocalNote,
  createLocalProject,
  deleteLocalProject,
  parseNotes,
  parseProjects,
  readNoteSnapshot,
  readProjectSnapshot,
  removeLocalNote,
  subscribeNotes,
  subscribeProjects,
  updateLocalProject,
} from "@/lib/storage/local-store";

interface ProjectStore {
  ready: boolean;
  projects: Project[];
  create: (draft: ProjectDraft) => Project;
  update: (id: string, draft: ProjectDraft) => Project;
  remove: (id: string) => void;
}

const ProjectContext = createContext<ProjectStore | null>(null);

export function ProjectProvider({ children }: { children: ReactNode }) {
  const raw = useSyncExternalStore(subscribeProjects, readProjectSnapshot, () => null);
  const projects = useMemo(() => (raw === null ? null : parseProjects(raw)), [raw]);
  const value = useMemo<ProjectStore>(
    () => ({
      ready: projects !== null,
      projects: projects ?? [],
      create: (draft) => createLocalProject(draft, projects ?? []),
      update: (id, draft) => updateLocalProject(id, draft, projects ?? []),
      remove: (id) => deleteLocalProject(id, projects ?? []),
    }),
    [projects],
  );
  return <ProjectContext.Provider value={value}>{children}</ProjectContext.Provider>;
}

export function useProjects(): ProjectStore {
  const store = useContext(ProjectContext);
  if (!store) throw new Error("Project storage is only available inside the workspace.");
  return store;
}

export function useScenarioNotes(projectId: string): {
  ready: boolean;
  notes: ScenarioNote[];
  add: (body: string) => void;
  remove: (noteId: string) => void;
} {
  const raw = useSyncExternalStore(subscribeNotes, readNoteSnapshot, () => null);
  const notes = useMemo(() => {
    if (raw === null) return null;
    return parseNotes(raw).filter((note) => note.projectId === projectId);
  }, [projectId, raw]);
  return {
    ready: notes !== null,
    notes: notes ?? [],
    add: (body) => addLocalNote(projectId, body, parseNotes(readNoteSnapshot())),
    remove: (noteId) => removeLocalNote(noteId, parseNotes(readNoteSnapshot())),
  };
}
