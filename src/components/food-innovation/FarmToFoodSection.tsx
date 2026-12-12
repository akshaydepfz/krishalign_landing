import { farmToFoodSteps } from "@/lib/foodInnovation";

export function FarmToFoodSection() {
  return (
    <section className="py-section-md lg:py-section-lg bg-surface-container-low border-y border-outline-variant">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col gap-10">
        <div className="max-w-2xl flex flex-col gap-3">
          <span className="font-label text-label-md uppercase tracking-widest text-warning">
            Farm to Food
          </span>
          <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-primary">
            Agriculture Transformed Into Everyday Value.
          </h2>
        </div>
        <ol className="grid grid-cols-1 md:grid-cols-3 gap-5 list-none p-0 m-0">
          {farmToFoodSteps.map((item) => (
            <li
              key={item.step}
              className="bg-surface border border-outline-variant rounded-DEFAULT p-6 flex flex-col gap-3"
            >
              <span className="font-label text-label-sm uppercase tracking-widest text-warning">
                {item.step}
              </span>
              <h3 className="font-headline text-title-lg text-primary">
                {item.title}
              </h3>
              <p className="font-body text-body-sm text-on-surface-variant">
                {item.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}