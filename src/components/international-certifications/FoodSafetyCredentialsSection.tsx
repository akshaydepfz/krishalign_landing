import { foodSafetyCredentials } from "@/lib/internationalCertifications";

export function FoodSafetyCredentialsSection() {
  return (
    <section className="py-section-md lg:py-section-lg bg-surface-container-low border-y border-outline-variant">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col gap-10">
        <div className="max-w-3xl flex flex-col gap-3">
          <span className="font-label text-label-md uppercase tracking-widest text-warning">
            Food Safety & Special Dietary Status
          </span>
          <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-primary">
            Recognised Products. Informed Choices.
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            FSSAI licensing, food safety credentials, and any special dietary
            regulatory status are verified per SKU and kept strictly separate
            from vegetarian or vegan marks.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {foodSafetyCredentials.map((item) => (
            <article
              key={item.title}
              className="bg-surface border border-outline-variant rounded-DEFAULT p-6 flex flex-col gap-3"
            >
              <span className="font-label text-label-sm uppercase tracking-widest text-warning">
                {item.eyebrow}
              </span>
              <h3 className="font-headline text-title-lg text-primary">
                {item.title}
              </h3>
              <p className="font-body text-body-sm text-on-surface-variant">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}