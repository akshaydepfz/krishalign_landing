import Link from "next/link";
import { RemoteImage } from "@/components/RemoteImage";
import { images } from "@/lib/images";

export function GlobalVisionHeroSection() {
  return (
    <section className="relative bg-surface-dark text-on-primary overflow-hidden">
      <RemoteImage
        src={images.heroFarmland}
        alt="Expansive agricultural fields with modern technology"
        fill
        priority
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-surface-dark/95 via-surface-dark/80 to-surface-dark/40" />
      <div className="relative max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin py-section-md lg:py-section-lg min-h-[600px] flex items-center">
        <div className="max-w-3xl flex flex-col gap-6">
          <div className="flex items-center gap-3">
            <span className="w-8 h-0.5 bg-accent" />
            <span className="font-label text-label-md uppercase tracking-widest text-tertiary-container">
              OUR PURPOSE. OUR FUTURE.
            </span>
          </div>
          <h1 className="font-headline text-display-xl-mobile lg:text-display-xl text-on-primary text-balance">
            Growing More.
            <br />
            Nourishing the World.
          </h1>
          <p className="font-body text-body-lg text-on-surface-dark max-w-prose text-pretty">
            Connecting agriculture, science, technology and food innovation to
            build a healthier, more sustainable and food-secure future.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <Link
              href="#vision-mission"
              className="px-6 py-3.5 rounded-sm bg-secondary text-on-secondary font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change"
            >
              Discover Our Vision
            </Link>
            <Link
              href="#ecosystem-circle"
              className="px-6 py-3.5 rounded-sm border border-on-primary text-on-primary font-label text-label-lg hover:bg-on-primary hover:text-primary transition-colors duration-state-change"
            >
              Explore Our Ecosystem
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}