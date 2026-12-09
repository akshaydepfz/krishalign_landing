import { RemoteImage } from "@/components/RemoteImage";
import { images } from "@/lib/images";

export function AcademicBackgroundSection() {
  return (
    <section className="py-section-md lg:py-section-lg bg-surface">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
        <div className="bg-surface-container-low border border-outline-variant rounded-md overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <RemoteImage
              src={images.ukResearch}
              alt="University of Greenwich United Kingdom academic research environment"
              className="w-full h-80 lg:h-full min-h-[320px] object-cover"
            />
          </div>
          <div className="lg:col-span-5 p-8 lg:p-12 flex flex-col justify-center gap-4">
            <span className="font-label text-label-md uppercase tracking-widest text-warning">
              Academic Foundation
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary">
              Master&apos;s in Agriculture for Sustainable Development
            </h2>
            <p className="font-headline text-title-lg text-on-surface">
              University of Greenwich, United Kingdom
            </p>
            <p className="font-body text-body-md text-on-surface-variant">
              Grounded in international agricultural systems research,
              sustainable crop production, food security policy, and ecological
              stewardship.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}