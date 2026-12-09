const concepts = [
  {
    number: "01",
    title: "KrishAlign Farmer Connect",
    description: "Multilingual mobile advisory and crop calendar intelligence.",
    wide: false,
  },
  {
    number: "02",
    title: "Nano Lab Portal",
    description: "Digital soil and plant tissue diagnostic reports.",
    wide: false,
  },
  {
    number: "03",
    title: "AeroKrishi Drone Ops",
    description:
      "Autonomous flight planning and multispectral field analytics.",
    wide: false,
  },
  {
    number: "04",
    title: "IBF Precision Planner",
    description:
      "Balanced nutrition scheduling calibrated to crop growth stages.",
    wide: false,
  },
  {
    number: "05",
    title: "Harvest Quality Ledger",
    description: "Batch-level grading and post-harvest cold-chain tracking.",
    wide: false,
  },
  {
    number: "06",
    title: "TraceVerify Consumer QR",
    description:
      "Farm-to-fork provenance and safety verification for buyers.",
    wide: false,
  },
  {
    number: "07",
    title: "KrishAlign Global Analytics",
    description:
      "Enterprise supply, sustainability, and nutritional impact intelligence for partners.",
    wide: true,
  },
] as const;

export function DigitalEcosystemSection() {
  return (
    <section
      id="digital-ecosystem"
      className="py-section-md lg:py-section-lg bg-surface"
    >
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 flex flex-col gap-6">
            <span className="font-label text-label-md uppercase tracking-widest text-warning">
              Digital Architecture
            </span>
            <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-primary text-balance">
              One Connected Agricultural Ecosystem.
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Seven interconnected application concepts bridging field sensors,
              drone telemetry, laboratory diagnostics, farmer advisory, and
              consumer traceability.
            </p>
            <div className="bg-primary text-on-primary rounded-md p-6 border border-outline-variant flex flex-col gap-4">
              <div className="flex items-center justify-between border-b border-outline/40 pb-3">
                <span className="font-label text-label-md uppercase tracking-widest text-accent">
                  KrishAlign Command
                </span>
                <span className="inline-flex items-center gap-1.5 font-label text-label-md text-secondary">
                  <span className="w-2 h-2 rounded-full bg-secondary" />
                  Live Telemetry
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-surface-dark rounded-sm p-3">
                  <span className="font-label text-label-sm text-on-surface-dark block">
                    Soil Moisture Index
                  </span>
                  <span className="font-headline text-headline-sm text-on-primary tabular-nums">
                    64.2%
                  </span>
                </div>
                <div className="bg-surface-dark rounded-sm p-3">
                  <span className="font-label text-label-sm text-on-surface-dark block">
                    Canopy NDVI
                  </span>
                  <span className="font-headline text-headline-sm text-secondary tabular-nums">
                    0.81
                  </span>
                </div>
              </div>
              <p className="font-body text-body-sm text-on-surface-dark">
                Conceptual digital dashboard unifying field agronomy and
                supply-chain transparency.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {concepts.map((concept) => (
              <div
                key={concept.number}
                className={`bg-surface-container-low border border-outline-variant rounded-DEFAULT p-5 flex items-start gap-4 ${concept.wide ? "sm:col-span-2" : ""}`}
              >
                <span className="font-headline text-title-lg text-warning">
                  {concept.number}
                </span>
                <div>
                  <h3 className="font-headline text-title-md text-primary">
                    {concept.title}
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    {concept.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}