import { RemoteImage } from "@/components/RemoteImage";
import { images } from "@/lib/images";

const needs = [
  {
    src: images.reliableInputs,
    alt: "Reliable agricultural inputs",
    title: "Reliable Agricultural Inputs",
  },
  {
    src: images.scientificCropNutrition,
    alt: "Scientific crop nutrition",
    title: "Scientific Crop Nutrition",
  },
  {
    src: images.cropProtection,
    alt: "Crop protection",
    title: "Crop Protection",
  },
  {
    src: images.commitmentFarmers,
    alt: "Expert agricultural guidance",
    title: "Expert Agricultural Guidance",
  },
  {
    src: images.accessTechnology,
    alt: "Access to technology",
    title: "Access to Technology",
  },
  {
    src: images.qualityHarvestVision,
    alt: "Better market opportunities",
    title: "Better Market Opportunities",
  },
] as const;

export function FarmerRealitySection() {
  return (
    <section className="py-section-md lg:py-section-lg bg-surface">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
        <div className="flex flex-col gap-3 mb-12 max-w-2xl">
          <span className="font-label text-label-md uppercase tracking-widest text-warning">
            Farmer Reality
          </span>
          <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-primary">
            Agriculture Needs More Than Products.
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {needs.map((item) => (
            <article
              key={item.title}
              className="bg-surface-container-low border border-outline-variant rounded-DEFAULT overflow-hidden"
            >
              <RemoteImage
                src={item.src}
                alt={item.alt}
                width={640}
                height={176}
                className="w-full h-44 object-cover"
              />
              <div className="p-5">
                <h3 className="font-headline text-title-md text-primary">
                  {item.title}
                </h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}