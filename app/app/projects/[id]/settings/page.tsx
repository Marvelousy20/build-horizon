import type { Metadata } from "next";
import { Suspense } from "react";
import { SettingsScreen } from "@/components/workspace/project-pages";

export const metadata: Metadata = { title: "Settings" };

export default function Page({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<p>Opening settings.</p>}>
      <SettingsScreen params={params} />
    </Suspense>
  );
}
