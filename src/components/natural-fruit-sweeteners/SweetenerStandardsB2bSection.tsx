import Link from "next/link";
import { routes } from "@/lib/routes";

export function SweetenerStandardsB2bSection() {
  return (
    <section
      id="sweetener-b2b"
      className="py-section-md lg:py-section-lg bg-surface-container-low border-t border-outline-variant scroll-mt-20"
    >
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <article className="bg-surface border border-outline-variant rounded-DEFAULT p-8 flex flex-col gap-4">
          <span className="font-label text-label-md uppercase tracking-widest text-warning">
            Quality & EIT Food
          </span>
          <h2 className="font-headline text-title-lg text-primary">
            Transparent Standards & Innovation
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            Structured around FSSAI compliance, verified nutrition analysis,
            and Vegetarian/Vegan readiness placeholders, alongside separate EIT
            Food innovation network engagement.
          </p>
        </article>
        <article className="bg-primary text-on-primary rounded-DEFAULT p-8 flex flex-col gap-6">
          <span className="font-label text-label-md uppercase tracking-widest text-accent">
            New Possibilities for Global Food Innovation.
          </span>
          <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-on-primary text-balance">
            Inspired by Nature. Created for Modern Food Experiences.
          </h2>
          <div className="flex flex-wrap gap-3">
            <Link
              href={routes.freshWellnessPartnerships}
              className="px-6 py-3.5 rounded-sm bg-secondary text-on-secondary font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change"
            >
              Request Product Information
            </Link>
            <Link
              href={routes.krishalignWellness}
              className="px-6 py-3.5 rounded-sm border border-on-primary text-on-primary font-label text-label-lg hover:bg-on-primary hover:text-primary transition-colors duration-state-change"
            >
              Explore KrishAlign Wellness
            </Link>
          </div>
        </article>
      </div>
    </section>
  );
}