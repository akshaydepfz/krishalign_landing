import Link from "next/link";

export function DigitalEcosystemHeroSection() {
  return (
    <section className="relative bg-primary text-on-primary overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(129,184,61,0.25),transparent_55%)]" />
      <div className="relative max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin py-section-md lg:py-section-lg">
        <div className="max-w-3xl flex flex-col gap-6">
          <div className="flex items-center gap-3">
            <span className="w-8 h-0.5 bg-accent" />
            <span className="font-label text-label-md uppercase tracking-widest text-accent">
              One Connected Digital Ecosystem
            </span>
          </div>
          <h1 className="font-headline text-display-xl-mobile lg:text-display-xl text-on-primary text-balance">
            Seven Applications. One Connected Future.
          </h1>
          <p className="font-body text-body-lg text-on-surface-dark max-w-prose">
            Purpose-built digital platforms linking farmers, field advisors,
            Nano Krishi laboratories, logistics partners, enterprise operations,
            fresh produce buyers, and nutrition-focused households.
          </p>
          <Link
            href="#app-01"
            className="inline-flex w-fit px-6 py-3.5 rounded-sm bg-secondary text-on-secondary font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change"
          >
            Explore All 7 Apps
          </Link>
        </div>
      </div>
    </section>
  );
}