import type { Metadata } from "next";
import type { ReactNode } from "react";
import { WorkspaceShell } from "@/components/workspace/workspace-shell";
import { BRAND_NAME } from "@/lib/content/brand";

export const metadata: Metadata = {
  title: {
    default: "Workspace",
    template: `%s — ${BRAND_NAME}`,
  },
  description: "Open a project, test remaining cost and cash, and compare funding, deferral and scope as separate measures.",
};

export default function WorkspaceLayout({ children }: { children: ReactNode }) {
  return <WorkspaceShell>{children}</WorkspaceShell>;
}
