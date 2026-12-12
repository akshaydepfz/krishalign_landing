import Link from "next/link";
import { MaterialIcon } from "@/components/MaterialIcon";
import { RemoteImage } from "@/components/RemoteImage";
import { images } from "@/lib/images";
import { routes } from "@/lib/routes";

const divisions = [
  {
    title: "Sustainable Agriculture & Farmer Solutions",
    description:
      "Field advisory, farmer services, and connected support across the growing season.",
    image: images.farmerAdvisorHero,
    href: routes.farmerSolutions,
  },
  {
    title: "KrishAlign Crop Nutrition",
    description:
      "Balanced fertilizers, micronutrients, and water-soluble crop nutrition.",
    image: images.scientificCropNutrition,
    href: routes.products,
  },
  {
    title: "KrishAlign Agro Chem",
    description:
      "Authorised insecticides, fungicides, and herbicides for responsible crop protection.",
    image: images.cropProtection,
    href: routes.products,
  },
  {
    title: "KrishAlign Biological Solutions",
    description:
      "Biological agricultural products and nature-inspired formulations for resilient crops.",
    image: images.floweringFruiting,
    href: routes.products,
  },
  {
    title: "Nano Krishi Laboratories",
    description:
      "Soil, water, and plant diagnostics linking laboratory science to field decisions.",
    image: images.soilLab,
    href: routes.innovation,
  },
  {
    title: "AI Drones & Precision Agriculture",
    description:
      "Intelligent crop monitoring and precision zoning concepts under development.",
    image: images.drones,
    href: routes.precisionAgriculture,
  },
  {
    title: "Digital Agriculture Applications",
    description:
      "Seven connected application concepts for farmers, advisors, labs, and partners.",
    image: images.digitalAg,
    href: routes.digitalEcosystem,
  },
  {
    title: "Fresh, Wellness & Human Nutrition",
    description:
      "Nutrition-led food brands, clean-label innovation, and consumer wellness products.",
    image: images.foodNutrition,
    href: routes.freshWellnessNutrition,
  },
] as const;

export function EightIntegratedDivisionsSection() {
  return (
    <section
      id="business-portfolio"
      className="py-section-md lg:py-section-lg bg-surface scroll-mt-20"
    >
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col gap-10">
        <div className="max-w-3xl flex flex-col gap-3">
          <span className="font-label text-label-md uppercase tracking-widest text-warning">
            Complete Business Architecture
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary text-balance">
            Eight Integrated Divisions. One Unified Purpose.
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            Each division strengthens the next—from soil diagnostics and crop
            stewardship to traceable food and targeted human nutrition.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {divisions.map((division) => (
            <article
              key={division.title}
              className="bg-surface-container-low border border-outline-variant rounded-DEFAULT overflow-hidden flex flex-col h-full"
            >
              <RemoteImage
                src={division.image}
                alt=""
                width={360}
                height={160}
                className="w-full h-40 object-cover"
              />
              <div className="p-5 flex flex-col gap-3 flex-1">
                <h3 className="font-headline text-body-sm font-semibold text-primary">
                  {division.title}
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant flex-1">
                  {division.description}
                </p>
                <Link
                  href={division.href}
                  className="inline-flex items-center gap-1.5 font-label text-label-md text-primary hover:text-secondary transition-colors duration-state-change"
                >
                  <span>Explore More</span>
                  <MaterialIcon name="arrow_forward" className="text-body-md" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}