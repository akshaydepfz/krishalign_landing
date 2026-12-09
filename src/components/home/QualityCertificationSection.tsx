const certifications = [
  {
    badge: "Approval Placeholder",
    badgeClass: "text-warning",
    title: "Vegetarian Society Approved",
    description: "Reserved for official accreditation upon confirmation.",
    dashed: true,
  },
  {
    badge: "Approval Placeholder",
    badgeClass: "text-warning",
    title: "The Vegan Society",
    description: "Reserved for trademark verification upon completion.",
    dashed: true,
  },
  {
    badge: "Standard",
    badgeClass: "text-primary",
    title: "Laboratory Quality Testing",
    description: "Multi-stage analytical screening for purity and safety.",
    dashed: false,
  },
  {
    badge: "Standard",
    badgeClass: "text-primary",
    title: "Food Safety Protocols",
    description: "Hygienic processing aligned with international benchmarks.",
    dashed: false,
  },
  {
    badge: "Standard",
    badgeClass: "text-primary",
    title: "Farm-to-Fork Traceability",
    description: "Documented origin from field diagnostics to final pack.",
    dashed: false,
  },
] as const;

export function QualityCertificationSection() {
  return (
    <section className="py-section-md bg-surface">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
        <div className="flex flex-col gap-3 mb-10 max-w-2xl">
          <span className="font-label text-label-md uppercase tracking-widest text-warning">
            Standards & Governance
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary">
            Quality, Safety & Certification
          </h2>
          <p className="font-body text-body-sm text-on-surface-variant">
            Dedicated spaces for independent accreditations, pending formal
            approval and trademark licensing.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {certifications.map((item) => (
            <div
              key={item.title}
              className={`bg-surface-container-low border ${item.dashed ? "border-dashed border-outline" : "border-outline-variant"} rounded-DEFAULT p-5 flex flex-col gap-2`}
            >
              <span className={`font-label text-label-md ${item.badgeClass}`}>
                {item.badge}
              </span>
              <h3 className="font-headline text-title-md text-primary">{item.title}</h3>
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