import { productCulinaryUses } from "@/lib/productDetails";

export function CulinaryExperiencesSection() {
  return (
    <section className="py-section-md lg:py-section-lg bg-surface">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col gap-10">
        <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-primary">
          Made for Everyday Experiences.
        </h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 list-none p-0 m-0">
          {productCulinaryUses.map((use) => (
            <li
              key={use.title}
              className="bg-surface-container-low border border-outline-variant rounded-DEFAULT p-5 flex flex-col gap-2"
            >
              <h3 className="font-headline text-title-md text-primary">
                {use.title}
              </h3>
              <p className="font-body text-body-sm text-on-surface-variant">
                {use.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}