import type { Metadata } from "next";
import { Suspense } from "react";
import { ScenariosScreen } from "@/components/workspace/project-pages";

export const metadata: Metadata = { title: "Scenarios" };

export default function Page({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<p>Opening scenarios.</p>}>
      <ScenariosScreen params={params} />
    </Suspense>
  );
}
