import type { Metadata } from "next";
import { ContactForm } from "@/components/marketing/contact-form";
import { MarketingFrame, PageIntro } from "@/components/marketing/marketing-frame";
import { SUPPORT_EMAIL } from "@/lib/content/brand";

export const metadata: Metadata = {
  title: "Contact",
  description: `Write to ${SUPPORT_EMAIL} about a building already under construction and the funding decision in front of you.`,
};

export default function ContactPage() {
  return (
    <MarketingFrame>
      <PageIntro
        eyebrow="Contact"
        title="Write about a building that is already underway."
        lede="The useful note names the project, where it stands, and whether the question is remaining cost, cash timing or a recovery option."
      />
      <div className="mx-auto grid max-w-[1320px] gap-8 px-5 py-8 md:px-8 lg:grid-cols-12 lg:py-10 xl:px-14">
        <div className="lg:col-span-5">
          <h2 className="text-[28px] leading-tight">Email</h2>
          <p className="mt-3 text-[16px] leading-7">
            <a className="underline decoration-mist underline-offset-4" href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
          </p>
          <p className="mt-3 text-[15px] leading-6 text-steel">
            Use the form for a first review or for monitoring a project that is still active. Include only what you are willing to put in an email.
          </p>
        </div>
        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </MarketingFrame>
  );
}
