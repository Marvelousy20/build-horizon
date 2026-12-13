import Link from "next/link";
import { Wordmark } from "@/components/brand/mark";
import { BRAND_DOMAIN, SUPPORT_EMAIL } from "@/lib/content/brand";
import { legalNav, primaryNav } from "@/lib/content/site";
import { ButtonLink } from "@/components/ui/button";

export function SiteFooter() {
  return (
    <footer className="bg-petrol text-chalk">
      <div className="mx-auto grid max-w-[1320px] gap-8 px-5 py-10 md:px-8 lg:grid-cols-12 xl:px-14">
        <div className="lg:col-span-6">
          <Wordmark className="text-[22px] leading-none text-chalk" />
          <p className="mt-4 font-display text-[40px] leading-none tracking-tight">Know what it will take to finish.</p>
          <div className="mt-6">
            <ButtonLink href="/app" variant="inverse">
              Explore the workspace
            </ButtonLink>
          </div>
        </div>
        <nav className="lg:col-span-3" aria-label="Footer">
          <ul className="space-y-2">
            {primaryNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-[15px] text-chalk">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/app" className="text-[15px] text-chalk">
                Workspace
              </Link>
            </li>
          </ul>
        </nav>
        <nav className="lg:col-span-3" aria-label="Legal">
          <ul className="space-y-2">
            {legalNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-[15px] text-chalk">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[13px] leading-5 text-[#d5ddd8]">
            <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
            <span className="mt-1 block">{BRAND_DOMAIN}</span>
          </p>
        </nav>
      </div>
    </footer>
  );
}
