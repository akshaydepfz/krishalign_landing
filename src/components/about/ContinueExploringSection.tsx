import Link from "next/link";
import { routes } from "@/lib/routes";

export function ContinueExploringSection() {
  return (
    <section className="py-section-md bg-surface">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <h2 className="font-headline text-headline-md text-primary">
          Continue Exploring KrishAlign
        </h2>
        <div className="flex flex-wrap gap-3">
          <Link
            href={routes.founder}
            className="px-5 py-3 rounded-sm bg-primary text-on-primary font-label text-label-lg hover:bg-surface-dark transition-colors duration-state-change"
          >
            Explore Our Founder
          </Link>
          <Link
            href={routes.journey}
            className="px-5 py-3 rounded-sm border border-primary text-primary font-label text-label-lg hover:bg-primary hover:text-on-primary transition-colors duration-state-change"
          >
            Discover Our Journey
          </Link>
          <Link
            href={routes.globalVision}
            className="px-5 py-3 rounded-sm border border-primary text-primary font-label text-label-lg hover:bg-primary hover:text-on-primary transition-colors duration-state-change"
          >
            Understand Our Global Vision
          </Link>
        </div>
      </div>
    </section>
  );
}