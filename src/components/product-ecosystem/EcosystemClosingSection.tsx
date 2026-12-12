import Link from "next/link";
import { routes } from "@/lib/routes";

export function EcosystemClosingSection() {
  return (
    <section className="py-section-md lg:py-section-lg bg-surface-container-low border-t border-outline-variant">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
        <div className="bg-surface border border-outline-variant rounded-md p-10 lg:p-14 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="flex flex-col gap-3 max-w-2xl">
            <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-primary text-balance">
              Partner Across the KrishAlign Ecosystem.
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              From agricultural inputs and diagnostics to digital innovation and
              nutrition brands—collaborate with KrishAlign where your capability
              strengthens the whole.
            </p>
          </div>
          <Link
            href={routes.founderConnect}
            className="px-6 py-3.5 rounded-sm bg-primary text-on-primary font-label text-label-lg hover:bg-surface-dark transition-colors duration-state-change shrink-0"
          >
            Partner With Us
          </Link>
        </div>
      </div>
    </section>
  );
}