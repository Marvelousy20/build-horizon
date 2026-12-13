"use client";

import { useEffect } from "react";
import { MarketingFrame } from "@/components/marketing/marketing-frame";
import { Button } from "@/components/ui/button";

export default function Error({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <MarketingFrame>
      <div className="mx-auto max-w-[1320px] px-5 py-12 md:px-8 xl:px-14">
        <h1 className="section-title">This page could not be shown.</h1>
        <p className="mt-3 max-w-[48ch] text-[16px] leading-7">The preview has no server session to restore. You can try the page again.</p>
        <div className="mt-6">
          <Button type="button" onClick={() => retry()}>
            Try again
          </Button>
        </div>
      </div>
    </MarketingFrame>
  );
}
