"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function WorkspaceError({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div>
      <h1 className="text-[32px] font-medium leading-none">This screen could not be shown.</h1>
      <p className="mt-3 max-w-xl text-[15px] leading-6">The preview has no server session to restore. You can try the screen again.</p>
      <Button type="button" className="mt-4" onClick={() => retry()}>Try again</Button>
    </div>
  );
}
