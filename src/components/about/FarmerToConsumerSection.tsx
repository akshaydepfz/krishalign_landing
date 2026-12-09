import { MaterialIcon } from "@/components/MaterialIcon";

const steps = [
  {
    icon: "science",
    title: "Farm Diagnostics",
    description: "Soil & plant analysis",
    highlight: false,
  },
  {
    icon: "agriculture",
    title: "Precision Farming",
    description: "IBF & AI drone guidance",
    highlight: false,
  },
  {
    icon: "verified",
    title: "Quality Harvest",
    description: "Residue-conscious crops",
    highlight: false,
  },
  {
    icon: "inventory_2",
    title: "Clean Processing",
    description: "Traceable value addition",
    highlight: false,
  },
  {
    icon: "favorite",
    title: "Consumer Nutrition",
    description: "Verified daily wellbeing",
    highlight: true,
  },
] as const;

export function FarmerToConsumerSection() {
  return (
    <section className="py-section-md bg-surface-container-low border-y border-outline-variant">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
        <div className="flex flex-col gap-3 mb-10 max-w-2xl">
          <span className="font-label text-label-md uppercase tracking-widest text-warning">
            Connected Value Chain
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary">
            From Farmer to Consumer
          </h2>
        </div>
        <div className="bg-surface border border-outline-variant rounded-md p-6 lg:p-10">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center">
            {steps.map((step) => (
              <div
                key={step.title}
                className={
                  step.highlight
                    ? "bg-primary text-on-primary rounded-DEFAULT p-5 text-center"
                    : "bg-surface-container-low border border-outline-variant rounded-DEFAULT p-5 text-center"
                }
              >
                <MaterialIcon
                  name={step.icon}
                  className={`text-headline-md mb-2 block mx-auto ${step.highlight ? "text-accent" : "text-primary"}`}
                />
                <h3
                  className={`font-headline text-title-md ${step.highlight ? "text-on-primary" : "text-primary"}`}
                >
                  {step.title}
                </h3>
                <p
                  className={`font-body text-body-sm mt-1 ${step.highlight ? "text-on-surface-dark" : "text-on-surface-variant"}`}
                >
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}