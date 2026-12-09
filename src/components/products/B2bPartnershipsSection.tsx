import Link from "next/link";
import { routes } from "@/lib/routes";

export function B2bPartnershipsSection() {
  return (
    <section
      id="b2b-partnerships"
      className="py-section-md lg:py-section-lg bg-surface-container-low border-t border-outline-variant scroll-mt-20"
    >
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col gap-10">
        <div className="bg-surface border border-outline-variant rounded-md p-8 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 flex flex-col gap-3">
            <span className="font-label text-label-md uppercase tracking-widest text-warning">
              Stewardship & B2B
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary">
              Product Quality. Responsible Use. Growing Agricultural
              Partnerships.
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Serving agricultural distributors, retailers, FPOs, cooperatives,
              institutional buyers, and international partners with strict
              label compliance and safe handling standards.
            </p>
          </div>
          <div className="lg:col-span-4 flex flex-wrap gap-3 lg:justify-end">
            <Link
              href={routes.founderConnect}
              className="px-6 py-3.5 rounded-sm bg-primary text-on-primary font-label text-label-lg hover:bg-surface-dark transition-colors duration-state-change"
            >
              Request Product Catalogue
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}