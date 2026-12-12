import Link from "next/link";
import { earlyCareersCopy } from "@/lib/careers";
import { routes } from "@/lib/routes";

export function EarlyCareersSection() {
  return (
    <section className="py-section-md lg:py-section-lg bg-surface">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
        <div className="bg-primary text-on-primary rounded-DEFAULT p-8 lg:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-2xl flex flex-col gap-4">
            <span className="font-label text-label-md uppercase tracking-widest text-accent">
              Early Careers
            </span>
            <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-on-primary">
              Your First Step. A Meaningful Direction.
            </h2>
            <p className="font-body text-body-md text-on-surface-dark">
              {earlyCareersCopy}
            </p>
          </div>
          <Link
            href={routes.founderConnect}
            className="px-6 py-3.5 rounded-sm bg-secondary text-on-secondary font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change shrink-0"
          >
            Register Internship Interest
          </Link>
        </div>
      </div>
    </section>
  );
}