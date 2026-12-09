import { RemoteImage } from "@/components/RemoteImage";
import { images } from "@/lib/images";

export function SoilHealthSection() {
  return (
    <section className="py-section-md bg-surface-container-low border-y border-outline-variant">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7">
          <RemoteImage
            src={images.soilDegradation}
            alt="Cross-section of soil, roots, and healthy plants"
            width={800}
            height={320}
            className="w-full h-80 object-cover rounded-md border border-outline-variant"
          />
        </div>
        <div className="lg:col-span-5 flex flex-col gap-4">
          <span className="font-label text-label-md uppercase tracking-widest text-warning">
            Subsurface Insight
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary">
            Healthy Agriculture Begins Beneath the Surface.
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            High-level soil assessment categories: Soil pH, Organic Carbon,
            Macronutrients, Micronutrients, and Soil Health Indicators.
          </p>
        </div>
      </div>
    </section>
  );
}