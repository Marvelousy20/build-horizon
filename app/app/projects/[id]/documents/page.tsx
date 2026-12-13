import type { Metadata } from "next";
import { Suspense } from "react";
import { DocumentsScreen } from "@/components/workspace/project-pages";

export const metadata: Metadata = { title: "Documents" };

export default function Page({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<p>Opening documents.</p>}>
      <DocumentsScreen params={params} />
    </Suspense>
  );
}
