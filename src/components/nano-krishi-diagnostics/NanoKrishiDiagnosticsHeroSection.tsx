import Link from "next/link";
import { RemoteImage } from "@/components/RemoteImage";
import { images } from "@/lib/images";

export function NanoKrishiDiagnosticsHeroSection() {
  return (
    <section className="relative bg-surface-dark text-on-primary overflow-hidden">
      <RemoteImage
        src={images.soilLab}
        alt="Nano Krishi Laboratories agricultural diagnostic facility"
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
              Nano Krishi Laboratories · Agricultural Science Made Accessible
            </span>
          </div>
          <h1 className="font-headline text-display-xl-mobile lg:text-display-xl text-on-primary text-balance">
            Understand the Soil. Understand the Plant. Empower the Farmer.
          </h1>
          <p className="font-body text-body-lg text-on-surface-dark max-w-prose">
            Connecting laboratory-grade soil, water, leaf, and plant health
            diagnostics with portable field testing concepts and digital
            technician reporting.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <Link
              href="#diagnostic-services"
              className="px-6 py-3.5 rounded-sm bg-secondary text-on-secondary font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change"
            >
              Explore Diagnostic Services
            </Link>
            <Link
              href="#diagnostic-products"
              className="px-6 py-3.5 rounded-sm border border-on-primary text-on-primary font-label text-label-lg hover:bg-on-primary hover:text-primary transition-colors duration-state-change"
            >
              Diagnostic Products
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}