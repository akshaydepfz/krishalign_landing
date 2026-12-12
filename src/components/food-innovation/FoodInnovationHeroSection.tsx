import Link from "next/link";
import { RemoteImage } from "@/components/RemoteImage";
import { images } from "@/lib/images";
import { routes } from "@/lib/routes";

export function FoodInnovationHeroSection() {
  return (
    <section className="relative bg-primary text-on-primary overflow-hidden">
      <RemoteImage
        src={images.qualityHarvestVision}
        alt="Value-added KrishAlign food products from agricultural harvests"
        fill
        priority
        className="object-cover opacity-35"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/95 to-primary/80" />
      <div className="relative max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin py-section-md lg:py-section-lg min-h-[560px] flex items-center">
        <div className="max-w-3xl flex flex-col gap-6">
          <div className="flex items-center gap-3">
            <span className="w-8 h-0.5 bg-accent" />
            <span className="font-label text-label-md uppercase tracking-widest text-accent">
              Value-Added Food Innovation
            </span>
          </div>
          <h1 className="font-headline text-display-xl-mobile lg:text-display-xl text-on-primary text-balance">
            Beyond the Harvest. Beyond the Ordinary.
          </h1>
          <p className="font-body text-body-lg text-on-surface-dark max-w-prose">
            Creating new food experiences and greater value from agricultural
            produce.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <Link
              href="#value-added-collection"
              className="px-6 py-3.5 rounded-sm bg-secondary text-on-secondary font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change"
            >
              Explore Food Innovations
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