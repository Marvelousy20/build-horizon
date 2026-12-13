import type { Metadata } from "next";
import { MarketingFrame, PageIntro } from "@/components/marketing/marketing-frame";
import { CourtyardPhoto } from "@/components/marketing/photos";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <MarketingFrame>
      <PageIntro
        eyebrow="About"
        title="A funding desk for buildings already underway."
        lede="BuildHorizon is being made for small and mid-sized property developers, initially in Nigeria, who need to know what it will take to finish a residential building that is already under construction."
      />
      <div className="mx-auto grid max-w-[1320px] lg:grid-cols-12">
        <article className="space-y-5 px-5 py-8 text-[16px] leading-7 md:px-8 lg:col-span-7 lg:py-10 xl:px-14">
          <p>
            The person who decides is usually the developer or the finance lead. Quantity surveyors, project managers and accountants are there to validate the inputs, not to be replaced by a score.
          </p>
          <p>
            The useful question is rarely “what did we spend?”. It is how much funding is still required, when cash may run short, and which recovery action would change the cost, the cash or the completion date. Those are different questions, and an answer to one is not an answer to the others.
          </p>
          <h2 className="section-title pt-2">Decision support, with the uncertainty left visible</h2>
          <p>
            A forecast is an argument from records. It should show its as-of date, the basis of each figure and the evidence behind it. Unknowns should stay unknown. A manual calculator can illustrate arithmetic from assumptions someone types; it should not be presented as a forecast the system produced.
          </p>
          <p>
            AI is intended to help extract and reconcile those records. That assistance is not running here. Nothing on this website has been certified, and no performance claim is made for a model that is not connected.
          </p>
          <h2 className="section-title pt-2">What it is not</h2>
          <p>
            BuildHorizon is not a quotation checker, a bookkeeping tool, a generic project manager or a construction agency. It does not price a new building from scratch, and it does not tell a site what to build next.
          </p>
          <p>
            BuildHorizon is a working name used for this product. It is not offered here as a verified trademark. No team, client or credential is listed, because none is being claimed.
          </p>
        </article>
        <aside className="border-t border-mist px-5 py-8 md:px-8 lg:col-span-5 lg:border-t-0 lg:border-l lg:py-10">
          <CourtyardPhoto />
        </aside>
      </div>
    </MarketingFrame>
  );
}
