import Link from "next/link";
import { RemoteImage } from "@/components/RemoteImage";
import { images } from "@/lib/images";
import { routes } from "@/lib/routes";

export function FarmingEcosystemHeroSection() {
  return (
    <section className="relative bg-surface-dark text-on-primary overflow-hidden">
      <RemoteImage
        src={images.commitmentFarmers}
        alt="Indian farmer standing in healthy crop field with agricultural advisor and drone"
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
              THE NEXT GENERATION OF AGRICULTURE
            </span>
          </div>
          <h1 className="font-headline text-display-xl-mobile lg:text-display-xl text-on-primary text-balance">
            One Farmer.
            <br />
            One Connected Ecosystem.
          </h1>
          <p className="font-body text-body-lg text-on-surface-dark max-w-prose">
            Bringing agricultural products, scientific knowledge, diagnostics,
            technology and market opportunities together to support farmers
            throughout their growing journey.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <Link
              href="#integrated-approach"
              className="px-6 py-3.5 rounded-sm bg-secondary text-on-secondary font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change"
            >
              Explore Our Farming Ecosystem
            </Link>
            <Link
              href={routes.farmerJoin}
              className="px-6 py-3.5 rounded-sm border border-on-primary text-on-primary font-label text-label-lg hover:bg-on-primary hover:text-primary transition-colors duration-state-change"
            >
              Connect With KrishAlign
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}