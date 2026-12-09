const portfolioProducts = [
  {
    name: "DOMINOR",
    subtitle: "Crop Protection — Authorised Use Pending",
  },
  {
    name: "CONFEX",
    subtitle: "Crop Protection — Authorised Use Pending",
  },
  {
    name: "PREVIA TOP",
    subtitle: "Fungicide Concept — Authorised Use Pending",
  },
  {
    name: "DUO FIX",
    subtitle: "Crop Protection — Authorised Use Pending",
  },
  {
    name: "OXICOP",
    subtitle: "Crop Protection — Authorised Use Pending",
  },
  {
    name: "MAIZON",
    subtitle: "Herbicide Concept — Authorised Use Pending",
  },
  {
    name: "CYPRON",
    subtitle: "Insecticide Concept — Authorised Use Pending",
  },
] as const;

export function AgroChemPortfolioSection() {
  return (
    <section
      id="product-portfolio"
      className="py-section-md lg:py-section-lg bg-primary text-on-primary scroll-mt-20"
    >
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
        <div className="flex flex-col gap-3 mb-10 max-w-2xl">
          <span className="font-label text-label-md uppercase tracking-widest text-accent">
            KrishAlign Agro Chem
          </span>
          <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-on-primary">
            Intelligent Crop Protection.
          </h2>
          <p className="font-body text-body-sm text-on-surface-dark">
            Proposed and concept agricultural brand portfolio across
            Insecticides, Fungicides, and Herbicides. Products are offered
            strictly subject to statutory registration and authorised label
            compliance.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {portfolioProducts.map((product) => (
            <article
              key={product.name}
              className="bg-surface-container-low text-on-surface rounded-DEFAULT p-6 flex flex-col justify-between gap-4"
            >
              <div>
                <span className="inline-block px-2.5 py-1 rounded-full bg-tertiary-container text-on-tertiary-container font-label text-label-sm">
                  Proposed / Pending Registration
                </span>
                <h3 className="font-headline text-headline-sm text-primary mt-3">
                  {product.name}
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant mt-1">
                  {product.subtitle}
                </p>
              </div>
              <button
                type="button"
                className="w-full py-2.5 rounded-sm border border-primary text-primary font-label text-label-md hover:bg-primary hover:text-on-primary transition-colors duration-state-change"
              >
                View Product Information
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}