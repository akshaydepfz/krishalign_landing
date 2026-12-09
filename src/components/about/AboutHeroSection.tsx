import { RemoteImage } from "@/components/RemoteImage";
import { images } from "@/lib/images";

export function AboutHeroSection() {
  return (
    <section className="bg-surface border-b border-outline-variant">
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-6 px-page-margin-mobile lg:px-page-margin py-section-md lg:py-section-lg flex flex-col justify-center gap-6">
          <div className="flex items-center gap-3">
            <span className="w-8 h-0.5 bg-warning" />
            <span className="font-label text-label-md uppercase tracking-widest text-warning">
              WHO WE ARE
            </span>
          </div>
          <h1 className="font-headline text-display-xl-mobile lg:text-display-xl text-primary text-balance">
            Beyond Agriculture. Towards a Healthier World.
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
            KrishAlign Private Limited is a science-led agricultural,
            biotechnology, digital intelligence, and human nutrition enterprise
            built to transform how food is grown, verified, and delivered.
          </p>
        </div>
        <div className="lg:col-span-6 grid grid-cols-2 min-h-[420px] lg:min-h-[580px]">
          <RemoteImage
            src={images.heroFarmland}
            alt="Sunlit agricultural farmland"
            className="w-full h-full object-cover"
          />
          <RemoteImage
            src={images.soilLab}
            alt="Scientific agricultural research laboratory"
            className="w-full h-full object-cover border-l border-outline-variant"
          />
        </div>
      </div>
    </section>
  );
}