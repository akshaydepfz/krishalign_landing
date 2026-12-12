import Link from "next/link";
import { footerNavSections } from "@/lib/siteNavigation";
import { routes } from "@/lib/routes";

export function SiteFooterLinks() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-8 pb-12 border-b border-outline/30">
      {footerNavSections.map((section) => (
        <div key={section.title} className="flex flex-col gap-3 min-w-0">
          <span className="font-label text-label-md uppercase tracking-widest text-accent">
            {section.title}
          </span>
          {section.links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-body text-body-sm text-on-surface-dark hover:text-accent"
            >
              {link.label}
            </Link>
          ))}
        </div>
      ))}
    </div>
  );
}

export function SiteFooterLegalRow() {
  return (
    <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-body-sm text-on-surface-dark">
      <span>© 2026 KrishAlign Private Limited. All rights reserved.</span>
      <div className="flex flex-wrap gap-6">
        <Link href={routes.privacy} className="hover:text-accent">
          Privacy Policy
        </Link>
        <Link href={routes.terms} className="hover:text-accent">
          Terms of Use
        </Link>
        <Link href={routes.legal} className="hover:text-accent">
          Legal & Governance
        </Link>
        <Link href={routes.contact} className="hover:text-accent">
          Contact
        </Link>
      </div>
    </div>
  );
}