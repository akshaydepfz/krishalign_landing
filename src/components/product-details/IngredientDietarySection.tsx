import { productDetailsTemplate } from "@/lib/productDetails";

export function IngredientDietarySection() {
  const product = productDetailsTemplate;

  return (
    <section className="py-section-md lg:py-section-lg bg-surface border-y border-outline-variant">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin grid grid-cols-1 lg:grid-cols-2 gap-8">
        <article
          id="ingredients"
          className="flex flex-col gap-4 scroll-mt-24"
        >
          <h3 className="font-headline text-title-lg text-primary">
            Know What Goes Into Your Food.
          </h3>
          <p className="font-body text-body-md text-on-surface-variant">
            Clear ingredient declaration and allergen transparency without
            disclosing proprietary ratios.
          </p>
          <p className="font-body text-body-md text-primary font-medium">
            {product.ingredients}
          </p>
          <p className="font-body text-body-sm text-on-surface-variant">
            {product.allergenNote}
          </p>
        </article>
        <article
          id="dietary-info"
          className="bg-surface-container-low border border-outline-variant rounded-DEFAULT p-6 flex flex-col gap-4 scroll-mt-24"
        >
          <h3 className="font-headline text-title-lg text-primary">
            Dietary Information
          </h3>
          <ul className="flex flex-col gap-2 list-none p-0 m-0 font-body text-body-sm text-on-surface-variant">
            <li>Vegetarian-suitable plant-derived single ingredient.</li>
            <li>
              Not presented as sugar-free, gluten-free, or therapeutic unless
              verified on pack.
            </li>
            <li>Serving sizes and % daily values shown per eligible SKU label.</li>
          </ul>
        </article>
      </div>
    </section>
  );
}