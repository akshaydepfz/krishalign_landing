import { RemoteImage } from "@/components/RemoteImage";
import { images } from "@/lib/images";

export function TraditionalRootsSection() {
  return (
    <section className="py-section-md lg:py-section-lg bg-primary text-on-primary">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-5">
          <RemoteImage
            src={images.harvest}
            alt="Regional heritage crops and value-added food ingredients"
            width={600}
            height={420}
            className="w-full h-[280px] lg:h-[420px] object-cover rounded-md border border-on-primary/20"
          />
        </div>
        <div className="lg:col-span-7 flex flex-col gap-4">
          <span className="font-label text-label-md uppercase tracking-widest text-accent">
            Traditional Roots
          </span>
          <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-on-primary text-balance">
            Authentic Regional Crops
          </h2>
          <p className="font-body text-body-md text-on-surface-dark max-w-prose">
            Celebrating millets, pulses, and botanicals from diverse
            agro-climatic regions—processed with ingredient transparency for
            export-ready retail and institutional nutrition programmes.
          </p>
        </div>
      </div>
    </section>
  );
}