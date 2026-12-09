export function WhereItBeganSection() {
  return (
    <section className="py-section-md bg-surface-container-low border-b border-outline-variant">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5">
          <span className="font-label text-label-md uppercase tracking-widest text-warning">
            Origin
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary mt-2">
            Where It All Began
          </h2>
        </div>
        <div className="lg:col-span-7 max-w-prose">
          <p className="font-body text-body-lg text-on-surface text-pretty">
            KrishAlign began with a deep appreciation for agricultural
            communities, paired with scientific inquiry into why soil vitality,
            crop nutrition, and human health had drifted apart. Every milestone
            since has been guided by rigorous evidence rather than short-term
            trends.
          </p>
        </div>
      </div>
    </section>
  );
}