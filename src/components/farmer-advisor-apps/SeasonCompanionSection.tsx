const seasonStages = [
  {
    title: "Farm Planning",
    description: "Soil testing and crop selection readiness.",
  },
  {
    title: "Planting",
    description: "Seed-bed nutrition and biological root support.",
  },
  {
    title: "Crop Growth",
    description: "Vegetative monitoring and advisor check-ins.",
  },
  {
    title: "Flowering",
    description: "Targeted protection and micronutrient balance.",
  },
  {
    title: "Harvest",
    description: "Quality assessment and harvest documentation.",
  },
  {
    title: "Market Opportunities",
    description: "Visibility into Fresh & Wellness buyer demand.",
  },
] as const;

export function SeasonCompanionSection() {
  return (
    <section className="py-section-md lg:py-section-lg bg-surface">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col gap-10">
        <div className="max-w-2xl flex flex-col gap-3">
          <span className="font-label text-label-md uppercase tracking-widest text-warning">
            Season-Long Companion
          </span>
          <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-primary">
            Supporting Farmers Across Every Stage of the Season
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {seasonStages.map((stage, index) => (
            <article
              key={stage.title}
              className="bg-surface-container-low border border-outline-variant rounded-DEFAULT p-5 flex flex-col gap-2"
            >
              <span className="font-label text-label-md text-warning tabular-nums">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="font-headline text-title-md text-primary">{stage.title}</h3>
              <p className="font-body text-body-sm text-on-surface-variant">
                {stage.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}