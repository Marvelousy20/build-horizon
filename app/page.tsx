import type { Metadata } from "next";
import Link from "next/link";
import { ManualForecast } from "@/components/finance/manual-forecast";
import { ScenarioWorkbench } from "@/components/finance/scenario-workbench";
import { CostCashDiagram, EvidenceDiagram, TraceabilityDiagram } from "@/components/marketing/diagrams";
import { FaqList } from "@/components/marketing/faq-list";
import { MarketingFrame } from "@/components/marketing/marketing-frame";
import { HeroPhoto } from "@/components/marketing/photos";
import { ButtonLink } from "@/components/ui/button";
import { imageDisclosure } from "@/lib/content/site";

export const metadata: Metadata = {
  title: "Know what it will take to finish",
  description:
    "Bring your construction budgets, invoices, payments and progress records together to understand your remaining funding needs, anticipate cash shortfalls and compare recovery options.",
};

const questions = [
  ["01", "What will the remaining work cost?", "Separate what is already paid from commitments, uncommitted work and contingency still required."],
  ["02", "When does cash run short?", "A monthly balance can turn negative even when the estimated final cost is unchanged."],
  ["03", "Which action changes which measure?", "Funding, a payment deferral and a scope deferral do not move cost, cash and the completion date together."],
];

export default function HomePage() {
  return (
    <MarketingFrame>
      <section className="border-b border-mist">
        <div className="mx-auto grid max-w-[1320px] lg:grid-cols-12">
          <div className="flex flex-col justify-center px-5 py-8 md:px-8 lg:col-span-5 lg:py-10 xl:px-14">
            <p className="eyebrow">Cost to complete</p>
            <h1 className="display-title mt-3">Know what it will take to finish.</h1>
            <p className="mt-4 max-w-[38ch] text-[17px] leading-7">
              Bring your construction budgets, invoices, payments and progress records together to understand your remaining funding needs, anticipate cash shortfalls and compare recovery options.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href="/app">Explore the workspace</ButtonLink>
              <ButtonLink href="/how-it-works" variant="outline">How it works</ButtonLink>
            </div>
            <p className="mt-5 max-w-[42ch] text-[13px] leading-5 text-steel">
              AI extraction, reconciliation and forecasting are planned. They do not run on this website.
            </p>
          </div>
          <div className="relative border-t border-mist lg:col-span-7 lg:min-h-[560px] lg:border-t-0 lg:border-l">
            <div className="relative h-[300px] lg:absolute lg:inset-0 lg:h-full">
              <HeroPhoto />
            </div>
            <div className="border-t border-mist bg-chalk lg:absolute lg:inset-x-0 lg:bottom-0">
              <div className="grid sm:grid-cols-3">
                {[
                  ["Remaining cost", "Work still to fund, kept apart from money already paid."],
                  ["Funding runway", "The month cash is projected to run short."],
                  ["Recovery options", "Funding, deferral or scope, compared separately."],
                ].map(([title, body], index) => (
                  <div key={title} className={`px-4 py-3 ${index > 0 ? "border-t border-mist sm:border-t-0 sm:border-l" : ""}`}>
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-steel">Question</p>
                    <p className="mt-1 text-[15px] font-medium">{title}</p>
                    <p className="mt-1 text-[13px] leading-5 text-steel">{body}</p>
                  </div>
                ))}
              </div>
              <p className="border-t border-mist px-4 py-2 text-[12px] leading-5 text-steel">{imageDisclosure}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-mist" aria-label="Decision questions">
        <ol className="mx-auto grid max-w-[1320px] md:grid-cols-3">
          {questions.map(([number, title, body], index) => (
            <li key={number} className={`px-5 py-6 md:px-8 xl:px-14 ${index > 0 ? "border-t border-mist md:border-t-0 md:border-l" : ""}`}>
              <p className="font-mono text-[13px] text-rust">{number}</p>
              <h2 className="mt-2 text-[22px] leading-tight">{title}</h2>
              <p className="mt-2 text-[15px] leading-6 text-steel">{body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-b border-mist">
        <div className="mx-auto grid max-w-[1320px] lg:grid-cols-12">
          <div className="px-5 py-8 md:px-8 lg:col-span-5 lg:py-10 xl:px-14">
            <p className="eyebrow">Evidence</p>
            <h2 className="section-title mt-3">Records arrive apart. The decision needs them together.</h2>
            <p className="mt-4 text-[16px] leading-7">
              A budget, an order, an invoice, a payment and a progress report can describe the same piece of work. Adding them together double-counts it. The intended reconciliation keeps those roles distinct and leaves a source for every figure.
            </p>
            <p className="mt-3 text-[15px] leading-6 text-steel">This page does not show extracted lines. There is no sample project behind the diagram.</p>
          </div>
          <div className="border-t border-mist lg:col-span-7 lg:border-t-0 lg:border-l">
            <EvidenceDiagram />
          </div>
        </div>
      </section>

      <section className="border-b border-mist">
        <div className="mx-auto grid max-w-[1320px] lg:grid-cols-12">
          <div className="px-5 py-8 md:px-8 lg:col-span-4 lg:py-10 xl:px-14">
            <p className="eyebrow">Forecast</p>
            <h2 className="section-title mt-3">Cost to complete is not the cash runway.</h2>
            <p className="mt-4 text-[16px] leading-7">
              Remaining cost is unpaid commitments, uncommitted work and contingency still required. Estimated final cost adds what has already been paid. The funding gap is the largest cash deficit in the months you model.
            </p>
            <div className="mt-5">
              <CostCashDiagram />
            </div>
          </div>
          <div className="min-w-0 border-t border-mist lg:col-span-8 lg:border-t-0 lg:border-l">
            <ManualForecast idPrefix="home-forecast" />
          </div>
        </div>
      </section>

      <section className="border-b border-mist">
        <div className="mx-auto max-w-[1320px] px-5 py-8 md:px-8 lg:py-10 xl:px-14">
          <p className="eyebrow">Recovery</p>
          <h2 className="section-title mt-3 max-w-[16ch]">Compare the action, not a single score.</h2>
          <p className="mt-4 max-w-[68ch] text-[16px] leading-7">
            Additional funding improves liquidity and does not, by itself, reduce construction cost. A deferral shifts cash and may change cost only if fees or a revised amount are real. The completion date stays unknown until you enter a schedule effect.
          </p>
          <div className="mt-6">
            <ScenarioWorkbench idPrefix="home-scenario" />
          </div>
        </div>
      </section>

      <section className="border-b border-mist">
        <div className="mx-auto max-w-[1320px] px-5 py-8 md:px-8 lg:py-10 xl:px-14">
          <p className="eyebrow">Traceability</p>
          <h2 className="section-title mt-3 max-w-[16ch]">Every figure should be able to show its source.</h2>
          <p className="mt-4 max-w-[68ch] text-[16px] leading-7">
            When the review service exists, a user will be able to open the document location behind a number and confirm or correct it. Until then, source drilldown is unavailable, and this preview will not invent an invoice to stand in for one.
          </p>
        </div>
        <TraceabilityDiagram />
      </section>

      <section className="border-b border-mist">
        <div className="mx-auto max-w-[1320px] px-5 py-8 md:px-8 lg:py-10 xl:px-14">
          <p className="eyebrow">Commercial model</p>
          <h2 className="section-title mt-3">A first review, then an active project.</h2>
          <p className="mt-3 max-w-[68ch] text-[15px] leading-6 text-steel">Prices have not been approved. There is no checkout.</p>
        </div>
        <div className="border-t border-mist">
          {[
            ["01", "Initial project review", "A fixed fee for one project: assemble the records, reconcile them with the people who know the job, and set out remaining cost, cash runway and recovery options."],
            ["02", "Monthly active-project monitoring", "A subscription for each project that remains active, intended to cover updated forecasts, shortfall alerts and further scenario comparisons."],
          ].map(([number, title, body]) => (
            <div key={number} className="border-b border-mist">
              <div className="mx-auto grid max-w-[1320px] gap-3 px-5 py-6 md:grid-cols-[8rem_1fr] md:px-8 xl:px-14">
                <p className="font-mono text-[13px] text-rust">{number}</p>
                <div>
                  <h3 className="text-[24px] leading-tight">{title}</h3>
                  <p className="mt-2 max-w-[68ch] text-[16px] leading-7">{body}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mx-auto flex max-w-[1320px] flex-wrap gap-4 px-5 py-5 md:px-8 xl:px-14">
          <Link href="/pricing" className="text-[15px] underline decoration-mist underline-offset-4">
            Pricing basis
          </Link>
          <Link href="/contact" className="text-[15px] underline decoration-mist underline-offset-4">
            Contact
          </Link>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-[1320px] px-5 py-8 md:px-8 lg:py-10 xl:px-14">
          <p className="eyebrow">Questions</p>
          <h2 className="section-title mt-3">What this preview will and will not do</h2>
          <FaqList />
        </div>
      </section>
    </MarketingFrame>
  );
}
