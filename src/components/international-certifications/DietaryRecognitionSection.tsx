export function DietaryRecognitionSection() {
  return (
    <section className="py-section-md lg:py-section-lg bg-surface border-b border-outline-variant">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin grid grid-cols-1 lg:grid-cols-2 gap-6">
        <article className="bg-surface-container-low border border-dashed border-outline rounded-DEFAULT p-8 flex flex-col gap-4">
          <span className="font-label text-label-md uppercase tracking-widest text-warning">
            Vegetarian Society
          </span>
          <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-primary">
            Recognised Vegetarian Choices.
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            Official approval marks appear only on confirmed SKUs; pending
            products never display the mark.
          </p>
          <p className="font-label text-label-sm text-warning uppercase tracking-wide">
            Approval Pending
          </p>
        </article>
        <article className="bg-primary text-on-primary rounded-DEFAULT p-8 flex flex-col gap-4">
          <span className="font-label text-label-md uppercase tracking-widest text-accent">
            The Vegan Society
          </span>
          <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-on-primary">
            Plant-Based Choices. Verified Recognition.
          </h2>
          <p className="font-body text-body-md text-on-surface-dark">
            Product-specific Vegan Trademark registration applies strictly to
            eligible registered items.
          </p>
          <p className="font-label text-label-sm text-accent uppercase tracking-wide">
            Registration Pending
          </p>
        </article>
      </div>
    </section>
  );
}