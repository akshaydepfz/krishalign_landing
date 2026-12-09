import Link from "next/link";
import { MaterialIcon } from "@/components/MaterialIcon";
import { RemoteImage } from "@/components/RemoteImage";
import { images } from "@/lib/images";
import { routes } from "@/lib/routes";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-surface-dark text-on-surface-dark">
      <RemoteImage
        src={images.heroFarmland}
        alt="Expansive green agricultural farmland at sunrise with precision agriculture drone"
        fill
        priority
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-surface-dark/95 via-surface-dark/80 to-surface-dark/45" />
      <div className="relative max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin py-section-md lg:py-section-lg min-h-[680px] flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 w-full items-end">
          <div className="lg:col-span-8 flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <span className="w-8 h-0.5 bg-accent" />
              <span className="font-label text-label-md uppercase tracking-widest text-tertiary-container">
                REIMAGINING THE FUTURE OF FOOD
              </span>
            </div>
            <h1 className="font-headline text-display-xl-mobile lg:text-display-xl text-on-primary text-balance">
              Growing More. Nourishing Better.
            </h1>
            <p className="font-body text-body-lg text-on-surface-dark max-w-prose text-pretty">
              Transforming agriculture through science, technology and
              sustainable innovation to build a healthier, food-secure world.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href={routes.about}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-sm bg-secondary text-on-secondary font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change"
              >
                <span>Explore KrishAlign</span>
                <MaterialIcon name="arrow_forward" className="text-title-lg" />
              </Link>
              <Link
                href="#scientific-innovation"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-sm border border-on-primary text-on-primary font-label text-label-lg hover:bg-on-primary hover:text-primary transition-colors duration-state-change"
              >
                <span>Discover Our Innovation</span>
              </Link>
            </div>
          </div>
          <div className="lg:col-span-4 lg:justify-self-end">
            <div className="bg-surface-dark/80 border border-outline/40 rounded-DEFAULT p-5 flex flex-col gap-2 max-w-xs">
              <span className="font-label text-label-md uppercase tracking-widest text-accent">
                Corporate Mandate
              </span>
              <p className="font-body text-body-sm text-on-surface-dark">
                From Soil Health to Human Health — uniting biotechnology, AI
                precision, and nutrition science.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}