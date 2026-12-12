import {
  dietaryAwarenessTopics,
  nutritionTransparencyPillars,
} from "@/lib/freshWellness";

export function DietaryDiscoverySection() {
  return (
    <section
      id="dietary-discovery"
      className="py-section-md lg:py-section-lg bg-surface-container-low border-y border-outline-variant scroll-mt-20"
    >
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col gap-14">
        <div className="flex flex-col gap-8">
          <div className="max-w-3xl flex flex-col gap-3">
            <span className="font-label text-label-md uppercase tracking-widest text-warning">
              Nutritional Awareness
            </span>
            <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-primary">
              Different People. Different Nutritional Needs.
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Explore food choices organised around everyday dietary awareness—never
              as medical treatment or clinical claims.
            </p>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 list-none p-0 m-0">
            {dietaryAwarenessTopics.map((topic) => (
              <li
                key={topic.title}
                className="bg-surface border border-outline-variant rounded-DEFAULT p-5 flex flex-col gap-2"
              >
                <h3 className="font-headline text-body-sm font-semibold text-primary">
                  {topic.title}
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {topic.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-8">
          <div className="max-w-3xl flex flex-col gap-3">
            <span className="font-label text-label-md uppercase tracking-widest text-warning">
              Every Generation
            </span>
            <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-primary">
              Know What You Eat. Understand What It Contains.
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              From children and active professionals to expectant mothers and older
              adults, clear macro- and micronutrient visibility empowers better daily
              choices.
            </p>
          </div>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-5 list-none p-0 m-0">
            {nutritionTransparencyPillars.map((pillar) => (
              <li
                key={pillar.title}
                className="bg-primary text-on-primary rounded-DEFAULT p-6 flex flex-col gap-3"
              >
                <h3 className="font-headline text-title-md text-on-primary">
                  {pillar.title}
                </h3>
                <p className="font-body text-body-sm text-on-surface-dark">
                  {pillar.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}