import { RemoteImage } from "@/components/RemoteImage";
import { images } from "@/lib/images";

export function JourneyHeroSection() {
  return (
    <section className="relative bg-surface-dark text-on-primary overflow-hidden">
      <RemoteImage
        src={images.heroFarmland}
        alt="Evolution from traditional agriculture toward scientific innovation"
        fill
        priority
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-surface-dark/95 via-surface-dark/80 to-surface-dark/45" />
      <div className="relative max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin py-section-md lg:py-section-lg min-h-[480px] flex items-center">
        <div className="max-w-3xl flex flex-col gap-5">
          <div className="flex items-center gap-3">
            <span className="w-8 h-0.5 bg-accent" />
            <span className="font-label text-label-md uppercase tracking-widest text-tertiary-container">
              OUR JOURNEY
            </span>
          </div>
          <h1 className="font-headline text-display-xl-mobile lg:text-display-xl text-on-primary text-balance">
            Rooted in Purpose. Growing with Innovation.
          </h1>
          <p className="font-body text-body-lg text-on-surface-dark max-w-prose">
            An evidence-led chronicle of KrishAlign&apos;s evolution from
            foundational agricultural experience to international scientific and
            nutritional innovation.
          </p>
        </div>
      </div>
    </section>
  );
}