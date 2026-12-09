const challenges = [
  {
    number: "01",
    title: "Farmer Income Instability",
    description:
      "Reducing yield volatility and improving farmer margins through scientific agronomy and direct value chains.",
  },
  {
    number: "02",
    title: "Increasing Production Costs",
    description:
      "Eliminating blind input usage with soil diagnostics and precision AI drone application.",
  },
  {
    number: "03",
    title: "Unbalanced Crop Nutrition",
    description:
      "Correcting macro and micronutrient imbalances that weaken plant immunity and harvest quality.",
  },
  {
    number: "04",
    title: "Soil Degradation",
    description:
      "Restoring organic matter, microbial diversity, and long-term arable land fertility.",
  },
  {
    number: "05",
    title: "Food Quality & Transparency",
    description:
      "Delivering verifiable farm-to-fork provenance and residue-conscious food standards.",
  },
  {
    number: "06",
    title: "Hidden Hunger & Malnutrition",
    description:
      "Improving nutrient density from soil to plate to combat widespread micronutrient deficits.",
  },
] as const;

export function ChallengesSection() {
  return (
    <section className="py-section-md lg:py-section-lg bg-surface">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
        <div className="flex flex-col gap-3 mb-12 max-w-2xl">
          <span className="font-label text-label-md uppercase tracking-widest text-warning">
            Systemic Priorities
          </span>
          <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-primary">
            The Challenges We Address
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {challenges.map((item) => (
            <div
              key={item.number}
              className="bg-surface-container-low border border-outline-variant rounded-DEFAULT p-6 flex flex-col gap-2"
            >
              <span className="font-label text-label-md text-warning">
                {item.number}
              </span>
              <h3 className="font-headline text-title-md text-primary">
                {item.title}
              </h3>
              <p className="font-body text-body-sm text-on-surface-variant">
                {item.description}
              </p>
            </div>
          ))}
          <div className="md:col-span-2 lg:col-span-3 bg-primary text-on-primary rounded-DEFAULT p-6 flex flex-col justify-center gap-2">
            <span className="font-label text-label-md text-accent">
              07 — Global Imperative
            </span>
            <h3 className="font-headline text-title-lg text-on-primary">
              Increasing Global Food Demand
            </h3>
            <p className="font-body text-body-sm text-on-surface-dark">
              Scaling resilient, climate-smart production systems to nourish a
              growing world without exhausting ecological boundaries.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}