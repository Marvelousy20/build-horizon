"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { primaryNav } from "@/lib/content/site";
import { ButtonLink } from "@/components/ui/button";

export function SiteHeader() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    panel?.querySelector<HTMLElement>("a, button")?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenPath(null);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    const content = document.getElementById("content");
    content?.setAttribute("inert", "");
    return () => {
      document.removeEventListener("keydown", onKey);
      content?.removeAttribute("inert");
    };
  }, [open]);

  return (
    <header className="border-b border-mist bg-chalk">
      <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-4 px-5 py-3 md:px-8 xl:px-14">
        <Link href="/" className="flex items-center gap-2 text-petrol" aria-label="BuildHorizon home">
          <Mark />
          <span className="text-[18px] leading-none tracking-tight">
            <span className="font-medium">Build</span>
            <span className="font-display text-[20px] italic">Horizon</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          {primaryNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              className="text-[15px] text-petrol aria-[current=page]:underline aria-[current=page]:decoration-ember aria-[current=page]:underline-offset-8"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden lg:block">
          <ButtonLink href="/app" variant="outline">
            Explore the workspace
          </ButtonLink>
        </div>
        <button
          ref={buttonRef}
          type="button"
          className="inline-flex min-h-11 items-center border border-petrol px-3 text-[15px] lg:hidden"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpenPath(open ? null : pathname)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {open ? (
        <div ref={panelRef} id={panelId} className="border-t border-mist lg:hidden">
          <nav className="mx-auto flex max-w-[1320px] flex-col px-5 py-2 md:px-8" aria-label="Mobile">
            {primaryNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                className="border-b border-mist py-3 text-[17px]"
              >
                {item.label}
              </Link>
            ))}
            <Link href="/app" className="py-3 text-[17px]">
              Explore the workspace
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

function Mark() {
  return (
    <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden="true">
      <path d="M4 22h24M4 26h16" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <path d="M5 6h9v11H5zM16 11h11v6H16z" fill="none" stroke="#9e3a18" strokeWidth="1.4" />
    </svg>
  );
}
