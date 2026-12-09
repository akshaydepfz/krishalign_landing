const pillars = [
  {
    label: "Pillar 01",
    title: "Sustainable Agriculture",
    description:
      "Climate-resilient field practices and farmer-first agronomic partnerships.",
  },
  {
    label: "Pillar 02",
    title: "Crop Nutrition & Biological Innovation",
    description: "Science-led plant nutrition and biological soil enhancers.",
  },
  {
    label: "Pillar 03",
    title: "Agricultural Diagnostic Laboratories",
    description:
      "Nano Krishi Laboratories delivering soil, water, and tissue analytics.",
  },
  {
    label: "Pillar 04",
    title: "Artificial Intelligence & Digital Agriculture",
    description:
      "AI drones, remote sensing, and connected farm-to-market software.",
  },
  {
    label: "Pillar 05",
    title: "Food Processing & Value Addition",
    description:
      "Clean-label processing preserving natural nutrition and reducing post-harvest loss.",
  },
  {
    label: "Pillar 06",
    title: "Human Nutrition & Consumer Wellness",
    description:
      "Traceable, plant-forward consumer foods and natural fruit-based sweeteners.",
  },
] as const;

export function BusinessPillarsSection() {
  return (
    <section className="py-section-md lg:py-section-lg bg-surface">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
        <div className="flex flex-col gap-3 mb-12 max-w-2xl">
          <span className="font-label text-label-md uppercase tracking-widest text-warning">
            Strategic Structure
          </span>
          <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-primary">
            Our Six Business Pillars
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pillars.map((pillar) => (
            <div
              key={pillar.label}
              className="bg-surface-container-low border border-outline-variant rounded-DEFAULT p-6 flex flex-col gap-3"
            >
              <span className="font-label text-label-md text-warning">
                {pillar.label}
              </span>
              <h3 className="font-headline text-headline-sm text-primary">
                {pillar.title}
              </h3>
              <p className="font-body text-body-sm text-on-surface-variant">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}