import Link from "next/link";
import { routes } from "@/lib/routes";

export function InvestorEnquiriesSection() {
  return (
    <section
      id="investor-access"
      className="py-section-md lg:py-section-lg bg-primary text-on-primary scroll-mt-20"
    >
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-2xl flex flex-col gap-4">
            <span className="font-label text-label-md uppercase tracking-widest text-accent">
              Private Investor Access
            </span>
            <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-on-primary">
              Confidential Corporate & Investment Enquiries.
            </h2>
            <h3 className="font-headline text-title-lg text-on-primary">
              Built on Innovation. Focused on Long-Term Value.
            </h3>
            <p className="font-body text-body-md text-on-surface-dark">
              Detailed financial documentation and corporate profiles are shared
              exclusively through private channels.
            </p>
            <span className="font-label text-label-sm uppercase tracking-widest text-on-surface-dark">
              Stewardship
            </span>
          </div>
          <Link
            href={routes.founderConnect}
            className="px-6 py-3.5 rounded-sm bg-secondary text-on-secondary font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change shrink-0"
          >
            Request Investor Information
          </Link>
        </div>
      </div>
    </section>
  );
}