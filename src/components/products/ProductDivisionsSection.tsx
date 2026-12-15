import { RemoteImage } from "@/components/RemoteImage";
import { images } from "@/lib/images";

const divisions = [
  {
    variant: "light" as const,
    image: images.productsDivisionCropNutrition,
    alt: "KrishAlign Crop Nutrition",
    label: "KRISHALIGN CROP NUTRITION",
    labelClass: "font-label text-label-md uppercase tracking-widest text-warning",
    body: "Fertilizers, micronutrients, water-soluble nutrition and plant growth-supporting products.",
    bodyClass: "font-body text-body-sm text-on-surface-variant",
  },
  {
    variant: "primary" as const,
    image: images.productsDivisionAgroChem,
    alt: "KrishAlign Agro Chem",
    label: "KRISHALIGN AGRO CHEM",
    labelClass: "font-label text-label-md uppercase tracking-widest text-accent",
    body: "Insecticides, fungicides, herbicides and other authorised crop protection solutions.",
    bodyClass: "font-body text-body-sm text-on-surface-dark",
  },
  {
    variant: "light" as const,
    image: images.productsDivisionBiological,
    alt: "KrishAlign Biological Solutions",
    label: "KRISHALIGN BIOLOGICAL SOLUTIONS",
    labelClass: "font-label text-label-md uppercase tracking-widest text-warning",
    body: "Biological agricultural products, microbial products and nature-inspired agricultural solutions.",
    bodyClass: "font-body text-body-sm text-on-surface-variant",
  },
] as const;

export function ProductDivisionsSection() {
  return (
    <section className="py-section-md bg-surface">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin grid grid-cols-1 lg:grid-cols-3 gap-6">
        {divisions.map((division) => (
          <article
            key={division.label}
            className={
              division.variant === "primary"
                ? "bg-primary text-on-primary rounded-md overflow-hidden flex flex-col"
                : "bg-surface-container-low border border-outline-variant rounded-md overflow-hidden flex flex-col"
            }
          >
            <RemoteImage
              src={division.image}
              alt={division.alt}
              width={480}
              height={192}
              className="w-full h-48 object-cover"
            />
            <div className="p-6 flex flex-col gap-2">
              <span className={division.labelClass}>{division.label}</span>
              <p className={division.bodyClass}>{division.body}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}