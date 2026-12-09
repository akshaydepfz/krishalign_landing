import { RemoteImage } from "@/components/RemoteImage";
import { images } from "@/lib/images";

const journeySteps = [
  {
    image: images.soilDegradation,
    alt: "Healthy Soil",
    title: "Healthy Soil",
    highlight: false,
  },
  {
    image: images.healthyCrops,
    alt: "Healthy Crops",
    title: "Healthy Crops",
    highlight: false,
  },
  {
    image: images.qualityHarvestVision,
    alt: "Quality Harvest",
    title: "Quality Harvest",
    highlight: false,
  },
  {
    image: images.foodNutrition,
    alt: "Quality Food",
    title: "Quality Food",
    highlight: false,
  },
  {
    image: images.impactConsumers,
    alt: "Better-Informed Nutrition",
    title: "Better-Informed Nutrition",
    highlight: true,
  },
] as const;

export function SoilToHealthJourneySection() {
  return (
    <section className="py-section-md bg-surface-container-low border-y border-outline-variant">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
        <div className="flex flex-col gap-3 mb-10 max-w-3xl">
          <span className="font-label text-label-md uppercase tracking-widest text-warning">
            Visual Journey
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary">
            Every Better Food System Begins on the Farm.
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {journeySteps.map((step) => (
            <article
              key={step.title}
              className={
                step.highlight
                  ? "bg-primary text-on-primary rounded-DEFAULT overflow-hidden"
                  : "bg-surface border border-outline-variant rounded-DEFAULT overflow-hidden"
              }
            >
              <RemoteImage
                src={step.image}
                alt={step.alt}
                className="w-full h-36 object-cover"
              />
              <div className="p-4">
                <h3
                  className={
                    step.highlight
                      ? "font-headline text-body-md font-semibold text-on-primary"
                      : "font-headline text-title-md text-primary"
                  }
                >
                  {step.title}
                </h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}