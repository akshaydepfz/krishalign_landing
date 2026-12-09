import Link from "next/link";
import { routes } from "@/lib/routes";

export function JourneyClosingSection() {
  return (
    <section className="py-section-md bg-primary text-on-primary">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div className="flex flex-col gap-2">
          <span className="font-label text-label-md uppercase tracking-widest text-accent">
            Looking Ahead
          </span>
          <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-on-primary">
            Our Journey Is Just Beginning.
          </h2>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href={routes.globalVision}
            className="px-6 py-3.5 rounded-sm bg-secondary text-on-secondary font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change"
          >
            Explore Our Global Vision
          </Link>
          <Link
            href={routes.founderConnect}
            className="px-6 py-3.5 rounded-sm border border-on-primary text-on-primary font-label text-label-lg hover:bg-on-primary hover:text-primary transition-colors duration-state-change"
          >
            Partner With KrishAlign
          </Link>
        </div>
      </div>
    </section>
  );
}