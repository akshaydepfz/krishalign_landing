export function OurStorySection() {
  return (
    <section className="py-section-md lg:py-section-lg bg-surface-container-low border-b border-outline-variant">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 flex flex-col gap-3">
            <span className="font-label text-label-md uppercase tracking-widest text-warning">
              Our Story
            </span>
            <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-primary text-balance">
              Born from Agriculture. Driven by Science.
            </h2>
          </div>
          <div className="lg:col-span-7 flex flex-col gap-5 max-w-prose">
            <p className="font-body text-body-lg text-on-surface text-pretty">
              KrishAlign was founded on a direct observation: the challenges
              facing rural farmers, degraded soils, and human nutritional
              deficiencies are not separate crises—they are symptoms of a
              fragmented food system.
            </p>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              By uniting practical agricultural heritage with rigorous scientific
              research, precision diagnostics, digital tools, and value-added
              food innovation, KrishAlign addresses the entire continuum from
              soil microbiology to human wellbeing.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}