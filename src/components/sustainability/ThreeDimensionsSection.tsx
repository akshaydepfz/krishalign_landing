import { RemoteImage } from "@/components/RemoteImage";
import { sustainabilityDimensions } from "@/lib/sustainabilitySocialImpact";

export function ThreeDimensionsSection() {
  return (
    <section
      id="three-dimensions"
      className="py-section-md lg:py-section-lg bg-surface scroll-mt-20"
    >
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col gap-8">
        {sustainabilityDimensions.map((dimension, index) => (
          <article
            key={dimension.id}
            className={`grid grid-cols-1 lg:grid-cols-2 gap-0 rounded-DEFAULT overflow-hidden border border-outline-variant ${
              index % 2 === 1 ? "lg:[direction:rtl]" : ""
            }`}
          >
            <div className="relative min-h-[280px] lg:min-h-[360px] lg:[direction:ltr]">
              <RemoteImage
                src={dimension.image}
                alt={dimension.imageAlt}
                fill
                className="object-cover"
              />
            </div>
            <div className="flex flex-col justify-center gap-4 p-8 lg:p-10 bg-surface-container-low lg:[direction:ltr]">
              <span className="font-label text-label-md uppercase tracking-widest text-warning">
                {dimension.eyebrow}
              </span>
              <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-primary">
                {dimension.title}
              </h2>
              <p className="font-body text-body-md text-on-surface-variant max-w-prose">
                {dimension.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}