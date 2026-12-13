import type { Metadata } from "next";
import { MarketingFrame, PageIntro } from "@/components/marketing/marketing-frame";
import { CourtyardPhoto } from "@/components/marketing/photos";
import { BRAND_NAME } from "@/lib/content/brand";

export const metadata: Metadata = {
  title: "About",
  description: `${BRAND_NAME} helps property developers see the funding still required to finish a residential building that is already under construction.`,
};

export default function AboutPage() {
  return (
    <MarketingFrame>
      <PageIntro
        eyebrow="About"
        title="A funding desk for buildings already underway."
        lede={`${BRAND_NAME} serves small and mid-sized property developers, initially in Nigeria, who need to know what it will take to finish a residential building that is already under construction.`}
      />
      <div className="mx-auto grid max-w-[1320px] lg:grid-cols-12">
        <article className="space-y-5 px-5 py-8 text-[16px] leading-7 md:px-8 lg:col-span-7 lg:py-10 xl:px-14">
          <p>
            The person who decides is usually the developer or the finance lead. Quantity surveyors, project managers and accountants validate the inputs. They are not replaced by a score.
          </p>
          <p>
            The useful question is rarely what was spent. It is how much funding is still required, when cash may run short, and which recovery action would change the cost, the cash or the completion date. Those are different questions, and an answer to one is not an answer to the others.
          </p>
          <h2 className="section-title pt-2">A forecast that can show its working</h2>
          <p>
            Records are read, reconciled and carried forward into a cost-to-complete view and a monthly cash runway. A figure should show its as-of date, the basis used and the evidence behind it. An unknown stays unknown.
          </p>
          <p>
            The worksheets on this site let you test that arithmetic with figures you enter. They are there so the distinctions are visible before a reviewed forecast is prepared.
          </p>
          <h2 className="section-title pt-2">What it is not</h2>
          <p>
            {BRAND_NAME} is not a quotation checker, a bookkeeping tool, a generic project manager or a construction agency. It does not price a new building from scratch, and it does not tell a site what to build next.
          </p>
        </article>
        <aside className="border-t border-mist px-5 py-8 md:px-8 lg:col-span-5 lg:border-t-0 lg:border-l lg:py-10">
          <CourtyardPhoto />
        </aside>
      </div>
    </MarketingFrame>
  );
}
