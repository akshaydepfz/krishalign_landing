const leftNodes = [
  "01 — Farmers",
  "02 — Agricultural Advisors",
  "03 — Fertilizers & Crop Protection",
  "04 — Biological Solutions",
  "05 — Nano Krishi Laboratories",
] as const;

const rightNodes = [
  "06 — AI Drones",
  "07 — Digital Applications",
  "08 — Fresh Agricultural Produce",
  "09 — Food Innovation",
  "10 — Consumers",
] as const;

export function EcosystemCircleSection() {
  return (
    <section
      id="ecosystem-circle"
      className="py-section-md lg:py-section-lg bg-surface"
    >
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
        <div className="text-center max-w-2xl mx-auto mb-12 flex flex-col gap-3">
          <span className="font-label text-label-md uppercase tracking-widest text-warning">
            Connected Architecture
          </span>
          <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-primary">
            The KrishAlign Ecosystem
          </h2>
        </div>

        <div className="bg-surface-container-low border border-outline-variant rounded-md p-8 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4 grid grid-cols-1 gap-3">
              {leftNodes.map((node) => (
                <div
                  key={node}
                  className="p-4 rounded-DEFAULT bg-surface border border-outline-variant font-headline text-title-md text-primary"
                >
                  {node}
                </div>
              ))}
            </div>
            <div className="lg:col-span-4 flex flex-col items-center justify-center py-6">
              <div className="w-56 h-56 rounded-full bg-primary text-on-primary flex flex-col items-center justify-center text-center p-6 border-4 border-accent">
                <span className="font-label text-label-md uppercase tracking-widest text-accent">
                  Core Hub
                </span>
                <span className="font-headline text-headline-md text-on-primary mt-1">
                  KRISHALIGN
                </span>
                <span className="font-body text-body-sm text-on-surface-dark mt-1">
                  One Connected Ecosystem
                </span>
              </div>
            </div>
            <div className="lg:col-span-4 grid grid-cols-1 gap-3">
              {rightNodes.map((node) => (
                <div
                  key={node}
                  className="p-4 rounded-DEFAULT bg-surface border border-outline-variant font-headline text-title-md text-primary"
                >
                  {node}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}