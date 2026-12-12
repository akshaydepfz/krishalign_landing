import Link from "next/link";
import { routes } from "@/lib/routes";

export function CertificationsHeroSection() {
  return (
    <section className="relative bg-primary text-on-primary overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-surface-dark/40" />
      <div className="relative max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin py-section-md lg:py-section-lg">
        <nav
          className="font-body text-body-sm text-on-surface-dark mb-8"
          aria-label="Breadcrumb"
        >
          <Link href={routes.home} className="hover:text-on-primary transition-colors">
            Home
          </Link>
          {" · "}
          <span className="text-on-primary">Certifications</span>
          {" · "}
          <Link
            href={routes.foodSafetyTraceability}
            className="hover:text-on-primary transition-colors"
          >
            Food Safety
          </Link>
        </nav>
        <div className="max-w-3xl flex flex-col gap-6">
          <div className="flex items-center gap-3">
            <span className="w-8 h-0.5 bg-accent" />
            <span className="font-label text-label-md uppercase tracking-widest text-accent">
              Regulatory & Dietary Credentials
            </span>
          </div>
          <h1 className="font-headline text-display-xl-mobile lg:text-display-xl text-on-primary text-balance">
            Trust. Built on Transparency.
          </h1>
          <p className="font-body text-body-lg text-on-surface-dark max-w-prose">
            Recognising quality, dietary preferences and responsible food
            innovation.
          </p>
          <div className="flex flex-wrap gap-2 pt-2">
            <span className="font-label text-label-sm uppercase tracking-wide px-3 py-1.5 rounded-sm border border-dashed border-on-primary/50 text-on-surface-dark">
              Vegetarian Society — Approval Pending
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}