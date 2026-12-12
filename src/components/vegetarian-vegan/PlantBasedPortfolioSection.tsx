import {
  plantBasedCategoryLabel,
  plantBasedProducts,
} from "@/lib/vegetarianVeganProducts";

const filterLabels = ["All Items", "Vegetarian", "Vegan"] as const;

export function PlantBasedPortfolioSection() {
  return (
    <section
      id="plant-based-portfolio"
      className="py-section-md lg:py-section-lg bg-surface scroll-mt-20"
    >
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col gap-10">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-2xl flex flex-col gap-3">
            <span className="font-label text-label-md uppercase tracking-widest text-warning">
              Plant-Based Portfolio
            </span>
            <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-primary text-balance">
              Discover a World of Plant-Based Possibilities.
            </h2>
          </div>
          <div
            className="flex flex-wrap gap-2"
            aria-label="Portfolio filters (display preview)"
          >
            {filterLabels.map((label, index) => (
              <span
                key={label}
                className={
                  index === 0
                    ? "font-label text-label-sm uppercase tracking-wide px-4 py-2 rounded-sm bg-primary text-on-primary"
                    : "font-label text-label-sm uppercase tracking-wide px-4 py-2 rounded-sm border border-outline-variant text-on-surface-variant"
                }
              >
                {label}
              </span>
            ))}
          </div>
        </div>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 list-none p-0 m-0">
          {plantBasedProducts.map((product) => (
            <li
              key={product.title}
              className="bg-surface-container-low border border-outline-variant rounded-DEFAULT p-6 flex flex-col gap-4"
            >
              <span className="inline-flex self-start font-label text-label-sm uppercase tracking-wide px-3 py-1 rounded-sm bg-surface border border-outline-variant text-warning">
                {plantBasedCategoryLabel(product.category)}
              </span>
              <h3 className="font-headline text-title-md text-primary">
                {product.title}
              </h3>
              <p className="font-body text-body-sm text-on-surface-variant flex-1">
                {product.description}
              </p>
              <p className="font-label text-label-sm text-on-surface-variant">
                Status: {product.status}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}