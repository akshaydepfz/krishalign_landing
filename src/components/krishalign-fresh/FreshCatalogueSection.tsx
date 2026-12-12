import { freshCatalogueCategories } from "@/lib/krishalignFresh";

export function FreshCatalogueSection() {
  return (
    <section
      id="fresh-catalogue"
      className="py-section-md lg:py-section-lg bg-surface scroll-mt-20"
    >
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col gap-10">
        <div className="max-w-2xl flex flex-col gap-3">
          <span className="font-label text-label-md uppercase tracking-widest text-warning">
            Complete Fresh Catalogue
          </span>
          <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-primary">
            Discover the Diversity of Fresh Food.
          </h2>
        </div>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-5 list-none p-0 m-0">
          {freshCatalogueCategories.map((category) => (
            <li
              key={category.title}
              className="bg-surface-container-low border border-outline-variant rounded-DEFAULT p-6 flex flex-col gap-4"
            >
              <span className="font-label text-label-sm uppercase tracking-widest text-warning">
                {category.eyebrow}
              </span>
              <h3 className="font-headline text-title-lg text-primary">{category.title}</h3>
              <p className="font-body text-body-md text-on-surface-variant">
                {category.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {category.examples.map((example) => (
                  <span
                    key={example}
                    className="font-body text-body-sm bg-surface border border-outline-variant rounded-sm px-3 py-1.5"
                  >
                    {example}
                  </span>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}