const values = [
  {
    title: "Scientific Integrity",
    description:
      "Every formulation, diagnostic protocol, and nutritional claim is grounded in verifiable evidence.",
  },
  {
    title: "Farmer Empowerment",
    description:
      "Equipping growers with knowledge, diagnostics, and fair market access.",
  },
  {
    title: "Responsible Innovation",
    description:
      "Deploying AI, biotechnology, and precision tools with ecological restraint.",
  },
  {
    title: "Nutritional Wellbeing",
    description:
      "Prioritizing micronutrient quality and clean food accessibility for human health.",
  },
  {
    title: "Environmental Responsibility",
    description:
      "Protecting soil biodiversity, water resources, and climate resilience.",
  },
  {
    title: "Transparency & Trust",
    description:
      "Honest communication with farmers, regulators, partners, and consumers.",
  },
] as const;

export function CoreValuesSection() {
  return (
    <section className="py-section-md lg:py-section-lg bg-surface">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
        <div className="flex flex-col gap-3 mb-12 max-w-2xl">
          <span className="font-label text-label-md uppercase tracking-widest text-warning">
            Principles
          </span>
          <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-primary">
            Our Core Values
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {values.map((value) => (
            <div
              key={value.title}
              className="bg-surface-container-low border border-outline-variant rounded-DEFAULT p-6"
            >
              <h3 className="font-headline text-title-lg text-primary mb-2">
                {value.title}
              </h3>
              <p className="font-body text-body-sm text-on-surface-variant">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}