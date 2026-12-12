import Link from "next/link";

export function SustainabilityHeroSection() {
  return (
    <section className="relative bg-surface-dark text-on-primary overflow-hidden min-h-[520px] flex items-end">
      <div className="absolute inset-0 bg-gradient-to-t from-surface-dark via-surface-dark/80 to-primary/60" />
      <div className="relative max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin py-section-md lg:py-section-lg w-full">
        <div className="max-w-3xl flex flex-col gap-6">
          <div className="flex items-center gap-3">
            <span className="w-8 h-0.5 bg-accent" />
            <span className="font-label text-label-md uppercase tracking-widest text-tertiary-container">
              Growing Responsibly.
            </span>
          </div>
          <h1 className="font-headline text-display-xl-mobile lg:text-display-xl text-on-primary text-balance">
            Growing Today. Protecting Tomorrow.
          </h1>
          <p className="font-body text-body-lg text-on-surface-dark max-w-prose">
            Advancing agricultural innovation while respecting farmers,
            communities and the planet.
          </p>
          <div className="pt-2">
            <Link
              href="#three-dimensions"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-sm bg-secondary text-on-secondary font-label text-label-md font-semibold hover:bg-primary-container hover:text-primary transition-colors duration-state-change"
            >
              Discover Our Impact
              <span aria-hidden="true">↓</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}