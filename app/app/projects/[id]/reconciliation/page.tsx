import type { Metadata } from "next";
import { Suspense } from "react";
import { ReconciliationScreen } from "@/components/workspace/project-pages";

export const metadata: Metadata = { title: "Reconciliation" };

export default function Page({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<p>Opening reconciliation.</p>}>
      <ReconciliationScreen params={params} />
    </Suspense>
  );
}
