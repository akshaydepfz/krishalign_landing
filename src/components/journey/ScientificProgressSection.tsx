const items = [
  {
    title: "Scientific Crop Nutrition",
    badge: "Active Field R&D",
    badgeClass: "bg-primary-container text-on-primary-container",
    wide: false,
  },
  {
    title: "Integrated Balanced Farming",
    badge: "Methodology Active",
    badgeClass: "bg-primary-container text-on-primary-container",
    wide: false,
  },
  {
    title: "Biological Agricultural Systems",
    badge: "Ongoing Trials",
    badgeClass: "bg-primary-container text-on-primary-container",
    wide: false,
  },
  {
    title: "Nano Krishi Laboratories",
    badge: "Infrastructure Scaling",
    badgeClass: "bg-tertiary-container text-on-tertiary-container",
    wide: false,
  },
  {
    title: "AI-Powered Agricultural Drones",
    badge: "Prototype & Testing",
    badgeClass: "bg-tertiary-container text-on-tertiary-container",
    wide: false,
  },
  {
    title: "Digital Ecosystem",
    badge: "Architecture Phase",
    badgeClass: "bg-tertiary-container text-on-tertiary-container",
    wide: false,
  },
  {
    title: "Natural Food & Sweetener Innovation",
    badge: "Product Formulation",
    badgeClass: "bg-primary-container text-on-primary-container",
    wide: true,
  },
] as const;

export function ScientificProgressSection() {
  return (
    <section className="py-section-md bg-surface-container-low border-y border-outline-variant">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
        <div className="flex flex-col gap-3 mb-10 max-w-2xl">
          <span className="font-label text-label-md uppercase tracking-widest text-warning">
            R&D Pipeline
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary">
            Scientific & Technological Progress
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {items.map((item) => (
            <div
              key={item.title}
              className={`bg-surface border border-outline-variant rounded-DEFAULT p-5 flex flex-col justify-between gap-4 ${item.wide ? "md:col-span-2" : ""}`}
            >
              <h3 className="font-headline text-title-md text-primary">
                {item.title}
              </h3>
              <span
                className={`inline-flex w-fit px-3 py-1 rounded-full font-label text-label-md ${item.badgeClass}`}
              >
                {item.badge}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}