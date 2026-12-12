"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  isNavLinkActive,
  mobileNavSections,
} from "@/lib/siteNavigation";

type SiteMobileNavProps = {
  open: boolean;
  partnerHref: string;
  partnerLabel?: string;
  onNavigate?: () => void;
};

export function SiteMobileNav({
  open,
  partnerHref,
  partnerLabel = "Partner With Us",
  onNavigate,
}: SiteMobileNavProps) {
  const pathname = usePathname();

  if (!open) return null;

  return (
    <div className="xl:hidden border-t border-outline-variant bg-surface-container-low px-page-margin-mobile py-6">
      <nav
        aria-label="Mobile site navigation"
        className="flex flex-col gap-6 max-h-[min(70vh,640px)] overflow-y-auto overscroll-contain pr-1"
      >
        {mobileNavSections.map((section) => (
          <div key={section.title} className="flex flex-col gap-2">
            <span className="font-label text-label-sm uppercase tracking-widest text-accent">
              {section.title}
            </span>
            <ul className="flex flex-col gap-0 list-none p-0 m-0">
              {section.links.map((link) => {
                const active = isNavLinkActive(link.href, pathname);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={onNavigate}
                      className={`block py-2.5 font-label text-label-lg border-b border-outline-variant ${
                        active ? "text-primary" : "text-on-surface"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
        <Link
          href={partnerHref}
          onClick={onNavigate}
          className="mt-2 inline-flex items-center justify-center px-5 py-3.5 rounded-sm bg-primary text-on-primary font-label text-label-lg shrink-0"
        >
          {partnerLabel}
        </Link>
      </nav>
    </div>
  );
}