import { essentialNutritionPillars } from "@/lib/globalNutrition";

export function DietaryBuildingBlocksSection() {
  return (
    <section className="py-section-md lg:py-section-lg bg-surface-container-low border-y border-outline-variant">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col gap-10">
        <div className="max-w-2xl flex flex-col gap-3">
          <span className="font-label text-label-md uppercase tracking-widest text-warning">
            Dietary Building Blocks
          </span>
          <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-primary">
            Eight Essential Pillars of Everyday Nutrition.
          </h2>
        </div>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 list-none p-0 m-0">
          {essentialNutritionPillars.map((pillar) => (
            <li
              key={pillar.title}
              className="bg-surface border border-outline-variant rounded-DEFAULT p-5 flex flex-col gap-2"
            >
              <h3 className="font-headline text-title-md text-primary">
                {pillar.title}
              </h3>
              <p className="font-body text-body-sm text-on-surface-variant">
                {pillar.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}