"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { KrishAlignLogo } from "@/components/KrishAlignLogo";
import { MaterialIcon } from "@/components/MaterialIcon";
import { SiteMobileNav } from "@/components/SiteMobileNav";
import { routes } from "@/lib/routes";
import {
  desktopPrimaryNav,
  isDesktopPrimaryActive,
} from "@/lib/siteNavigation";

export type ExpandedActiveNav =
  | "agriculture"
  | "farmerSolutions"
  | "products"
  | "innovation"
  | "digitalEcosystem"
  | "foodNutrition"
  | "globalImpact";

type SiteHeaderExpandedProps = {
  activeNav?: ExpandedActiveNav;
  partnerHref?: string;
};

function navLinkClass(active: boolean) {
  return active
    ? "py-2 font-label text-label-md text-primary border-b-2 border-primary"
    : "py-2 font-label text-label-md text-on-surface hover:text-primary transition-colors duration-state-change";
}

export function SiteHeaderExpanded({
  activeNav = "globalImpact",
  partnerHref = routes.enquiryForm,
}: SiteHeaderExpandedProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-surface-container-low border-b border-outline-variant">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin h-20 flex items-center justify-between gap-4">
        <Link
          href={routes.home}
          className="flex items-center gap-2.5 shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
        >
          <KrishAlignLogo />
          <div className="flex flex-col">
            <span className="font-headline text-title-lg tracking-tight text-primary font-bold leading-none">
              KRISHALIGN
            </span>
            <span className="font-label text-label-sm uppercase tracking-widest text-on-surface-variant">
              Private Limited
            </span>
          </div>
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex items-center gap-4"
        >
          {desktopPrimaryNav.map((item) => {
            const active = isDesktopPrimaryActive(
              item.href,
              activeNav,
              pathname,
            );
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={navLinkClass(active)}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            aria-label="Search KrishAlign"
            className="inline-flex items-center justify-center w-9 h-9 rounded-sm border border-outline-variant bg-surface-container-low text-on-surface hover:border-primary hover:text-primary transition-colors duration-state-change"
          >
            <MaterialIcon name="search" className="text-title-md" />
          </button>
          <div className="hidden md:flex items-center gap-1 px-2.5 py-1.5 rounded-sm border border-outline-variant text-label-md font-label text-on-surface-variant">
            <MaterialIcon name="language" className="text-body-sm" />
            <span>EN</span>
          </div>
          <Link
            href={partnerHref}
            className="hidden sm:inline-flex items-center justify-center gap-2 px-4 h-9 rounded-sm bg-primary text-on-primary font-label hover:bg-surface-dark transition-colors duration-state-change shrink-0"
          >
            <span className="text-label-md font-label">Partner With Us</span>
          </Link>
          <button
            type="button"
            aria-label="Toggle mobile menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((open) => !open)}
            className="xl:hidden inline-flex items-center justify-center w-9 h-9 rounded-sm border border-outline-variant text-on-surface"
          >
            <MaterialIcon
              name={mobileOpen ? "close" : "menu"}
              className="text-title-md"
            />
          </button>
        </div>
      </div>

      <SiteMobileNav
        open={mobileOpen}
        partnerHref={partnerHref}
        onNavigate={() => setMobileOpen(false)}
      />
    </header>
  );
}