import Link from "next/link";
import { routes } from "@/lib/routes";

export function InvestorsHeroSection() {
  return (
    <section className="relative bg-surface-dark text-on-primary overflow-hidden min-h-[560px] flex items-end">
      <div className="absolute inset-0 bg-gradient-to-t from-surface-dark via-surface-dark/90 to-primary/50" />
      <div className="relative max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin py-section-md lg:py-section-lg w-full">
        <div className="max-w-3xl flex flex-col gap-6">
          <div className="flex items-center gap-3">
            <span className="w-8 h-0.5 bg-accent" />
            <span className="font-label text-label-md uppercase tracking-widest text-tertiary-container">
              Building the Future of Agriculture & Food.
            </span>
          </div>
          <h1 className="font-headline text-display-xl-mobile lg:text-display-xl text-on-primary text-balance">
            Investing in Agriculture. Investing in Humanity&apos;s Future.
          </h1>
          <p className="font-body text-body-lg text-on-surface-dark max-w-prose">
            Building an interconnected agriculture, technology, food innovation
            and nutrition ecosystem with international ambitions.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <Link
              href="#investor-access"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-sm bg-accent text-surface-dark font-label text-label-md font-semibold hover:bg-tertiary-container transition-colors duration-state-change"
            >
              Explore Investment Opportunities
            </Link>
            <Link
              href={routes.founderConnect}
              className="px-6 py-3.5 rounded-sm border border-on-primary text-on-primary font-label text-label-lg hover:bg-on-primary hover:text-primary transition-colors duration-state-change"
            >
              Request Investor Information
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}