import type { Metadata } from "next";
import { ProjectForm } from "@/components/workspace/project-form";
import { ScreenHeader } from "@/components/workspace/project-gate";

export const metadata: Metadata = { title: "New project" };

export default function NewProjectPage() {
  return (
    <div>
      <ScreenHeader
        title="New project"
        lede="Save a name and the setup figures you already know. Unknown money stays blank. This is stored in the browser, not uploaded."
      />
      <ProjectForm />
    </div>
  );
}
