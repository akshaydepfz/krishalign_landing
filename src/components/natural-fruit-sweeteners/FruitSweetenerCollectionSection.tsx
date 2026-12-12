"use client";

import { useState } from "react";
import {
  fruitSweetenerKeys,
  fruitSweeteners,
  type FruitSweetenerKey,
} from "@/lib/naturalFruitSweeteners";

export function FruitSweetenerCollectionSection() {
  const [active, setActive] = useState<FruitSweetenerKey>("date");
  const selected = fruitSweeteners[active];

  return (
    <section
      id="sweetener-collection"
      className="py-section-md lg:py-section-lg bg-surface scroll-mt-20"
    >
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col gap-10">
        <div className="max-w-2xl flex flex-col gap-3">
          <span className="font-label text-label-md uppercase tracking-widest text-warning">
            Beyond Conventional Sweetness
          </span>
          <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-primary">
            Every Fruit. A Different Food Experience.
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            Select a fruit-derived sweetener to preview its ingredient
            declaration and culinary use.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 flex flex-col gap-3">
            {fruitSweetenerKeys.map((key) => {
              const sweetener = fruitSweeteners[key];
              const isActive = key === active;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActive(key)}
                  className={
                    isActive
                      ? "text-left p-4 rounded-DEFAULT bg-primary text-on-primary border border-primary font-headline text-title-md transition-colors duration-state-change"
                      : "text-left p-4 rounded-DEFAULT bg-surface-container-low text-primary border border-outline-variant font-headline text-title-md hover:border-primary/40 transition-colors duration-state-change"
                  }
                >
                  {sweetener.title}
                </button>
              );
            })}
          </div>
          <article className="lg:col-span-7 bg-surface-container-low border border-outline-variant rounded-DEFAULT p-8 flex flex-col gap-4">
            <span className="font-label text-label-md uppercase tracking-widest text-warning">
              Fruit-Derived Food Innovation
            </span>
            <h3 className="font-headline text-title-lg text-primary">
              {selected.title}
            </h3>
            <p className="font-body text-body-md text-on-surface-variant">
              {selected.description}
            </p>
            <p className="font-label text-label-sm text-on-surface-variant pt-2 border-t border-outline-variant">
              {selected.ingredients}
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}