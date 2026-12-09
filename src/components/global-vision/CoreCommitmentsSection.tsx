import { RemoteImage } from "@/components/RemoteImage";
import { images } from "@/lib/images";

const commitments = [
  {
    image: images.commitmentFarmers,
    alt: "For Farmers",
    label: "FOR FARMERS",
    description:
      "Supporting productive agriculture, informed decisions, access to agricultural inputs and stronger livelihoods.",
  },
  {
    image: images.impactConsumers,
    alt: "For Consumers",
    label: "FOR CONSUMERS",
    description:
      "Connecting people with quality-focused food, transparent origins and nutritional information.",
  },
  {
    image: images.cropNutrition,
    alt: "For The Planet",
    label: "FOR THE PLANET",
    description:
      "Promoting soil health, responsible agricultural input use and sustainable resource management.",
  },
] as const;

export function CoreCommitmentsSection() {
  return (
    <section className="py-section-md lg:py-section-lg bg-surface-container-low border-b border-outline-variant">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {commitments.map((item) => (
            <article
              key={item.label}
              className="relative rounded-md overflow-hidden min-h-[500px] flex items-end bg-surface-dark text-on-primary"
            >
              <RemoteImage
                src={item.image}
                alt={item.alt}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-dark/95 via-surface-dark/70 to-surface-dark/20" />
              <div className="relative p-8 flex flex-col gap-2">
                <span className="font-label text-label-md uppercase tracking-widest text-tertiary-container">
                  {item.label}
                </span>
                <p className="font-body text-body-md text-on-surface-dark">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}