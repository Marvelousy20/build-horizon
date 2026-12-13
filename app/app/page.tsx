import type { Metadata } from "next";
import { ProjectList } from "@/components/workspace/project-pages";

export const metadata: Metadata = { title: "Projects" };

export default function WorkspaceHomePage() {
  return <ProjectList />;
}
