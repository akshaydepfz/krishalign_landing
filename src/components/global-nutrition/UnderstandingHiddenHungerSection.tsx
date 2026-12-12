import { hiddenHungerContrasts } from "@/lib/globalNutrition";

export function UnderstandingHiddenHungerSection() {
  return (
    <section
      id="understanding-hidden-hunger"
      className="py-section-md lg:py-section-lg bg-surface border-b border-outline-variant scroll-mt-20"
    >
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col gap-10">
        <div className="max-w-2xl flex flex-col gap-3">
          <span className="font-label text-label-md uppercase tracking-widest text-warning">
            Understanding Hidden Hunger
          </span>
          <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-primary text-balance">
            Enough Food Does Not Always Mean Enough Nutrition.
          </h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {hiddenHungerContrasts.map((item, index) => (
            <article
              key={item.title}
              className={
                index === 0
                  ? "bg-surface-container-low border border-outline-variant rounded-DEFAULT p-8 flex flex-col gap-4"
                  : "bg-primary text-on-primary rounded-DEFAULT p-8 flex flex-col gap-4"
              }
            >
              <span
                className={
                  index === 0
                    ? "font-label text-label-md uppercase tracking-widest text-warning"
                    : "font-label text-label-md uppercase tracking-widest text-accent"
                }
              >
                {item.eyebrow}
              </span>
              <h3
                className={
                  index === 0
                    ? "font-headline text-title-lg text-primary"
                    : "font-headline text-title-lg text-on-primary"
                }
              >
                {item.title}
              </h3>
              <p
                className={
                  index === 0
                    ? "font-body text-body-md text-on-surface-variant"
                    : "font-body text-body-md text-on-surface-dark"
                }
              >
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}