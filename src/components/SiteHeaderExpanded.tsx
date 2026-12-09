"use client";

import Link from "next/link";
import { useState } from "react";
import { KrishAlignLogo } from "@/components/KrishAlignLogo";
import { MaterialIcon } from "@/components/MaterialIcon";
import { homeSections, routes } from "@/lib/routes";

export type ExpandedActiveNav =
  | "agriculture"
  | "farmerSolutions"
  | "products"
  | "innovation"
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

function mobileLinkClass(active: boolean) {
  return `py-2 font-label text-label-lg border-b border-outline-variant ${active ? "text-primary" : "text-on-surface"}`;
}

export function SiteHeaderExpanded({
  activeNav = "globalImpact",
  partnerHref = routes.founderConnect,
}: SiteHeaderExpandedProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const isFarmerSolutionsPage = activeNav === "farmerSolutions";
  const isAgricultureDesktop =
    activeNav === "agriculture" || isFarmerSolutionsPage;
  const isAgricultureMobile = activeNav === "agriculture";
  const isFarmerSolutionsMobile = isFarmerSolutionsPage;
  const isProducts = activeNav === "products";
  const isInnovation = activeNav === "innovation";
  const isGlobalImpact = activeNav === "globalImpact";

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
          <Link href={routes.home} className={navLinkClass(false)}>
            Home
          </Link>
          <Link href={routes.about} className={navLinkClass(false)}>
            About Us
          </Link>
          <Link
            href={routes.farmingEcosystem}
            aria-current={isAgricultureDesktop ? "page" : undefined}
            className={navLinkClass(isAgricultureDesktop)}
          >
            Agriculture
          </Link>
          <Link
            href={routes.products}
            aria-current={isProducts ? "page" : undefined}
            className={navLinkClass(isProducts)}
          >
            Our Products
          </Link>
          <Link
            href={routes.innovation}
            aria-current={isInnovation ? "page" : undefined}
            className={navLinkClass(isInnovation)}
          >
            Innovation
          </Link>
          <Link href={routes.digitalEcosystem} className={navLinkClass(false)}>
            Digital Ecosystem
          </Link>
          <Link href={homeSections.foodNutrition} className={navLinkClass(false)}>
            Food & Nutrition
          </Link>
          <Link
            href={routes.globalVision}
            aria-current={isGlobalImpact ? "page" : undefined}
            className={navLinkClass(isGlobalImpact)}
          >
            Global Impact
          </Link>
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

      <div
        className={`${mobileOpen ? "block" : "hidden"} xl:hidden border-t border-outline-variant bg-surface-container-low px-page-margin-mobile py-6`}
      >
        <nav className="flex flex-col gap-3">
          <Link
            href={routes.home}
            onClick={() => setMobileOpen(false)}
            className={mobileLinkClass(false)}
          >
            Home
          </Link>
          <Link
            href={routes.about}
            onClick={() => setMobileOpen(false)}
            className={mobileLinkClass(false)}
          >
            About Us
          </Link>
          <Link
            href={routes.farmingEcosystem}
            onClick={() => setMobileOpen(false)}
            className={mobileLinkClass(isAgricultureMobile)}
          >
            Agriculture
          </Link>
          <Link
            href={routes.farmerSolutions}
            onClick={() => setMobileOpen(false)}
            className={mobileLinkClass(isFarmerSolutionsMobile)}
          >
            Farmer Solutions
          </Link>
          <Link
            href={routes.products}
            onClick={() => setMobileOpen(false)}
            className={mobileLinkClass(isProducts)}
          >
            Our Products
          </Link>
          <Link
            href={routes.innovation}
            onClick={() => setMobileOpen(false)}
            className={mobileLinkClass(isInnovation)}
          >
            Innovation
          </Link>
          <Link
            href={routes.digitalEcosystem}
            onClick={() => setMobileOpen(false)}
            className={mobileLinkClass(false)}
          >
            Digital Ecosystem
          </Link>
          <Link
            href={routes.globalVision}
            onClick={() => setMobileOpen(false)}
            className={mobileLinkClass(isGlobalImpact)}
          >
            Global Impact
          </Link>
        </nav>
      </div>
    </header>
  );
}