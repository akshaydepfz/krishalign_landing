export function InformedChoicesSection() {
  return (
    <section className="py-section-md lg:py-section-lg bg-surface-container-low border-y border-outline-variant">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
        <div className="max-w-3xl flex flex-col gap-4">
        <span className="font-label text-label-md uppercase tracking-widest text-warning">
          Understand Your Sweetness
        </span>
        <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-primary">
          Informed Choices Matter.
        </h2>
        <p className="font-body text-body-md text-on-surface-variant">
          Understanding carbohydrate content, total sugars, added sugars, and
          serving sizes supports more informed dietary decisions. Fruit-derived
          sweeteners still contain natural sugars and are not presented as
          sugar-free, blood-glucose-lowering, or diabetes-approved.
        </p>
        <p className="font-body text-body-md text-on-surface-variant">
          Individuals managing diabetes or blood-sugar conditions should rely on
          verified nutritional panels and qualified healthcare guidance.
        </p>
        </div>
      </div>
    </section>
  );
}