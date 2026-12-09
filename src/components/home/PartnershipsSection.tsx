import Link from "next/link";
import { MaterialIcon } from "@/components/MaterialIcon";
import { routes } from "@/lib/routes";

export function PartnershipsSection() {
  return (
    <section id="partnerships" className="py-section-md lg:py-section-lg bg-surface">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
        <div className="bg-primary text-on-primary rounded-md p-8 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 flex flex-col gap-4">
            <span className="font-label text-label-md uppercase tracking-widest text-accent">
              Global Partnerships
            </span>
            <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-on-primary text-balance">
              Let&apos;s Build the Future of Food. Together.
            </h2>
            <p className="font-body text-body-lg text-on-surface-dark max-w-prose">
              We invite institutional investors, universities, research
              organisations, food retailers, distributors, and technology
              partners to collaborate with KrishAlign.
            </p>
          </div>
          <div className="lg:col-span-4 lg:justify-self-end flex flex-wrap gap-3">
            <Link
              href={routes.founderConnect}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-sm bg-accent text-on-accent font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change"
            >
              <span>Partner With KrishAlign</span>
              <MaterialIcon name="arrow_forward" className="text-title-lg" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}