const zones = [
  {
    title: "Healthy Crop",
    description: "Uniform canopy vigor",
    accentClass: "bg-secondary/15 border-secondary/40",
    dotClass: "bg-secondary",
  },
  {
    title: "Potential Stress",
    description: "Early advisor review",
    accentClass: "bg-warning/10 border-warning/30",
    dotClass: "bg-warning",
  },
  {
    title: "Attention Needed",
    description: "Targeted intervention",
    accentClass: "bg-error/10 border-error/30",
    dotClass: "bg-error",
  },
] as const;

export function CropHealthZoningSection() {
  return (
    <section className="py-section-md lg:py-section-lg bg-surface-container-low border-y border-outline-variant">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col gap-10">
        <div className="max-w-2xl flex flex-col gap-3">
          <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-primary text-balance">
            See More. Understand More. Precision Instead of Unnecessary
            Application.
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            Conceptual crop health zoning helps advisors focus attention where
            crops need it most, supporting responsible input use.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {zones.map((zone) => (
            <div
              key={zone.title}
              className={`rounded-DEFAULT border p-6 flex flex-col gap-3 ${zone.accentClass}`}
            >
              <span
                className={`w-2.5 h-2.5 rounded-full ${zone.dotClass}`}
                aria-hidden
              />
              <h3 className="font-headline text-title-lg text-primary">{zone.title}</h3>
              <p className="font-body text-body-md text-on-surface-variant">
                {zone.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}