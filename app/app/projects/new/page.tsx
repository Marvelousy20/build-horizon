import type { Metadata } from "next";
import { ProjectForm } from "@/components/workspace/project-form";
import { ScreenHeader } from "@/components/workspace/project-gate";

export const metadata: Metadata = { title: "New project" };

export default function NewProjectPage() {
  return (
    <div>
      <ScreenHeader
        title="New project"
        lede="Save the name and the figures you already know. Leave an amount blank until it is settled. The project stays in this browser."
      />
      <ProjectForm />
    </div>
  );
}
