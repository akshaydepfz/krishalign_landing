export function FounderBiographySection() {
  return (
    <section className="py-section-md lg:py-section-lg bg-surface-container-low border-b border-outline-variant">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5 flex flex-col gap-3">
          <span className="font-label text-label-md uppercase tracking-widest text-warning">
            Biography
          </span>
          <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-primary text-balance">
            An Agricultural Vision with a Global Perspective.
          </h2>
        </div>
        <div className="lg:col-span-7 flex flex-col gap-5 max-w-prose">
          <p className="font-body text-body-lg text-on-surface text-pretty">
            Raised with close proximity to Indian farming communities, Kundarapu
            Kartheek witnessed firsthand both the dedication of rural growers and
            the structural vulnerabilities of conventional input-driven
            agriculture.
          </p>
          <p className="font-body text-body-md text-on-surface-variant text-pretty">
            Driven by scientific curiosity and a commitment to long-term food
            security, he pursued advanced postgraduate study in sustainable
            agriculture in the United Kingdom before establishing KrishAlign
            Private Limited—uniting agricultural science, digital intelligence,
            and human nutrition into one cohesive international enterprise.
          </p>
        </div>
      </div>
    </section>
  );
}