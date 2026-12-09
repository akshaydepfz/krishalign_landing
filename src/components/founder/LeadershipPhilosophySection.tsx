const principles = [
  {
    number: "01",
    title: "Science Before Assumptions",
    description:
      "Replacing trial-and-error farming with diagnostic evidence and rigorous field validation.",
  },
  {
    number: "02",
    title: "Farmers at the Centre",
    description:
      "Designing every technology and commercial model to strengthen rural dignity and income.",
  },
  {
    number: "03",
    title: "Innovation with Responsibility",
    description:
      "Advancing AI and biotechnology in harmony with soil health and ecological limits.",
  },
  {
    number: "04",
    title: "Long-Term Global Impact",
    description:
      "Building enduring institutions that serve generations across India, the UK, and beyond.",
  },
] as const;

export function LeadershipPhilosophySection() {
  return (
    <section className="py-section-md lg:py-section-lg bg-surface">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
        <div className="flex flex-col gap-3 mb-10 max-w-2xl">
          <span className="font-label text-label-md uppercase tracking-widest text-warning">
            Executive Principles
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary">
            Leadership Philosophy
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {principles.map((item) => (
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
        </div>
      </div>
    </section>
  );
}