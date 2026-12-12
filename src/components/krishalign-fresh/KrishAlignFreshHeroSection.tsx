import Link from "next/link";
import { RemoteImage } from "@/components/RemoteImage";
import { images } from "@/lib/images";
import { routes } from "@/lib/routes";

export function KrishAlignFreshHeroSection() {
  return (
    <section className="relative bg-surface-dark text-on-primary overflow-hidden">
      <RemoteImage
        src={images.harvest}
        alt="Fresh KrishAlign produce harvest and field vegetables"
        fill
        priority
        className="object-cover"
      />
      <div className="absolute inset-0 bg-surface-dark/85 lg:bg-gradient-to-r lg:from-surface-dark/95 lg:via-surface-dark/85 lg:to-surface-dark/40" />
      <div className="relative max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin py-section-md lg:py-section-lg min-h-[560px] flex items-center">
        <div className="max-w-3xl flex flex-col gap-6">
          <div className="flex items-center gap-3">
            <span className="w-8 h-0.5 bg-accent" />
            <span className="font-label text-label-md uppercase tracking-widest text-tertiary-container">
              Rooted in Nature. Guided by Science.
            </span>
          </div>
          <h1 className="font-headline text-display-xl-mobile lg:text-display-xl text-on-primary text-balance">
            Freshness With Purpose. Nutrition With Meaning.
          </h1>
          <p className="font-body text-body-lg text-on-surface-dark max-w-prose">
            KrishAlign Fresh connects participating growers with households and
            buyers through traceable harvests, responsible handling, and
            nutrition-aware food discovery.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <Link
              href="#fresh-catalogue"
              className="px-6 py-3.5 rounded-sm bg-secondary text-on-secondary font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change"
            >
              Explore Fresh Catalogue
            </Link>
            <Link
              href={routes.freshWellnessNutrition}
              className="px-6 py-3.5 rounded-sm border border-on-primary text-on-primary font-label text-label-lg hover:bg-on-primary hover:text-primary transition-colors duration-state-change"
            >
              Fresh & Wellness Hub
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}