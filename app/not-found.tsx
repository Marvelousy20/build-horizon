import { MarketingFrame } from "@/components/marketing/marketing-frame";
import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <MarketingFrame>
      <div className="mx-auto max-w-[1320px] px-5 py-12 md:px-8 xl:px-14">
        <p className="eyebrow">404</p>
        <h1 className="section-title mt-3">That page is not on this site.</h1>
        <p className="mt-3 max-w-[48ch] text-[16px] leading-7">The address does not match a public page or the workspace.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <ButtonLink href="/">Home</ButtonLink>
          <ButtonLink href="/app" variant="outline">Workspace</ButtonLink>
        </div>
      </div>
    </MarketingFrame>
  );
}
