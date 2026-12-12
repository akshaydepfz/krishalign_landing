import Link from "next/link";
import { routes } from "@/lib/routes";

export function PrecisionImpactClosingSection() {
  return (
    <section
      id="technology-enquiries"
      className="py-section-md lg:py-section-lg bg-surface-container-low border-t border-outline-variant scroll-mt-20"
    >
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
        <div className="bg-surface border border-outline-variant rounded-md p-10 lg:p-14 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="flex flex-col gap-3 max-w-2xl">
            <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-primary text-balance">
              Intelligent Agriculture.
              <br />
              Meaningful Human Impact.
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              KrishAlign Private Limited — Growing More. Nourishing Better.
            </p>
          </div>
          <Link
            href={routes.founderConnect}
            className="px-6 py-3.5 rounded-sm bg-primary text-on-primary font-label text-label-lg hover:bg-surface-dark transition-colors duration-state-change shrink-0"
          >
            Technology & Enquiries
          </Link>
        </div>
      </div>
    </section>
  );
}