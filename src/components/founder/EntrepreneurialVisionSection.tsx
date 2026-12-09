const visions = [
  "01 — Empowering Farmers",
  "02 — Increasing Sustainable Food Production",
  "03 — Advancing Scientific Agriculture",
  "04 — Improving Food Quality",
  "05 — Addressing Hidden Hunger",
  "06 — Connecting Farmers Directly with Consumers",
] as const;

export function EntrepreneurialVisionSection() {
  return (
    <section className="py-section-md bg-surface">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
        <div className="flex flex-col gap-3 mb-10 max-w-2xl">
          <span className="font-label text-label-md uppercase tracking-widest text-warning">
            Strategic Ambitions
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary">
            Entrepreneurial Vision
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {visions.map((vision) => (
            <div
              key={vision}
              className="bg-surface-container-low border border-outline-variant rounded-DEFAULT p-5 font-headline text-title-md text-primary"
            >
              {vision}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}