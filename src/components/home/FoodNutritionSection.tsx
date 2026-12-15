import { RemoteImage } from "@/components/RemoteImage";
import { images } from "@/lib/images";

const products = [
  {
    title: "KrishAlign Fresh",
    description:
      "Responsibly grown, traceable fresh agricultural produce harvested at peak nutritional quality.",
  },
  {
    title: "KrishAlign Wellness",
    description:
      "Functional, nutrition-focused food products designed around clean ingredients and transparency.",
  },
  {
    title: "Natural Fruit-Based Sweeteners",
    description:
      "Minimally processed fruit-derived sweetening alternatives crafted for balanced diets.",
  },
  {
    title: "Vegetarian & Vegan Foods",
    description:
      "Plant-forward culinary staples and value-added agricultural foods for global retail.",
  },
] as const;

export function FoodNutritionSection() {
  return (
    <section
      id="food-nutrition"
      className="py-section-md lg:py-section-lg bg-surface-container-low border-y border-outline-variant"
    >
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12 items-end">
          <div className="lg:col-span-7 flex flex-col gap-3">
            <span className="font-label text-label-md uppercase tracking-widest text-warning">
              Consumer Brands & Innovation
            </span>
            <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-primary">
              Premium Food & Nutrition
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="font-body text-body-md text-on-surface-variant">
              Translating scientific agriculture into clean, transparent, and
              nutrient-dense foods for modern global households.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 relative min-h-[340px]">
            <RemoteImage
              src={images.premiumFoodNutritionHero}
              alt="KrishAlign premium fresh produce, wellness foods, and natural nutrition products"
              fill
              className="object-cover rounded-md border border-outline-variant"
            />
          </div>
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {products.map((product) => (
              <div
                key={product.title}
                className="bg-surface border border-outline-variant rounded-DEFAULT p-6 flex flex-col gap-2"
              >
                <h3 className="font-headline text-title-md text-primary">
                  {product.title}
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {product.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}