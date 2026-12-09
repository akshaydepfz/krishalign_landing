const steps = [
  {
    number: "01",
    title: "Healthy Soil",
    description: "Microbial balance & organic carbon",
    highlight: false,
  },
  {
    number: "02",
    title: "Scientific Farming",
    description: "IBF & diagnostic agronomy",
    highlight: false,
  },
  {
    number: "03",
    title: "Precision Agriculture",
    description: "AI drones & targeted nutrition",
    highlight: false,
  },
  {
    number: "04",
    title: "Quality Harvest",
    description: "Nutrient-rich crop yields",
    highlight: false,
  },
  {
    number: "05",
    title: "Food Processing",
    description: "Value-added clean nutrition",
    highlight: false,
  },
  {
    number: "06",
    title: "Traceability",
    description: "Verified farm-to-fork records",
    highlight: false,
  },
  {
    number: "07",
    title: "Human Nutrition",
    description: "Accessible global wellbeing",
    highlight: true,
  },
] as const;

export function IntegratedEcosystemSection() {
  return (
    <section className="py-section-md bg-primary text-on-primary">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
        <div className="flex flex-col gap-3 mb-12 max-w-2xl">
          <span className="font-label text-label-md uppercase tracking-widest text-accent">
            End-to-End Integration
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-primary">
            Our Integrated Agricultural Ecosystem
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-4 items-stretch">
          {steps.map((step) => (
            <div
              key={step.number}
              className={
                step.highlight
                  ? "bg-secondary text-on-secondary rounded-DEFAULT p-4 flex flex-col gap-2"
                  : "bg-surface-dark border border-outline/40 rounded-DEFAULT p-4 flex flex-col gap-2"
              }
            >
              <span
                className={`font-label text-label-md ${step.highlight ? "font-bold" : "text-accent"}`}
              >
                {step.number}
              </span>
              <h3
                className={`font-headline text-body-md ${step.highlight ? "font-bold" : "font-semibold text-on-primary"}`}
              >
                {step.title}
              </h3>
              <p
                className={`font-body text-body-sm ${step.highlight ? "" : "text-on-surface-dark"}`}
              >
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}