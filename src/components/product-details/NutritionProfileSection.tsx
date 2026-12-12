import { nutritionTemplateRows } from "@/lib/productDetails";

export function NutritionProfileSection() {
  return (
    <section
      id="nutrition-profile"
      className="py-section-md lg:py-section-lg bg-surface-container-low scroll-mt-20"
    >
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col gap-8">
        <div className="max-w-2xl flex flex-col gap-3">
          <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-primary">
            Nutritional Profile (Template Preview)
          </h2>
          <p className="font-label text-label-md uppercase tracking-widest text-on-surface-variant">
            Per 100g / Per Serving
          </p>
          <p className="font-body text-body-sm text-on-surface-variant">
            Final laboratory-verified values populate per SKU label upon batch
            release.
          </p>
        </div>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 list-none p-0 m-0">
          {nutritionTemplateRows.map((row) => (
            <li
              key={row.label}
              className="bg-surface border border-outline-variant rounded-DEFAULT p-5 flex items-center justify-between gap-4"
            >
              <span className="font-headline text-body-sm font-semibold text-primary">
                {row.label}
              </span>
              <span className="font-label text-label-sm text-on-surface-variant">
                {row.value}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}