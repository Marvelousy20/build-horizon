import type { Metadata } from "next";
import { Suspense } from "react";
import { OverviewScreen } from "@/components/workspace/project-pages";

export const metadata: Metadata = { title: "Overview" };

export default function Page({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<p>Opening overview.</p>}>
      <OverviewScreen params={params} />
    </Suspense>
  );
}
