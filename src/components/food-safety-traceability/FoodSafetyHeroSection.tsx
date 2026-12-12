import Link from "next/link";
import { routes } from "@/lib/routes";

export function FoodSafetyHeroSection() {
  return (
    <section className="relative bg-surface-dark text-on-primary overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-surface-dark via-primary to-surface-dark/90" />
      <div className="relative max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin py-section-md lg:py-section-lg">
        <nav
          className="font-body text-body-sm text-on-surface-dark mb-8"
          aria-label="Breadcrumb"
        >
          <Link href={routes.home} className="hover:text-on-primary transition-colors">
            Home
          </Link>
          {" · "}
          <Link
            href={routes.internationalCertifications}
            className="hover:text-on-primary transition-colors"
          >
            Certifications
          </Link>
          {" · "}
          <span className="text-on-primary">Food Safety</span>
        </nav>
        <div className="max-w-3xl flex flex-col gap-6">
          <div className="flex items-center gap-3">
            <span className="w-8 h-0.5 bg-accent" />
            <span className="font-label text-label-md uppercase tracking-widest text-tertiary-container">
              Food Safety & Traceability
            </span>
          </div>
          <h1 className="font-headline text-display-xl-mobile lg:text-display-xl text-on-primary text-balance">
            Quality You Can Understand. Transparency You Can Trust.
          </h1>
          <p className="font-body text-body-lg text-on-surface-dark max-w-prose">
            From cultivated soil to labelled pack, every step is documented for
            clarity.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <Link
              href="#farm-to-fork-pathway"
              className="px-6 py-3.5 rounded-sm bg-secondary text-on-secondary font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change"
            >
              Farm-to-Fork Pathway
            </Link>
            <Link
              href={routes.internationalCertifications}
              className="px-6 py-3.5 rounded-sm border border-on-primary text-on-primary font-label text-label-lg hover:bg-on-primary hover:text-primary transition-colors duration-state-change"
            >
              Certifications
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}