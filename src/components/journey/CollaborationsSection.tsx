const collaborations = [
  {
    badge: "Confirmed Foundation",
    badgeClass: "bg-primary-container text-on-primary-container",
    title: "Field Agronomy & Farmer Networks",
    description:
      "Active engagement with regional farming communities for soil sampling and balanced crop nutrition trials.",
  },
  {
    badge: "Proposed Collaboration",
    badgeClass: "bg-tertiary-container text-on-tertiary-container",
    title: "UK & International Research Institutions",
    description:
      "Open invitation for joint studies in soil microbiology, AI precision sensing, and human nutrition.",
  },
] as const;

export function CollaborationsSection() {
  return (
    <section className="py-section-md bg-surface-container-low border-y border-outline-variant">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
        <div className="flex flex-col gap-3 mb-10 max-w-2xl">
          <span className="font-label text-label-md uppercase tracking-widest text-warning">
            Partnerships
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary">
            Research & Strategic Collaborations
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {collaborations.map((item) => (
            <div
              key={item.title}
              className="bg-surface border border-outline-variant rounded-DEFAULT p-6 flex flex-col gap-3"
            >
              <span
                className={`inline-flex w-fit px-3 py-1 rounded-full font-label text-label-md ${item.badgeClass}`}
              >
                {item.badge}
              </span>
              <h3 className="font-headline text-title-lg text-primary">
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