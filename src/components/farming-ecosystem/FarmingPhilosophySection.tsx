const pillars = [
  {
    label: "SCIENCE",
    body: "Better understanding of crops, soil and agricultural needs.",
  },
  {
    label: "TECHNOLOGY",
    body: "Digital connectivity, diagnostics and precision agriculture.",
  },
  {
    label: "TRADITION",
    body: "Respect for agricultural knowledge and responsible farming practices.",
  },
] as const;

export function FarmingPhilosophySection() {
  return (
    <section className="py-section-md bg-primary text-on-primary">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
        <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-on-primary mb-10">
          Science. Technology. Tradition. Together.
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((pillar) => (
            <div
              key={pillar.label}
              className="bg-surface-dark border border-outline/40 rounded-DEFAULT p-6"
            >
              <span className="font-label text-label-md text-accent">
                {pillar.label}
              </span>
              <p className="font-body text-body-md text-on-surface-dark mt-2">
                {pillar.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}