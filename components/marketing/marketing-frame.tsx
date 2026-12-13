import type { ReactNode } from "react";
import { SiteFooter } from "@/components/marketing/site-footer";
import { SiteHeader } from "@/components/marketing/site-header";

export function MarketingFrame({ children }: { children: ReactNode }) {
  return (
    <div className="editorial-surface flex min-h-full flex-col">
      <SiteHeader />
      <main id="content" className="flex-1">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}

export function PageIntro({ eyebrow, title, lede }: { eyebrow: string; title: string; lede: string }) {
  return (
    <header className="border-b border-mist">
      <div className="mx-auto max-w-[1320px] px-5 py-8 md:px-8 md:py-10 xl:px-14">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="section-title mt-3 max-w-[18ch]">{title}</h1>
        <p className="mt-4 max-w-[66ch] text-[17px] leading-7">{lede}</p>
      </div>
    </header>
  );
}
