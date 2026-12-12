import Link from "next/link";
import { RemoteImage } from "@/components/RemoteImage";
import { images } from "@/lib/images";
import { routes } from "@/lib/routes";

const innovationPillars = [
  { label: "Agri Inputs & Bio", image: images.scientificCropNutrition },
  { label: "Nano Krishi Labs", image: images.soilLab },
  { label: "AI Drones & Apps", image: images.drones },
  { label: "Fresh & Wellness", image: images.foodNutrition },
] as const;

export function ProductEcosystemHeroSection() {
  return (
    <section className="relative bg-surface-dark text-on-primary overflow-hidden">
      <RemoteImage
        src={images.qualityHarvestVision}
        alt="KrishAlign integrated agricultural and nutrition enterprise landscape"
        fill
        priority
        className="object-cover"
      />
      <div className="absolute inset-0 bg-surface-dark/85 lg:bg-gradient-to-r lg:from-surface-dark/95 lg:via-surface-dark/85 lg:to-surface-dark/50" />
      <div className="relative max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin py-section-md lg:py-section-lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <span className="w-8 h-0.5 bg-accent" />
              <span className="font-label text-label-md uppercase tracking-widest text-tertiary-container">
                One Brand. Multiple Innovations.
              </span>
            </div>
            <h1 className="font-headline text-display-xl-mobile lg:text-display-xl text-on-primary text-balance">
              Advancing Agriculture. Transforming Food. Nourishing Humanity.
            </h1>
            <p className="font-body text-body-lg text-on-surface-dark max-w-prose">
              KrishAlign unites crop nutrition, crop protection, biologicals,
              Nano Krishi diagnostics, AI precision drones, seven digital
              applications, and nutrition-led food brands under one connected
              science-driven enterprise.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                href="#business-portfolio"
                className="px-6 py-3.5 rounded-sm bg-secondary text-on-secondary font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change"
              >
                Explore Ecosystem
              </Link>
              <Link
                href={routes.products}
                className="px-6 py-3.5 rounded-sm border border-on-primary text-on-primary font-label text-label-lg hover:bg-on-primary hover:text-primary transition-colors duration-state-change"
              >
                Browse Product Portfolio
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5 grid grid-cols-2 gap-3">
            {innovationPillars.map((pillar) => (
              <div
                key={pillar.label}
                className="relative h-36 sm:h-44 rounded-md overflow-hidden border border-outline/30"
              >
                <RemoteImage
                  src={pillar.image}
                  alt=""
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-surface-dark/55 flex items-end p-3">
                  <span className="font-label text-label-sm uppercase tracking-widest text-accent">
                    {pillar.label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}