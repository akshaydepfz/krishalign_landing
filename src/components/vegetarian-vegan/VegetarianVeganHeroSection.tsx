import Link from "next/link";
import { RemoteImage } from "@/components/RemoteImage";
import { images } from "@/lib/images";
import { routes } from "@/lib/routes";

export function VegetarianVeganHeroSection() {
  return (
    <section className="relative bg-primary text-on-primary overflow-hidden">
      <RemoteImage
        src={images.foodNutrition}
        alt="KrishAlign vegetarian and vegan plant-based food range"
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
              Plant-Based Food Innovation.
            </span>
          </div>
          <h1 className="font-headline text-display-xl-mobile lg:text-display-xl text-on-primary text-balance">
            Rooted in Plants. Inspired by Nature. Created for Modern Living.
          </h1>
          <p className="font-body text-body-lg text-on-surface-dark max-w-prose">
            Discover quality-focused vegetarian and vegan food innovations
            combining agricultural heritage, ingredient transparency and modern
            food experiences.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <Link
              href="#vegetarian-collection"
              className="px-6 py-3.5 rounded-sm bg-secondary text-on-secondary font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change"
            >
              Explore Vegetarian Collection
            </Link>
            <Link
              href="#vegan-collection"
              className="px-6 py-3.5 rounded-sm border border-on-primary text-on-primary font-label text-label-lg hover:bg-on-primary hover:text-primary transition-colors duration-state-change"
            >
              Explore Vegan Collection
            </Link>
          </div>
          <p className="font-body text-body-sm text-on-surface-dark pt-2">
            <Link
              href={routes.krishalignWellness}
              className="underline underline-offset-4 hover:text-on-primary transition-colors"
            >
              KrishAlign Wellness
            </Link>
            {" · "}
            Vegetarian & Vegan
          </p>
        </div>
      </div>
    </section>
  );
}