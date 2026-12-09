import { RemoteImage } from "@/components/RemoteImage";
import { images } from "@/lib/images";

const stages = [
  {
    src: images.soilDegradation,
    alt: "Before Planting",
    label: "01 — Before Planting",
    body: "Agricultural planning and soil assessment.",
  },
  {
    src: images.healthyCrops,
    alt: "Planting",
    label: "02 — Planting",
    body: "Input access and expert guidance.",
  },
  {
    src: images.drones,
    alt: "Crop Growth",
    label: "03 — Crop Growth",
    body: "Nutrition, monitoring and crop protection support.",
  },
  {
    src: images.floweringFruiting,
    alt: "Flowering and Fruiting",
    label: "04 — Flowering & Fruiting",
    body: "Crop health and quality-focused management.",
  },
  {
    src: images.qualityHarvestVision,
    alt: "Harvest",
    label: "05 — Harvest",
    body: "Quality awareness and harvest planning.",
  },
  {
    src: images.foodNutrition,
    alt: "After Harvest",
    label: "06 — After Harvest",
    body: "Market connectivity and value-addition opportunities.",
  },
] as const;

export function CropLifecycleSection() {
  return (
    <section className="py-section-md lg:py-section-lg bg-surface">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
        <div className="flex flex-col gap-3 mb-12 max-w-2xl">
          <span className="font-label text-label-md uppercase tracking-widest text-warning">
            Seasonal Journey
          </span>
          <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-primary">
            Complete Crop Lifecycle Support
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {stages.map((stage) => (
            <div
              key={stage.label}
              className="bg-surface-container-low border border-outline-variant rounded-DEFAULT overflow-hidden"
            >
              <RemoteImage
                src={stage.src}
                alt={stage.alt}
                width={640}
                height={160}
                className="w-full h-40 object-cover"
              />
              <div className="p-5">
                <span className="font-label text-label-md text-warning">
                  {stage.label}
                </span>
                <p className="font-body text-body-sm text-on-surface-variant mt-1">
                  {stage.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}