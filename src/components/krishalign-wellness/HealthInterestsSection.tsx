import { wellnessHealthInterests } from "@/lib/krishalignWellness";

export function HealthInterestsSection() {
  return (
    <section
      id="health-interests"
      className="py-section-md lg:py-section-lg bg-surface scroll-mt-20"
    >
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col gap-10">
        <div className="max-w-3xl flex flex-col gap-3">
          <span className="font-label text-label-md uppercase tracking-widest text-warning">
            Dietary & Lifestyle Discovery
          </span>
          <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-primary">
            Different Lifestyles. Different Nutritional Needs.
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            Educational discovery categories help consumers compare verified
            carbohydrates, sugars, fibre, protein, and sodium—kept strictly
            separate from medical or disease-treatment claims.
          </p>
        </div>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 list-none p-0 m-0">
          {wellnessHealthInterests.map((item) => (
            <li
              key={item.title}
              className="bg-surface-container-low border border-outline-variant rounded-DEFAULT p-5 flex flex-col gap-2"
            >
              <h3 className="font-headline text-body-sm font-semibold text-primary">
                {item.title}
              </h3>
              <p className="font-body text-body-sm text-on-surface-variant">
                {item.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}