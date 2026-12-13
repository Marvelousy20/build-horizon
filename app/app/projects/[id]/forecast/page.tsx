import type { Metadata } from "next";
import { Suspense } from "react";
import { ForecastScreen } from "@/components/workspace/project-pages";

export const metadata: Metadata = { title: "Forecast" };

export default function Page({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<p>Opening forecast.</p>}>
      <ForecastScreen params={params} />
    </Suspense>
  );
}
