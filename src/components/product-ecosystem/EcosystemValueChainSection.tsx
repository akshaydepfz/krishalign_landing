const chainSteps = [
  "Soil & crop diagnostics",
  "Balanced nutrition & protection",
  "Precision monitoring",
  "Digital advisory connectivity",
  "Value-added food & nutrition",
] as const;

export function EcosystemValueChainSection() {
  return (
    <section className="py-section-md lg:py-section-lg bg-primary text-on-primary">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 flex flex-col gap-4">
          <span className="font-label text-label-md uppercase tracking-widest text-accent">
            Connected Value Chain
          </span>
          <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-on-primary text-balance">
            Science From the Soil to the Serving Table.
          </h2>
          <p className="font-body text-body-md text-on-surface-dark max-w-prose">
            KrishAlign divisions are designed to work together—so field
            intelligence, responsible inputs, traceability, and human nutrition
            reinforce one another across the enterprise.
          </p>
        </div>
        <ul
          aria-label="Value chain stages"
          className="lg:col-span-5 flex flex-col gap-3"
        >
          {chainSteps.map((step, index) => (
            <li
              key={step}
              className="bg-surface-dark/40 border border-outline/30 rounded-sm px-4 py-3 flex items-center gap-3 font-body text-body-md"
            >
              <span className="font-label text-label-md text-accent tabular-nums">
                {String(index + 1).padStart(2, "0")}
              </span>
              {step}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}