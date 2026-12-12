import Link from "next/link";
import { RemoteImage } from "@/components/RemoteImage";
import { images } from "@/lib/images";
import { routes } from "@/lib/routes";

export function DeliveryAdminHeroSection() {
  return (
    <section className="relative bg-surface-dark text-on-primary overflow-hidden">
      <RemoteImage
        src={images.reliableInputs}
        alt="KrishAlign delivery and logistics across agricultural supply chains"
        fill
        priority
        className="object-cover"
      />
      <div className="absolute inset-0 bg-surface-dark/85 lg:bg-gradient-to-r lg:from-surface-dark/95 lg:via-surface-dark/85 lg:to-surface-dark/45" />
      <div className="relative max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin py-section-md lg:py-section-lg min-h-[560px] flex items-center">
        <div className="max-w-3xl flex flex-col gap-6">
          <div className="flex items-center gap-3">
            <span className="w-8 h-0.5 bg-accent" />
            <span className="font-label text-label-md uppercase tracking-widest text-tertiary-container">
              Connected Services. Connected Experiences.
            </span>
          </div>
          <h1 className="font-headline text-display-xl-mobile lg:text-display-xl text-on-primary text-balance">
            From Farm to Doorstep. Connected Through Technology.
          </h1>
          <p className="font-body text-body-lg text-on-surface-dark max-w-prose">
            Bringing agricultural products, fresh produce, food innovations and
            business services together through a connected digital experience.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <Link
              href="#delivery-app"
              className="px-6 py-3.5 rounded-sm bg-secondary text-on-secondary font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change"
            >
              Explore Delivery Services
            </Link>
            <Link
              href={routes.digitalEcosystem}
              className="px-6 py-3.5 rounded-sm border border-on-primary text-on-primary font-label text-label-lg hover:bg-on-primary hover:text-primary transition-colors duration-state-change"
            >
              Discover Our Digital Ecosystem
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}