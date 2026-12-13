import type { Metadata } from "next";
import { ContactForm } from "@/components/marketing/contact-form";
import { MarketingFrame, PageIntro } from "@/components/marketing/marketing-frame";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <MarketingFrame>
      <PageIntro
        eyebrow="Contact"
        title="Write when you want a conversation about a live project."
        lede="The useful note is a real project that is already under construction, and a question about remaining cost, cash timing or a recovery option. This page cannot receive that note yet."
      />
      <div className="mx-auto grid max-w-[1320px] gap-8 px-5 py-8 md:px-8 lg:grid-cols-12 lg:py-10 xl:px-14">
        <div className="lg:col-span-5">
          <h2 className="text-[28px] leading-tight">No inbox is connected</h2>
          <p className="mt-3 text-[16px] leading-7">
            There is no public email address, phone number or office listed, because none has been established for this preview. The form will not pretend that a message arrived.
          </p>
          <p className="mt-3 text-[15px] leading-6 text-steel">
            If you are exploring the product, the workspace can hold a project name and non-sensitive setup figures in this browser. Do not put confidential records into either place.
          </p>
        </div>
        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </MarketingFrame>
  );
}
