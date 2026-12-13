import type { Metadata } from "next";
import { Suspense } from "react";
import { DecisionsScreen } from "@/components/workspace/project-pages";

export const metadata: Metadata = { title: "Decisions" };

export default function Page({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<p>Opening decisions.</p>}>
      <DecisionsScreen params={params} />
    </Suspense>
  );
}
