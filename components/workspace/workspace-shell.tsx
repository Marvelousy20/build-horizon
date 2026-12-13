"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import { previewNotice, projectNav } from "@/lib/content/site";
import { ProjectProvider, useProjects } from "@/components/workspace/project-context";

export function WorkspaceShell({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <ProjectProvider>
      <div className="min-h-dvh bg-chalk text-petrol lg:grid lg:grid-cols-[220px_minmax(0,1fr)]">
        <div className="hidden border-r border-mist bg-chalk lg:block">
          <Suspense fallback={<p className="p-4 text-[13px] text-steel">Opening navigation.</p>}>
            <WorkspaceNav />
          </Suspense>
        </div>
        <div className="min-w-0">
          <Suspense fallback={<div className="flex h-14 items-center border-b border-mist px-4 text-[14px]">Workspace</div>}>
            <WorkspaceTopBar onMenu={() => setMenuOpen(true)} />
          </Suspense>
          {menuOpen ? (
            <div className="border-b border-mist bg-chalk lg:hidden">
              <Suspense fallback={null}>
                <WorkspaceNav mobile onClose={() => setMenuOpen(false)} />
              </Suspense>
            </div>
          ) : null}
          <p className="border-b border-mist px-4 py-2 text-[13px] leading-5 text-steel">{previewNotice}</p>
          <div id="content" className="min-w-0 px-4 py-4 md:px-6 md:py-5">
            {children}
          </div>
        </div>
      </div>
    </ProjectProvider>
  );
}

function WorkspaceNav({ mobile = false, onClose }: { mobile?: boolean; onClose?: () => void }) {
  const pathname = usePathname();
  const router = useRouter();
  const { ready, projects } = useProjects();
  const { id, segment } = parseWorkspacePath(pathname);
  const closeButton = useRef<HTMLButtonElement>(null);
  const pathOnOpen = useRef(pathname);

  useEffect(() => {
    if (mobile) closeButton.current?.focus();
  }, [mobile]);

  useEffect(() => {
    if (!mobile) return;
    if (pathOnOpen.current !== pathname) onClose?.();
  }, [mobile, onClose, pathname]);

  useEffect(() => {
    if (!mobile) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose?.();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [mobile, onClose]);

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-mist px-4 py-3">
        <Link href="/" className="text-[15px] tracking-tight" onClick={onClose}>
          <span className="font-medium">Build</span>
          <span className="font-display italic">Horizon</span>
        </Link>
        {mobile ? (
          <button ref={closeButton} type="button" className="min-h-11 px-2 text-[14px]" onClick={onClose}>
            Close
          </button>
        ) : null}
      </div>
      <p className="px-4 pt-3 text-[12px] uppercase tracking-[0.14em] text-steel">Frontend preview</p>
      <label className="block px-4 py-3">
        <span className="text-[13px] font-medium">Project</span>
        <select
          className="rule-input"
          value={id ?? ""}
          disabled={!ready || projects.length === 0}
          onChange={(event) => {
            if (event.target.value) router.push(`/app/projects/${event.target.value}/${segment}`);
          }}
        >
          <option value="">{ready ? (projects.length === 0 ? "No projects stored" : "Select a project") : "Checking this browser"}</option>
          {projects.map((project) => (
            <option key={project.id} value={project.id}>
              {project.name}
            </option>
          ))}
        </select>
      </label>
      <Link href="/app/projects/new" className="mx-4 mb-2 inline-flex min-h-11 items-center text-[14px] underline decoration-mist underline-offset-4" onClick={onClose}>
        New project
      </Link>
      <nav aria-label="Project" className="border-t border-mist">
        {projectNav.map((item) => {
          const active = Boolean(id) && segment === item.segment;
          if (!id) {
            return (
              <p key={item.segment} className="px-4 py-2 text-[14px] text-steel">
                {item.label}
              </p>
            );
          }
          return (
            <Link
              key={item.segment}
              href={`/app/projects/${id}/${item.segment}`}
              aria-current={active ? "page" : undefined}
              className={`block min-h-11 border-l-2 px-4 py-3 text-[14px] ${active ? "border-ember bg-paper" : "border-transparent"}`}
              onClick={onClose}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
      {!id ? <p className="px-4 pb-3 text-[13px] leading-5 text-steel">Open a project to use the decision desk.</p> : null}
      <div className="mt-auto border-t border-mist">
        <Link href="/app/billing" aria-current={pathname === "/app/billing" ? "page" : undefined} className="block min-h-11 px-4 py-3 text-[14px]" onClick={onClose}>
          Billing
        </Link>
        <Link href="/" className="block min-h-11 px-4 py-3 text-[14px]" onClick={onClose}>
          Back to the site
        </Link>
      </div>
    </div>
  );
}

function WorkspaceTopBar({ onMenu }: { onMenu: () => void }) {
  const pathname = usePathname();
  const { id, segment } = parseWorkspacePath(pathname);
  const { projects, ready } = useProjects();
  const project = projects.find((item) => item.id === id);
  const section = projectNav.find((item) => item.segment === segment)?.label ?? (pathname === "/app/billing" ? "Billing" : pathname === "/app/projects/new" ? "New project" : "Projects");
  const action = contextualAction(pathname, id, segment);

  return (
    <div className="flex min-h-14 items-center justify-between gap-3 border-b border-mist bg-paper px-4">
      <div className="flex min-w-0 items-center gap-3">
        <button type="button" className="inline-flex min-h-11 items-center border border-petrol px-3 text-[14px] lg:hidden" onClick={onMenu}>
          Menu
        </button>
        <p className="truncate text-[14px]">
          <Link href="/app" className="underline decoration-mist underline-offset-4">Projects</Link>
          <span aria-hidden="true"> / </span>
          <span>{ready && project ? project.name : section}</span>
          {project ? <span className="text-steel"> / {section}</span> : null}
        </p>
      </div>
      {action ? (
        <Link href={action.href} className="hidden min-h-11 items-center text-[14px] underline decoration-mist underline-offset-4 sm:inline-flex">
          {action.label}
        </Link>
      ) : null}
    </div>
  );
}

function contextualAction(pathname: string, id: string | null, segment: string): { href: string; label: string } | null {
  if (!id) return { href: "/app/projects/new", label: "New project" };
  if (pathname === "/app/billing") return null;
  const order = projectNav.map((item) => item.segment);
  const index = order.indexOf(segment as (typeof order)[number]);
  const next = order[index + 1];
  if (!next || segment === "settings") return { href: `/app/projects/${id}/settings`, label: "Settings" };
  const label = projectNav.find((item) => item.segment === next)?.label ?? "Next";
  return { href: `/app/projects/${id}/${next}`, label };
}

function parseWorkspacePath(pathname: string): { id: string | null; segment: string } {
  const match = pathname.match(/^\/app\/projects\/([^/]+)(?:\/([^/]+))?/);
  if (!match || match[1] === "new") return { id: null, segment: "overview" };
  return { id: match[1], segment: match[2] ?? "overview" };
}
