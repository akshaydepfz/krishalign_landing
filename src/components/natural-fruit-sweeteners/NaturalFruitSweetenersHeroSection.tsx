import Link from "next/link";
import { RemoteImage } from "@/components/RemoteImage";
import { images } from "@/lib/images";
import { routes } from "@/lib/routes";

export function NaturalFruitSweetenersHeroSection() {
  return (
    <section className="relative bg-surface-dark text-on-primary overflow-hidden">
      <RemoteImage
        src={images.harvest}
        alt="Orchard harvest inspiring KrishAlign fruit-derived sweeteners"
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
              Reimagining Everyday Sweetness.
            </span>
          </div>
          <h1 className="font-headline text-display-xl-mobile lg:text-display-xl text-on-primary text-balance">
            Sweetness. Inspired by Fruit.
          </h1>
          <p className="font-body text-body-lg text-on-surface-dark max-w-prose">
            Exploring a new generation of fruit-based food innovations designed
            for modern culinary experiences.
          </p>
          <p className="font-body text-body-sm text-on-surface-dark">
            <Link
              href={routes.krishalignWellness}
              className="underline underline-offset-4 hover:text-on-primary transition-colors"
            >
              KrishAlign Wellness
            </Link>
            {" · "}
            Fruit Sweeteners
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <Link
              href="#sweetener-collection"
              className="px-6 py-3.5 rounded-sm bg-secondary text-on-secondary font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change"
            >
              Explore Sweetener Collection
            </Link>
            <Link
              href={routes.vegetarianVeganProducts}
              className="px-6 py-3.5 rounded-sm border border-on-primary text-on-primary font-label text-label-lg hover:bg-on-primary hover:text-primary transition-colors duration-state-change"
            >
              Vegetarian & Vegan Range
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}