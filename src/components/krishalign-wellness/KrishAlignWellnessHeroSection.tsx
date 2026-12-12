import Link from "next/link";
import { RemoteImage } from "@/components/RemoteImage";
import { images } from "@/lib/images";

export function KrishAlignWellnessHeroSection() {
  return (
    <section className="relative bg-primary text-on-primary overflow-hidden">
      <RemoteImage
        src={images.foodNutrition}
        alt="KrishAlign Wellness whole-grain and plant-forward nutrition products"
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
              Nourishment With Purpose.
            </span>
          </div>
          <h1 className="font-headline text-display-xl-mobile lg:text-display-xl text-on-primary text-balance">
            Nutrition That Understands Your Needs.
          </h1>
          <p className="font-body text-body-lg text-on-surface-dark max-w-prose">
            Discover quality-focused food innovations, nutritional information
            and dietary choices designed around diverse lifestyles and everyday
            wellbeing.
          </p>
          <div className="flex flex-col gap-3 max-w-prose">
            <h2 className="font-headline text-title-lg text-on-primary">
              Nature-Inspired Food. Modern Nutritional Possibilities.
            </h2>
          </div>
          <div className="flex flex-wrap gap-4 pt-2">
            <Link
              href="#wellness-portfolio"
              className="px-6 py-3.5 rounded-sm bg-secondary text-on-secondary font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change"
            >
              Explore Wellness Portfolio
            </Link>
            <Link
              href="#health-interests"
              className="px-6 py-3.5 rounded-sm border border-on-primary text-on-primary font-label text-label-lg hover:bg-on-primary hover:text-primary transition-colors duration-state-change"
            >
              Dietary Discovery
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}