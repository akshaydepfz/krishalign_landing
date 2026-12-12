export function WellnessTransparencySection() {
  return (
    <section className="py-section-md lg:py-section-lg bg-surface-container-low border-y border-outline-variant">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="flex flex-col gap-4">
          <span className="font-label text-label-md uppercase tracking-widest text-warning">
            Transparent Labelling
          </span>
          <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-primary text-balance">
            Know What You Eat. Understand What It Contains.
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            Every Wellness product detail view surfaces energy, protein,
            carbohydrates, total sugars, dietary fibre, fat, sodium, vitamins,
            minerals, allergens, and serving sizes—helping households make
            informed everyday choices.
          </p>
        </div>
        <div className="flex flex-col gap-6">
          <article className="bg-surface border border-outline-variant rounded-DEFAULT p-6 flex flex-col gap-3">
            <span className="font-label text-label-md uppercase tracking-widest text-warning">
              Product Trust & Standards
            </span>
            <h2 className="font-headline text-title-lg text-primary">
              Approvals & Quality Readiness
            </h2>
            <p className="font-body text-body-sm text-on-surface-variant">
              Structured placeholders for FSSAI licensing, laboratory nutrition
              analysis, Vegetarian Society approval, and The Vegan Society Vegan
              Trademark—displayed strictly per eligible SKU once confirmed.
            </p>
          </article>
          <article className="bg-primary text-on-primary rounded-DEFAULT p-6 flex flex-col gap-3">
            <span className="font-label text-label-md uppercase tracking-widest text-accent">
              International Food Innovation
            </span>
            <h2 className="font-headline text-title-lg text-on-primary">
              EIT Food & Global Collaboration
            </h2>
            <p className="font-body text-body-sm text-on-surface-dark">
              Exploring European and international food-system innovation networks
              including EIT Food programmes—presented strictly as an innovation
              ecosystem opportunity, never as a product certification.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}