import Link from "next/link";
import { routes } from "@/lib/routes";

export function WellnessB2bSection() {
  return (
    <section
      id="wellness-b2b"
      className="py-section-md lg:py-section-lg bg-primary text-on-primary scroll-mt-20"
    >
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-2xl flex flex-col gap-4">
            <span className="font-label text-label-md uppercase tracking-widest text-accent">
              Global Business Possibilities
            </span>
            <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-on-primary text-balance">
              Nourishment Is Not a Trend. It Is a Way of Life.
            </h2>
            <p className="font-body text-body-md text-on-surface-dark">
              Partner with KrishAlign Wellness for retail ranges, institutional
              nutrition programmes, and international food innovation
              collaboration.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href={routes.digitalEcosystem}
              className="px-6 py-3.5 rounded-sm bg-secondary text-on-secondary font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change"
            >
              Wellness App Discovery
            </Link>
            <Link
              href={routes.freshWellnessPartnerships}
              className="px-6 py-3.5 rounded-sm border border-on-primary text-on-primary font-label text-label-lg hover:bg-on-primary hover:text-primary transition-colors duration-state-change"
            >
              Partner With Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}