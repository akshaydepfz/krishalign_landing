import { freshNutritionHighlights } from "@/lib/krishalignFresh";
import { RemoteImage } from "@/components/RemoteImage";
import { images } from "@/lib/images";

export function FreshNutritionDiscoverySection() {
  return (
    <section className="py-section-md lg:py-section-lg bg-primary text-on-primary">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 flex flex-col gap-5">
          <span className="font-label text-label-md uppercase tracking-widest text-accent">
            Nutritional Discovery
          </span>
          <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-on-primary text-balance">
            More Than Freshness. Understand the Nutrition in Your Food.
          </h2>
          <p className="font-body text-body-md text-on-surface-dark">
            Explore fresh produce by dietary fibre, vitamin and mineral profile,
            and balanced meal inspiration—without unsubstantiated medical claims.
          </p>
          <ul className="flex flex-col gap-2 list-none p-0 m-0">
            {freshNutritionHighlights.map((item) => (
              <li
                key={item}
                className="font-body text-body-sm bg-surface-dark/50 rounded-sm px-4 py-2.5"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
        <RemoteImage
          src={images.foodNutrition}
          alt="Fresh produce nutrition discovery concept"
          width={720}
          height={380}
          className="lg:col-span-6 w-full h-[300px] lg:h-[380px] object-cover rounded-md border border-outline/40"
        />
      </div>
    </section>
  );
}