import { RemoteImage } from "@/components/RemoteImage";
import { images } from "@/lib/images";

const divisions = [
  {
    image: images.businessEcosystemSustainableAg,
    alt: "Sustainable Agriculture and Farmer Solutions",
    label: "Division 01",
    title: "Sustainable Agriculture & Farmer Solutions",
    description:
      "Field advisory, regenerative agronomy, and resilient farming practices strengthening rural livelihoods.",
  },
  {
    image: images.businessEcosystemCropNutrition,
    alt: "Scientific Crop Nutrition and Biological Innovation",
    label: "Division 02",
    title: "Scientific Crop Nutrition & Biological Innovation",
    description:
      "Balanced biological and mineral crop nutrition engineered to restore soil health and plant resilience.",
  },
  {
    image: images.businessEcosystemNanoKrishiLab,
    alt: "Nano Krishi Laboratories",
    label: "Division 03",
    title: "Nano Krishi Laboratories",
    description:
      "Dedicated soil microbiology, water, and plant tissue diagnostic laboratories guiding precision decisions.",
  },
  {
    image: images.businessEcosystemAiDrones,
    alt: "AI Drones and Precision Agriculture",
    label: "Division 04",
    title: "AI Drones & Precision Agriculture",
    description:
      "Multispectral aerial intelligence and autonomous field systems optimizing input efficiency.",
  },
  {
    image: images.businessEcosystemDigitalAg,
    alt: "Digital Agriculture Ecosystem",
    label: "Division 05",
    title: "Digital Agriculture Ecosystem",
    description:
      "Connected farm management, advisory, and traceability platforms uniting growers and buyers.",
  },
  {
    image: images.businessEcosystemFoodNutrition,
    alt: "Food Technology and Human Nutrition",
    label: "Division 06",
    title: "Food Technology & Human Nutrition",
    description:
      "Clean-label food innovation, natural fruit-based sweeteners, and nutrient-dense consumer products.",
  },
] as const;

export function BusinessEcosystemSection() {
  return (
    <section
      id="business-ecosystem"
      className="py-section-md lg:py-section-lg bg-surface-container-low border-y border-outline-variant"
    >
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-12 items-end">
          <div className="lg:col-span-7 flex flex-col gap-3">
            <span className="font-label text-label-md uppercase tracking-widest text-warning">
              Business Architecture
            </span>
            <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-primary">
              Our Business Ecosystem
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="font-body text-body-md text-on-surface-variant">
              Six specialized divisions operating in alignment across the
              agricultural and nutritional value chain.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {divisions.map((division) => (
            <article
              key={division.label}
              className="bg-surface border border-outline-variant rounded-DEFAULT overflow-hidden flex flex-col h-full"
            >
              <div className="relative h-48 w-full">
                <RemoteImage
                  src={division.image}
                  alt={division.alt}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6 flex flex-col gap-2 flex-1">
                <span className="font-label text-label-md uppercase tracking-widest text-warning">
                  {division.label}
                </span>
                <h3 className="font-headline text-title-lg text-primary">
                  {division.title}
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {division.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}