"use client";

import Link from "next/link";
import { useState } from "react";
import { KrishAlignLogo } from "@/components/KrishAlignLogo";
import { MaterialIcon } from "@/components/MaterialIcon";
import {
  type ActiveNavPage,
  homeSections,
  routes,
} from "@/lib/routes";

type SiteHeaderProps = {
  activePage?: ActiveNavPage;
};

const corporateNavPages: ActiveNavPage[] = ["about", "founder", "journey"];

function dropdownLinkClass(active: boolean) {
  return active
    ? "px-3 py-2 rounded-sm bg-surface text-body-sm text-primary font-medium"
    : "px-3 py-2 rounded-sm hover:bg-surface text-body-sm text-on-surface";
}

function mobileLinkClass(active: boolean) {
  return `py-2 font-label text-label-lg border-b border-outline-variant ${active ? "text-primary" : "text-on-surface"}`;
}

export function SiteHeader({ activePage }: SiteHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const isCorporateNav =
    activePage !== undefined && corporateNavPages.includes(activePage);

  const aboutNavClass = isCorporateNav
    ? "inline-flex items-center gap-1 py-2 font-label text-label-lg text-primary border-b-2 border-primary"
    : "inline-flex items-center gap-1 py-2 font-label text-label-lg text-on-surface hover:text-primary transition-colors duration-state-change";

  const partnerHref =
    activePage === "founder" ? routes.founderConnect : homeSections.partnerships;

  return (
    <header className="sticky top-0 z-50 bg-surface-container-low border-b border-outline-variant">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin h-20 flex items-center justify-between gap-6">
        <Link
          href={routes.home}
          className="flex items-center gap-3 shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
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
          className="hidden xl:flex items-center gap-5"
        >
          <div className="relative group">
            <Link
              href={routes.about}
              aria-current={isCorporateNav ? "page" : undefined}
              className={aboutNavClass}
            >
              <span>About Us</span>
              <MaterialIcon name="expand_more" className="text-body-md" />
            </Link>
            <div className="hidden group-hover:block absolute left-0 top-full pt-2 w-64 z-50">
              <div className="bg-surface-container-low border border-outline-variant rounded-DEFAULT p-3 shadow-lg flex flex-col gap-1">
                <Link
                  href={routes.about}
                  className={dropdownLinkClass(activePage === "about")}
                >
                  About KrishAlign
                </Link>
                <Link
                  href={routes.founder}
                  className={dropdownLinkClass(activePage === "founder")}
                >
                  Founder & CEO
                </Link>
                <Link
                  href={routes.journey}
                  className={dropdownLinkClass(activePage === "journey")}
                >
                  Our Journey & Milestones
                </Link>
              </div>
            </div>
          </div>
          <Link
            href={homeSections.businessEcosystem}
            className="py-2 font-label text-label-lg text-on-surface hover:text-primary transition-colors duration-state-change"
          >
            Agriculture
          </Link>
          <Link
            href={homeSections.scientificInnovation}
            className="py-2 font-label text-label-lg text-on-surface hover:text-primary transition-colors duration-state-change"
          >
            Scientific Innovation
          </Link>
          <Link
            href={homeSections.digitalEcosystem}
            className="py-2 font-label text-label-lg text-on-surface hover:text-primary transition-colors duration-state-change"
          >
            Digital Ecosystem
          </Link>
          <Link
            href={homeSections.foodNutrition}
            className="py-2 font-label text-label-lg text-on-surface hover:text-primary transition-colors duration-state-change"
          >
            Food & Nutrition
          </Link>
          <Link
            href={routes.globalVision}
            className={
              activePage === "globalVision"
                ? "py-2 font-label text-label-lg text-primary border-b-2 border-primary"
                : "py-2 font-label text-label-lg text-on-surface hover:text-primary transition-colors duration-state-change"
            }
          >
            Global Impact
          </Link>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1.5 rounded-sm border border-outline-variant text-label-md font-label text-on-surface-variant">
            <MaterialIcon name="language" className="text-body-md" />
            <span>EN</span>
          </div>
          <button
            type="button"
            aria-label="Search KrishAlign"
            className="inline-flex items-center justify-center w-10 h-10 rounded-sm border border-outline-variant bg-surface-container-low text-on-surface hover:border-primary hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-state-change"
          >
            <MaterialIcon name="search" className="text-title-lg" />
          </button>
          <Link
            href={partnerHref}
            className="hidden sm:inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-sm bg-primary text-on-primary font-label hover:bg-surface-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-state-change shrink-0"
          >
            <span className="text-label-lg font-label">Partner With Us</span>
          </Link>
          <button
            type="button"
            aria-label="Toggle mobile menu"
            onClick={() => setMobileOpen((open) => !open)}
            className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-sm border border-outline-variant text-on-surface hover:border-primary"
          >
            <MaterialIcon name={mobileOpen ? "close" : "menu"} className="text-title-lg" />
          </button>
        </div>
      </div>

      <div
        className={`${mobileOpen ? "block" : "hidden"} xl:hidden border-t border-outline-variant bg-surface-container-low px-page-margin-mobile py-6`}
      >
        <nav className="flex flex-col gap-3">
          {isCorporateNav ? (
            <>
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
                className={mobileLinkClass(activePage === "about")}
              >
                About Us
              </Link>
              <Link
                href={routes.founder}
                onClick={() => setMobileOpen(false)}
                className={mobileLinkClass(activePage === "founder")}
              >
                Founder & CEO
              </Link>
              <Link
                href={routes.journey}
                onClick={() => setMobileOpen(false)}
                className={mobileLinkClass(activePage === "journey")}
              >
                Our Journey
              </Link>
              <Link
                href={routes.globalVision}
                onClick={() => setMobileOpen(false)}
                className={mobileLinkClass(false)}
              >
                Global Impact
              </Link>
            </>
          ) : (
            <>
              <Link
                href={routes.about}
                onClick={() => setMobileOpen(false)}
                className={mobileLinkClass(false)}
              >
                About Us
              </Link>
              <Link
                href={routes.founder}
                onClick={() => setMobileOpen(false)}
                className={mobileLinkClass(false)}
              >
                Founder & CEO
              </Link>
              <Link
                href={routes.journey}
                onClick={() => setMobileOpen(false)}
                className={mobileLinkClass(false)}
              >
                Our Journey & Awards
              </Link>
              <Link
                href={homeSections.businessEcosystem}
                onClick={() => setMobileOpen(false)}
                className={mobileLinkClass(false)}
              >
                Agriculture & Innovation
              </Link>
              <Link
                href={routes.globalVision}
                onClick={() => setMobileOpen(false)}
                className={mobileLinkClass(false)}
              >
                Global Impact
              </Link>
              <Link
                href={homeSections.partnerships}
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center px-5 py-3 rounded-sm bg-primary text-on-primary font-label text-label-lg"
              >
                Partner With Us
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}