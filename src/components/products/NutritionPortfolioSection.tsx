import { RemoteImage } from "@/components/RemoteImage";
import { images } from "@/lib/images";

const categories = [
  "Water-Soluble Fertilizers",
  "NPK Fertilizers",
  "Secondary & Ca/Mg Nutrition",
  "Chelated Micronutrients",
  "Plant Biostimulants",
  "Organic & Soil Health",
] as const;

export function NutritionPortfolioSection() {
  return (
    <section className="py-section-md bg-surface-container-low border-y border-outline-variant">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-5 flex flex-col gap-4">
          <span className="font-label text-label-md uppercase tracking-widest text-warning">
            Nutrition Portfolio
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary">
            Fertilizers & Crop Nutrition
          </h2>
          <p className="font-body text-body-sm text-on-surface-variant">
            Concept product categories supporting balanced plant nutrition
            without unverified composition claims.
          </p>
          <div className="flex flex-wrap gap-2 pt-2">
            {categories.map((category) => (
              <span
                key={category}
                className="px-3 py-1.5 rounded-sm bg-surface border border-outline-variant font-label text-label-sm text-primary"
              >
                {category}
              </span>
            ))}
          </div>
        </div>
        <div className="lg:col-span-7">
          <RemoteImage
            src={images.productsNutritionPortfolio}
            alt="KrishAlign fertilizer bags and water-soluble nutrient pouches"
            width={800}
            height={320}
            className="w-full h-80 object-cover rounded-md border border-outline-variant"
          />
        </div>
      </div>
    </section>
  );
}