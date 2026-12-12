import Link from "next/link";
import { RemoteImage } from "@/components/RemoteImage";
import { images } from "@/lib/images";

export function PrecisionAgricultureHeroSection() {
  return (
    <section className="relative bg-surface-dark text-on-primary overflow-hidden">
      <RemoteImage
        src={images.drones}
        alt="AI-powered agricultural drone over green crop field at sunrise"
        fill
        priority
        className="object-cover"
      />
      <div className="absolute inset-0 bg-surface-dark/80 lg:bg-gradient-to-r lg:from-surface-dark/95 lg:via-surface-dark/80 lg:to-surface-dark/35" />
      <div className="relative max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin py-section-md lg:py-section-lg min-h-[580px] flex items-center">
        <div className="max-w-3xl flex flex-col gap-6">
          <div className="flex items-center gap-3">
            <span className="w-8 h-0.5 bg-accent" />
            <span className="font-label text-label-md uppercase tracking-widest text-tertiary-container">
              The Future of Intelligent Agriculture
            </span>
          </div>
          <h1 className="font-headline text-display-xl-mobile lg:text-display-xl text-on-primary text-balance">
            Agriculture.
            <br />
            From a New Perspective.
          </h1>
          <p className="font-body text-body-lg text-on-surface-dark max-w-prose">
            Exploring artificial intelligence, intelligent crop monitoring and
            precision agricultural technologies to support more informed
            farming decisions.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <Link
              href="#flying-crop-doctor"
              className="px-6 py-3.5 rounded-sm bg-secondary text-on-secondary font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change"
            >
              Explore Aerial Intelligence
            </Link>
            <Link
              href="#digital-apps"
              className="px-6 py-3.5 rounded-sm border border-on-primary text-on-primary font-label text-label-lg hover:bg-on-primary hover:text-primary transition-colors duration-state-change"
            >
              Connected Applications
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}